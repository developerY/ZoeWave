import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import {join} from 'node:path';
import {parseAndValidateContactPayload} from './app/data/contact-email';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

app.set('trust proxy', 1);

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_MAX_TRACKED_IPS = 1000;
const contactRateLimitMap = new Map<string, {count: number; resetAt: number}>();

function isRateLimited(clientIp: string): boolean {
  const now = Date.now();
  const entry = contactRateLimitMap.get(clientIp);
  if (!entry || now >= entry.resetAt) {
    if (contactRateLimitMap.size >= RATE_LIMIT_MAX_TRACKED_IPS) {
      contactRateLimitMap.clear();
    }
    contactRateLimitMap.set(clientIp, {count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS});
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

app.post('/api/contact', express.json({limit: '16kb'}), (req, res) => {
  res.setHeader('Cache-Control', 'no-store');

  const clientIp = req.ip || 'unknown';
  if (isRateLimited(clientIp)) {
    res.status(429).json({
      ok: false,
      error: 'Too many inquiries submitted recently. Please wait a few minutes and try again.',
    });
    return;
  }

  const validation = parseAndValidateContactPayload(req.body);
  if (!validation.ok) {
    res.status(400).json({
      ok: false,
      error: validation.error || 'Please check your form inputs.',
    });
    return;
  }

  if (validation.isSpamTrap || !validation.data) {
    res.status(200).json({ok: true, provider: 'cloudflare-email-service'});
    return;
  }

  res.status(503).json({
    ok: false,
    code: 'E_WORKERS_RUNTIME_REQUIRED',
    error:
      'Live email dispatch from contact@zoewave.com to developer@ylabz.com runs via the Cloudflare Workers EMAIL binding once deployed with Wrangler.',
  });
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application.
 */
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) =>
      response ? writeResponseToNodeResponse(response, res) : next(),
    )
    .catch(next);
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
