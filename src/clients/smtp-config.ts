import type { SMTPAuth, SMTPClientConfig } from '../types/emails.types';

const TRUE_VALUES = new Set(['true', 'yes', 'on', '1']);
const FALSE_VALUES = new Set(['false', 'no', 'off', '0', '']);

/**
 * Converts registered SMTP config into nodemailer transport options.
 * Environment variables arrive as strings, so `port` and `secure` are coerced here.
 * Empty auth is dropped so a local catcher can accept mail without a username.
 */
export function smtpTransportOptions(config: SMTPClientConfig): Record<string, unknown> {
  const options: Record<string, unknown> = { ...config };

  if (config.port !== undefined) {
    options.port = parsePort(config.port);
  }

  if (config.secure !== undefined) {
    options.secure = parseSecure(config.secure);
  }

  if (shouldOmitAuth(config.auth)) {
    delete options.auth;
  }

  return options;
}

function parsePort(port: number | string): number | string {
  if (typeof port === 'number') {
    return port;
  }

  const trimmed = port.trim();
  if (trimmed === '') {
    return port;
  }

  const parsed = Number(trimmed);
  return Number.isFinite(parsed) ? parsed : port;
}

function parseSecure(secure: boolean | string): boolean | string {
  if (typeof secure === 'boolean') {
    return secure;
  }

  const normalized = secure.trim().toLowerCase();
  if (TRUE_VALUES.has(normalized)) {
    return true;
  }
  if (FALSE_VALUES.has(normalized)) {
    return false;
  }

  return secure;
}

function shouldOmitAuth(auth: SMTPAuth | undefined): boolean {
  if (!auth) {
    return true;
  }

  return auth.user.trim() === '' && auth.pass === '';
}
