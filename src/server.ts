import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express from 'express';
import {join} from 'node:path';
import {
  buildContactEmailContent,
  CONTACT_FROM_EMAIL,
  CONTACT_FROM_NAME,
  CONTACT_TO_EMAIL,
  parseAndValidateContactPayload,
} from './app/data/contact-email';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

app.set('trust proxy', 1);

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_MAX_TRACKED_IPS = 1000;
const contactRateLimitMap = new Map<string, {count: number; resetAt: number}>();
const CLOUDFLARE_ACCOUNT_ID_PATTERN = /^[a-f0-9]{32}$/i;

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

app.post('/api/contact', express.json({limit: '16kb'}), async (req, res) => {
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

  const accountId = (process.env['CLOUDFLARE_ACCOUNT_ID'] || '').trim();
  const apiToken = (process.env['CLOUDFLARE_EMAIL_API_TOKEN'] || '').trim();

  if (!accountId || !apiToken) {
    res.status(503).json({
      ok: false,
      code: 'E_CLOUDFLARE_ENV_REQUIRED',
      error:
        'Live email sending uses the Cloudflare Workers EMAIL binding in production. To send live emails from this Node preview server, configure CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_EMAIL_API_TOKEN in server environment secrets.',
    });
    return;
  }

  if (!CLOUDFLARE_ACCOUNT_ID_PATTERN.test(accountId)) {
    res.status(500).json({
      ok: false,
      error: 'CLOUDFLARE_ACCOUNT_ID is not in a valid 32-character Cloudflare account ID format.',
    });
    return;
  }

  const {subject, text, html} = buildContactEmailContent(validation.data);

  try {
    const cfResponse = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/email/sending/send`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: {
            email: CONTACT_FROM_EMAIL,
            name: CONTACT_FROM_NAME,
          },
          to: CONTACT_TO_EMAIL,
          reply_to: {
            email: validation.data.email,
            name: validation.data.name,
          },
          subject,
          text,
          html,
        }),
      },
    );

    const cfJson = (await cfResponse.json().catch(() => null)) as {
      success?: boolean;
      result?: {message_id?: string; messageId?: string};
      errors?: {code?: number | string; message?: string}[];
    } | null;

    if (!cfResponse.ok || (cfJson && cfJson.success === false)) {
      const firstError = cfJson?.errors?.[0];
      const status = cfResponse.status === 403 ? 403 : 502;
      res.status(status).json({
        ok: false,
        code: firstError?.code ? String(firstError.code) : 'E_EMAIL_SEND_FAILED',
        error:
          status === 403
            ? 'Recipient developer@ylabz.com must be verified in Cloudflare Email Service on the Workers Free plan.'
            : 'Unable to dispatch email via Cloudflare Email Service. Please verify domain onboarding and credentials.',
      });
      return;
    }

    res.status(200).json({
      ok: true,
      messageId: cfJson?.result?.messageId || cfJson?.result?.message_id || null,
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      provider: 'cloudflare-email-service',
    });
  } catch {
    res.status(502).json({
      ok: false,
      error: 'Network error while contacting Cloudflare Email Service. Please try again shortly.',
    });
  }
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
