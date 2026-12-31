import type { Readable } from 'node:stream';
import type { Url } from 'node:url';

export type EmailUserAddress =
  | string
  | {
      name: string;
      address: string;
    };

export type EmailAttachment = {
  filename: string;
  contentType?: string;
  content?: string | Buffer | Readable;
  path?: string | Url;
  cid?: string;
  encoding?: string;
};

export type EmailBodyProps = {
  from?: EmailUserAddress;
  to: EmailUserAddress[];
  cc?: EmailUserAddress[];
  bcc?: EmailUserAddress[];
  subject: string;
  text?: string;
  html?: string;
  attachments?: EmailAttachment[];
  headers?: Record<string, string>;
};

export enum EmailClientTypes {
  SES = 'SES',
  MAILTRAP = 'MAILTRAP',
  SMTP = 'SMTP',
}

export type SESCredentials = {
  accessKeyId: string;
  secretAccessKey: string;
  sessionToken?: string;
};

export type SESClientConfig = {
  region?: string;
  endpoint?: string;
  credentials?: SESCredentials;
  [option: string]: unknown;
};

export type SESMessageTag = {
  Name: string;
  Value: string;
};

export type SESSendOptions = {
  type: EmailClientTypes.SES;
  Source?: string;
  Destinations?: string[];
  FromArn?: string;
  SourceArn?: string;
  ReturnPathArn?: string;
  Tags?: SESMessageTag[];
  ConfigurationSetName?: string;
};

export type SESOptions = {
  defaultSenderEmail: string;
  config?: SESClientConfig;
};

export type SESClientOptions = {
  type: EmailClientTypes.SES;
  SES: SESOptions;
};

export type MailtrapClientConfig = {
  token: string;
  sandbox?: boolean;
  testInboxId?: number;
  accountId?: number;
  organizationId?: number;
  bulk?: boolean;
  [option: string]: unknown;
};

export type MailtrapSendOptions = {
  type: EmailClientTypes.MAILTRAP;
  category?: string;
  custom_variables?: Record<string, string | number | boolean>;
  sandbox?: boolean;
};

export type MailtrapOptions = {
  config: MailtrapClientConfig;
  defaultSenderEmail: string;
};

export type MailtrapClientOptions = {
  type: EmailClientTypes.MAILTRAP;
  MAILTRAP: MailtrapOptions;
};

/**
 * SMTP login. Omit `auth` on the client config when the server accepts unauthenticated mail.
 */
export type SMTPAuth = {
  user: string;
  pass: string;
};

/**
 * Nodemailer SMTP transport settings.
 * `port` and `secure` accept strings so values from `SMTP_PORT` and `SMTP_SECURE` can be passed through.
 */
export type SMTPClientConfig = {
  host: string;
  port?: number | string;
  secure?: boolean | string;
  auth?: SMTPAuth;
  [option: string]: unknown;
};

export type SMTPSendOptions = {
  type: EmailClientTypes.SMTP;
  [option: string]: unknown;
};

export type SMTPOptions = {
  defaultSenderEmail: string;
  config: SMTPClientConfig;
};

export type SMTPClientOptions = {
  type: EmailClientTypes.SMTP;
  SMTP: SMTPOptions;
};

export type EmailClientOptions = SESClientOptions | MailtrapClientOptions | SMTPClientOptions;

export type AdditionalSendEmailProps = SESSendOptions | MailtrapSendOptions | SMTPSendOptions;

export type SendEmailProps = {
  emailData: EmailBodyProps;
  client?: string | EmailClientOptions;
  options?: AdditionalSendEmailProps;
};

/**
 * Message fields after `send()` applies the default sender, address formatting, and subject trim.
 * Attachments are omitted so the stored copy stays free of streams and file handles.
 */
export type SentEmailData = {
  from: EmailUserAddress;
  to: EmailUserAddress[];
  cc?: EmailUserAddress[];
  bcc?: EmailUserAddress[];
  subject: string;
  text?: string;
  html?: string;
  headers?: Record<string, string>;
};

export type SendEmailResult = {
  messageId: string | undefined;
  provider: EmailClientTypes;
  raw: unknown;
  emailData: SentEmailData;
};

export type EmailModuleClientOptions = { key: string; default?: boolean } & EmailClientOptions;

export type EmailModuleOptions = {
  clients: EmailModuleClientOptions[];
};

export type FormattedEmail = {
  from: EmailUserAddress;
  to: EmailUserAddress[];
  cc?: EmailUserAddress[];
  bcc?: EmailUserAddress[];
  subject: string;
  text?: string;
  html?: string;
  attachments?: EmailAttachment[];
  headers?: Record<string, string>;
};
