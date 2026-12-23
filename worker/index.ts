import {
  buildContactEmailContent,
  CONTACT_FROM_EMAIL,
  CONTACT_FROM_NAME,
  CONTACT_TO_EMAIL,
  parseAndValidateContactPayload,
} from '../src/app/data/contact-email';

interface EmailAddress {
  email: string;
  name?: string;
}

interface EmailSendRequest {
  from: string | EmailAddress;
  to: string | EmailAddress | (string | EmailAddress)[];
  replyTo?: string | EmailAddress;
  subject: string;
  text?: string;
  html?: string;
}

interface EmailSendResult {
  messageId?: string;
}

interface SendEmailBinding {
  send(message: EmailSendRequest): Promise<EmailSendResult>;
}

interface AssetsBinding {
  fetch(request: Request): Promise<Response>;
}

export interface Env {
  ASSETS: AssetsBinding;
  EMAIL: SendEmailBinding;
}

const MAX_BODY_BYTES = 16 * 1024;

function jsonResponse(payload: unknown, status: number): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

async function handleContactPost(request: Request, env: Env): Promise<Response> {
  const contentType = request.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return jsonResponse({ ok: false, error: 'Content-Type must be application/json.' }, 415);
  }

  const contentLengthHeader = request.headers.get('content-length');
  if (contentLengthHeader) {
    const declaredBytes = Number.parseInt(contentLengthHeader, 10);
    if (!Number.isNaN(declaredBytes) && declaredBytes > MAX_BODY_BYTES) {
      return jsonResponse({ ok: false, error: 'Request payload is too large.' }, 413);
    }
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse({ ok: false, error: 'Unable to read request body.' }, 400);
  }

  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, error: 'Request payload is too large.' }, 413);
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ ok: false, error: 'Malformed JSON body.' }, 400);
  }

  const validation = parseAndValidateContactPayload(parsedBody);
  if (!validation.ok) {
    return jsonResponse({ ok: false, error: validation.error || 'Invalid form submission.' }, 400);
  }

  if (validation.isSpamTrap || !validation.data) {
    return jsonResponse({ ok: true, provider: 'cloudflare-email-service' }, 200);
  }

  if (!env.EMAIL || typeof env.EMAIL.send !== 'function') {
    return jsonResponse(
      {
        ok: false,
        error: 'Cloudflare Email Service binding (EMAIL) is not configured on this Worker.',
      },
      503,
    );
  }

  const { subject, text, html } = buildContactEmailContent(validation.data);

  try {
    const result = await env.EMAIL.send({
      from: {
        email: CONTACT_FROM_EMAIL,
        name: CONTACT_FROM_NAME,
      },
      to: CONTACT_TO_EMAIL,
      replyTo: {
        email: validation.data.email,
        name: validation.data.name,
      },
      subject,
      text,
      html,
    });

    return jsonResponse(
      {
        ok: true,
        messageId: result?.messageId ?? null,
        from: CONTACT_FROM_EMAIL,
        to: CONTACT_TO_EMAIL,
        provider: 'cloudflare-email-service',
      },
      200,
    );
  } catch (error: unknown) {
    const errorCode =
      error && typeof error === 'object' && 'code' in error
        ? String((error as { code?: unknown }).code)
        : '';

    if (errorCode === 'E_RECIPIENT_PLAN_RESTRICTED') {
      return jsonResponse(
        {
          ok: false,
          code: errorCode,
          error:
            'Recipient developer@ylabz.com must be verified in Cloudflare Email Service before sending on the Workers Free plan.',
        },
        403,
      );
    }

    return jsonResponse(
      {
        ok: false,
        code: errorCode || 'E_EMAIL_SEND_FAILED',
        error: 'Unable to dispatch email via Cloudflare Email Service. Please verify domain onboarding and try again.',
      },
      502,
    );
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === '/api/contact') {
      if (request.method === 'POST') {
        return handleContactPost(request, env);
      }
      if (request.method === 'OPTIONS') {
        return new Response(null, { status: 204 });
      }
      return jsonResponse({ ok: false, error: 'Method not allowed.' }, 405);
    }

    return env.ASSETS.fetch(request);
  },
};
