import { smtpTransportOptions } from '../clients/smtp-config';

describe('smtpTransportOptions', () => {
  it('keeps numeric port and boolean secure values', () => {
    expect(
      smtpTransportOptions({
        host: 'smtp.example.com',
        port: 465,
        secure: true,
        auth: { user: 'mailer', pass: 'secret' },
      }),
    ).toEqual({
      host: 'smtp.example.com',
      port: 465,
      secure: true,
      auth: { user: 'mailer', pass: 'secret' },
    });
  });

  it('coerces port and secure strings from environment variables', () => {
    expect(
      smtpTransportOptions({
        host: 'smtp.example.com',
        port: ' 587 ',
        secure: ' FALSE ',
      }),
    ).toEqual({
      host: 'smtp.example.com',
      port: 587,
      secure: false,
    });

    expect(smtpTransportOptions({ host: 'smtp.example.com', secure: 'yes' }).secure).toBe(true);
    expect(smtpTransportOptions({ host: 'smtp.example.com', secure: 'on' }).secure).toBe(true);
    expect(smtpTransportOptions({ host: 'smtp.example.com', secure: '1' }).secure).toBe(true);
    expect(smtpTransportOptions({ host: 'smtp.example.com', secure: 'no' }).secure).toBe(false);
    expect(smtpTransportOptions({ host: 'smtp.example.com', secure: 'off' }).secure).toBe(false);
    expect(smtpTransportOptions({ host: 'smtp.example.com', secure: '0' }).secure).toBe(false);
    expect(smtpTransportOptions({ host: 'smtp.example.com', secure: '' }).secure).toBe(false);
    expect(smtpTransportOptions({ host: 'smtp.example.com', secure: 'true' }).secure).toBe(true);
  });

  it('leaves values that cannot be coerced so nodemailer can reject them', () => {
    expect(smtpTransportOptions({ host: 'smtp.example.com', port: 'smtp' }).port).toBe('smtp');
    expect(smtpTransportOptions({ host: 'smtp.example.com', port: '   ' }).port).toBe('   ');
    expect(smtpTransportOptions({ host: 'smtp.example.com', port: '' }).port).toBe('');
    expect(smtpTransportOptions({ host: 'smtp.example.com', secure: 'maybe' }).secure).toBe(
      'maybe',
    );
  });

  it('omits auth when it is missing or empty', () => {
    expect(smtpTransportOptions({ host: 'localhost', port: 1025 })).toEqual({
      host: 'localhost',
      port: 1025,
    });
    expect(
      smtpTransportOptions({
        host: 'localhost',
        auth: { user: '  ', pass: '' },
      }),
    ).toEqual({ host: 'localhost' });
  });

  it('keeps auth when a username or password is set', () => {
    expect(
      smtpTransportOptions({
        host: 'smtp.example.com',
        auth: { user: 'mailer', pass: '' },
      }).auth,
    ).toEqual({ user: 'mailer', pass: '' });
    expect(
      smtpTransportOptions({
        host: 'smtp.example.com',
        auth: { user: '', pass: 'secret' },
      }).auth,
    ).toEqual({ user: '', pass: 'secret' });
  });

  it('passes extra nodemailer fields through', () => {
    expect(
      smtpTransportOptions({
        host: 'smtp.example.com',
        pool: true,
        requireTLS: true,
      }),
    ).toEqual({
      host: 'smtp.example.com',
      pool: true,
      requireTLS: true,
    });
  });
});
