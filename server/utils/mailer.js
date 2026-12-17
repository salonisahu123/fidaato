import nodemailer from 'nodemailer';

export async function sendLeadAlert({ to, subject, heading, details }) {
  try {
    const host = process.env.SMTP_HOST;
    if (!host) {
      console.log(`[Email Alert Log] To: ${to} | Subject: ${subject}`);
      return;
    }

    const transporter = nodemailer.createTransport({
      host,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: process.env.SMTP_USER
        ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
        : undefined,
    });

    const rows = Object.entries(details)
      .map(
        ([k, v]) =>
          `<tr><td style="padding:8px;border-bottom:1px solid #e2e8f0;font-weight:bold;">${k}</td><td style="padding:8px;border-bottom:1px solid #e2e8f0;">${v}</td></tr>`
      )
      .join('');

    await transporter.sendMail({
      from: process.env.SMTP_FROM || 'noreply@fidaato.in',
      to,
      subject,
      html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto;padding:20px;border:1px solid #e2e8f0;border-radius:10px;">
        <h2 style="color:#1d4ed8;margin-top:0;">${heading}</h2>
        <table style="width:100%;border-collapse:collapse;">${rows}</table>
      </div>`,
    });
  } catch (err) {
    console.warn('Email alert skipped:', err.message);
  }
}
