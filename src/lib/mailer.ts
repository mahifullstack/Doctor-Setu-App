import nodemailer from 'nodemailer';

export interface MailOptions {
  to: string;
  subject: string;
  html: string;
}

/**
 * Sends transactional emails via Nodemailer when SMTP env vars are configured.
 * Falls back to structured console logging in local dev without SMTP credentials.
 */
export async function sendMail({ to, subject, html }: MailOptions): Promise<void> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const port = Number(process.env.SMTP_PORT || '587');
  const from = process.env.SMTP_FROM || 'Doctor Setu <no-reply@doctorsetu.in>';

  if (!host || !user || !pass) {
    console.info(`[Mailer:dev-preview] To: ${to} | Subject: ${subject}`);
    return;
  }

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from,
      to,
      subject,
      html,
    });
  } catch (err) {
    console.error('[Mailer] Failed to send email:', err);
  }
}

