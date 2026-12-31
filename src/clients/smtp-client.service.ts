import { Inject, Injectable } from '@nestjs/common';
import { createTransport } from 'nodemailer';
import { throwSendFailure } from '../emails.errors';
import type { EmailUtilsService as EmailUtils } from '../services/email-utils.service';
import { EmailUtilsService } from '../services/email-utils.service';
import {
  EmailBodyProps,
  EmailClientTypes,
  SMTPClientConfig,
  SMTPClientOptions,
  SMTPSendOptions,
  SendEmailResult,
} from '../types/emails.types';
import { smtpTransportOptions } from './smtp-config';
import { stableStringify } from './stable-key';

type MailTransport = {
  sendMail: (mail: Record<string, unknown>) => Promise<unknown>;
};

/**
 * Sends mail through an SMTP server with nodemailer.
 * Transports are cached by the registered client config.
 */
@Injectable()
export class SMTPClientService {
  private readonly transports = new Map<string, MailTransport>();
  private readonly emailUtils: EmailUtils;

  constructor(@Inject(EmailUtilsService) emailUtils: EmailUtils) {
    this.emailUtils = emailUtils;
  }

  async send(props: {
    emailData: EmailBodyProps;
    clientOptions: SMTPClientOptions;
    options?: SMTPSendOptions;
  }): Promise<SendEmailResult> {
    const formatted = this.emailUtils.formatContent(
      props.emailData,
      props.clientOptions.SMTP.defaultSenderEmail,
    );
    const emailData = this.emailUtils.sentEmailData(formatted);

    try {
      const transport = this.transportFor(props.clientOptions.SMTP.config);
      const mail = {
        ...this.providerOptions(props.options),
        from: formatted.from,
        to: formatted.to,
        cc: formatted.cc,
        bcc: formatted.bcc,
        subject: formatted.subject,
        text: formatted.text,
        html: formatted.html,
        attachments: formatted.attachments,
        headers: formatted.headers,
      };
      const response = await transport.sendMail(mail);

      return {
        messageId: this.emailUtils.messageIdFrom(response),
        provider: EmailClientTypes.SMTP,
        raw: response,
        emailData,
      };
    } catch (error: unknown) {
      throwSendFailure(error, emailData);
    }
  }

  private providerOptions(options: SMTPSendOptions | undefined): Record<string, unknown> {
    if (!options) {
      return {};
    }

    const providerOptions: Record<string, unknown> = { ...options };
    delete providerOptions.type;
    return providerOptions;
  }

  private transportFor(config: SMTPClientConfig): MailTransport {
    const key = stableStringify(config);
    const cached = this.transports.get(key);
    if (cached) {
      return cached;
    }

    const transport = createTransport(
      smtpTransportOptions(config) as unknown as Parameters<typeof createTransport>[0],
    ) as unknown as MailTransport;
    this.transports.set(key, transport);
    return transport;
  }
}
