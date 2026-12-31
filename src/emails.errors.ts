import type { SentEmailData } from './types/emails.types';

/**
 * Thrown when two registered clients share a key.
 */
export class DuplicateEmailClientKeyError extends Error {
  constructor(keys: string[]) {
    super(`Duplicate email client keys: ${keys.join(', ')}.`);
    this.name = 'DuplicateEmailClientKeyError';
  }
}

/**
 * Thrown when more than one client is marked as the default.
 */
export class MultipleDefaultEmailClientsError extends Error {
  constructor() {
    super('Only one email client can be the default.');
    this.name = 'MultipleDefaultEmailClientsError';
  }
}

/**
 * Thrown when a send omits the client and no default client is registered.
 */
export class NoDefaultEmailClientError extends Error {
  constructor() {
    super(
      'No default email client is registered. Pass a client key or set default: true on one client.',
    );
    this.name = 'NoDefaultEmailClientError';
  }
}

/**
 * Thrown when a send uses a key that was not registered.
 */
export class UnknownEmailClientKeyError extends Error {
  constructor(key: string) {
    super(`Unknown email client key "${key}".`);
    this.name = 'UnknownEmailClientKeyError';
  }
}

/**
 * Thrown when the message is missing a sender, recipient, subject, or body.
 */
export class InvalidEmailContentError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'InvalidEmailContentError';
  }
}

/**
 * Thrown when a send needs an optional provider package that is not installed.
 * `emailData` is set when the message was already formatted for that send.
 */
export class EmailProviderNotInstalledError extends Error {
  readonly packageName: string;
  readonly emailData?: SentEmailData;

  constructor(packageName: string, emailData?: SentEmailData) {
    super(`Install "${packageName}" to use this email client.`);
    this.name = 'EmailProviderNotInstalledError';
    this.packageName = packageName;
    this.emailData = emailData;
  }
}

/**
 * Thrown when send options or a client type do not match the selected provider.
 */
export class EmailClientTypeMismatchError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'EmailClientTypeMismatchError';
  }
}

/**
 * Thrown when a provider fails after the message was formatted.
 * `emailData` is the formatted message. `cause` is the provider error.
 */
export class EmailSendError extends Error {
  readonly emailData: SentEmailData;

  constructor(emailData: SentEmailData, cause: unknown) {
    super(cause instanceof Error ? cause.message : 'Email send failed.', { cause });
    this.name = 'EmailSendError';
    this.emailData = emailData;
  }
}

/**
 * Re-throws a send failure with the formatted message attached.
 * Call this only after `formatContent` has succeeded.
 */
export function throwSendFailure(error: unknown, emailData: SentEmailData): never {
  if (error instanceof EmailProviderNotInstalledError) {
    throw new EmailProviderNotInstalledError(error.packageName, emailData);
  }

  throw new EmailSendError(emailData, error);
}
