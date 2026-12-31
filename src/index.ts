export {
  DuplicateEmailClientKeyError,
  EmailClientTypeMismatchError,
  EmailProviderNotInstalledError,
  InvalidEmailContentError,
  MultipleDefaultEmailClientsError,
  NoDefaultEmailClientError,
  UnknownEmailClientKeyError,
} from './emails.errors';
export { EmailsModule } from './emails.module';
export { EmailService } from './services/email.service';
export { EmailClientTypes } from './types/emails.types';
export type {
  AdditionalSendEmailProps,
  EmailAttachment,
  EmailBodyProps,
  EmailClientOptions,
  EmailModuleClientOptions,
  EmailModuleOptions,
  EmailUserAddress,
  MailtrapClientConfig,
  MailtrapClientOptions,
  MailtrapOptions,
  MailtrapSendOptions,
  SendEmailProps,
  SendEmailResult,
  SESClientConfig,
  SESClientOptions,
  SESCredentials,
  SESMessageTag,
  SESOptions,
  SESSendOptions,
  SMTPAuth,
  SMTPClientConfig,
  SMTPClientOptions,
  SMTPOptions,
  SMTPSendOptions,
} from './types/emails.types';
