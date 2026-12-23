export const CONTACT_FROM_EMAIL = 'contact@zoewave.com';
export const CONTACT_FROM_NAME = 'ZoeWave Contact Desk';
export const CONTACT_TO_EMAIL = 'developer@ylabz.com';

export const ALLOWED_CONTACT_TOPICS = [
  'R&D Collaboration',
  'Product Design',
  'Venture Partnership',
  'Media & Speaking',
  'General Inquiry',
] as const;

export interface ContactSubmissionPayload {
  name: string;
  email: string;
  organization: string;
  topic: string;
  message: string;
}

export interface ParsedContactResult {
  ok: boolean;
  data?: ContactSubmissionPayload;
  isSpamTrap?: boolean;
  error?: string;
}

export interface BuiltContactEmail {
  subject: string;
  text: string;
  html: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function stripControlChars(value: string, allowNewlines: boolean): string {
  let out = '';
  for (let i = 0; i < value.length; i++) {
    const code = value.charCodeAt(i);
    if (code === 127) {
      continue;
    }
    if (code < 32) {
      if (allowNewlines && (code === 10 || code === 9)) {
        out += value[i];
      } else if (!allowNewlines && code === 9) {
        out += ' ';
      }
      continue;
    }
    out += value[i];
  }
  return out;
}

export function sanitizeSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return stripControlChars(value.replace(/[\r\n]+/g, ' '), false)
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function sanitizeMessage(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') {
    return '';
  }
  return stripControlChars(value.replace(/\r\n/g, '\n').replace(/\r/g, '\n'), true)
    .trim()
    .slice(0, maxLength);
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function parseAndValidateContactPayload(body: unknown): ParsedContactResult {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, error: 'Invalid request payload.' };
  }

  const record = body as Record<string, unknown>;

  // Hidden honeypot field: bots fill it out; humans leave it blank
  const honeypot = typeof record['website'] === 'string' ? record['website'].trim() : '';
  if (honeypot.length > 0) {
    return { ok: true, isSpamTrap: true };
  }

  const name = sanitizeSingleLine(record['name'], 120);
  const email = sanitizeSingleLine(record['email'], 254);
  const organization = sanitizeSingleLine(record['organization'], 150);
  const rawTopic = sanitizeSingleLine(record['topic'], 80);
  const topic = (ALLOWED_CONTACT_TOPICS as readonly string[]).includes(rawTopic)
    ? rawTopic
    : 'General Inquiry';
  const message = sanitizeMessage(record['message'], 5000);

  if (name.length < 2) {
    return { ok: false, error: 'Name must be at least 2 characters.' };
  }
  if (!EMAIL_PATTERN.test(email)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }
  if (message.length < 10) {
    return { ok: false, error: 'Message must be at least 10 characters long.' };
  }

  return {
    ok: true,
    isSpamTrap: false,
    data: {
      name,
      email,
      organization,
      topic,
      message,
    },
  };
}

export function buildContactEmailContent(
  data: ContactSubmissionPayload,
  submittedAtIso = new Date().toISOString(),
): BuiltContactEmail {
  const safeSubjectTopic = sanitizeSingleLine(data.topic, 60);
  const safeSubjectName = sanitizeSingleLine(data.name, 80);
  const subject = `[ZoeWave ${safeSubjectTopic}] Inquiry from ${safeSubjectName}`;

  const orgLine = data.organization ? data.organization : 'Not specified';

  const text = [
    'New ZoeWave Contact Inquiry',
    '===========================',
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Organization: ${orgLine}`,
    `Topic: ${data.topic}`,
    `Submitted: ${submittedAtIso}`,
    '',
    'Message:',
    data.message,
  ].join('\n');

  const escapedName = escapeHtml(data.name);
  const escapedEmail = escapeHtml(data.email);
  const escapedOrg = escapeHtml(orgLine);
  const escapedTopic = escapeHtml(data.topic);
  const escapedTimestamp = escapeHtml(submittedAtIso);
  const escapedMessageHtml = escapeHtml(data.message).replace(/\n/g, '<br />');

  const html = `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:24px;background-color:#faf8ff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0f172a;">
    <div style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #f5d0fe;border-radius:16px;overflow:hidden;">
      <div style="height:6px;background:linear-gradient(90deg,#ec4899,#a855f7,#38bdf8);"></div>
      <div style="padding:28px;">
        <p style="margin:0 0 6px;font-size:12px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#db2777;">
          ZoeWave Enterprises • Contact Desk
        </p>
        <h1 style="margin:0 0 20px;font-size:20px;line-height:1.3;color:#0f172a;">
          ${escapeHtml(subject)}
        </h1>
        <table role="presentation" style="width:100%;border-collapse:collapse;margin-bottom:20px;font-size:14px;">
          <tr>
            <td style="padding:8px 0;color:#64748b;width:130px;font-weight:600;">Sender</td>
            <td style="padding:8px 0;color:#0f172a;font-weight:600;">${escapedName}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#64748b;font-weight:600;">Reply-To</td>
            <td style="padding:8px 0;color:#0f172a;">${escapedEmail}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#64748b;font-weight:600;">Organization</td>
            <td style="padding:8px 0;color:#0f172a;">${escapedOrg}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#64748b;font-weight:600;">Topic</td>
            <td style="padding:8px 0;color:#0f172a;">${escapedTopic}</td>
          </tr>
          <tr>
            <td style="padding:8px 0;color:#64748b;font-weight:600;">Submitted</td>
            <td style="padding:8px 0;color:#475569;font-size:12px;">${escapedTimestamp}</td>
          </tr>
        </table>
        <div style="padding:16px;background:#fffafd;border:1px solid #fbcfe8;border-radius:12px;font-size:14px;line-height:1.6;color:#1e293b;">
          ${escapedMessageHtml}
        </div>
        <p style="margin:20px 0 0;font-size:12px;color:#64748b;">
          Sent via Cloudflare Email Service from ${CONTACT_FROM_EMAIL} to ${CONTACT_TO_EMAIL}. Reply directly to respond to ${escapedName}.
        </p>
      </div>
    </div>
  </body>
</html>`;

  return { subject, text, html };
}
