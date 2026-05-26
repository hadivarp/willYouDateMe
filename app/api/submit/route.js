import nodemailer from 'nodemailer';
import { NextResponse } from 'next/server';

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function getEmailConfig() {
  const {
    DATE_REQUEST_EMAIL,
    SMTP_HOST,
    SMTP_PORT,
    SMTP_SECURE,
    SMTP_USER,
    SMTP_PASS,
    EMAIL_FROM,
  } = process.env;

  if (
    !DATE_REQUEST_EMAIL ||
    !SMTP_HOST ||
    !SMTP_PORT ||
    !SMTP_USER ||
    !SMTP_PASS
  ) {
    return null;
  }

  return {
    to: DATE_REQUEST_EMAIL,
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: SMTP_SECURE === 'true',
    user: SMTP_USER,
    pass: SMTP_PASS,
    from: EMAIL_FROM || SMTP_USER,
  };
}

export async function POST(request) {
  const payload = await request.json().catch(() => null);

  if (!payload?.date || !payload?.time || !payload?.food) {
    return NextResponse.json(
      { error: 'Missing date, time, or food preference.' },
      { status: 400 },
    );
  }

  const config = getEmailConfig();

  if (!config) {
    console.info('Date invite response received without SMTP config:', payload);
    return NextResponse.json({
      ok: true,
      emailed: false,
      message: 'Response received. Add SMTP settings to send email.',
    });
  }

  const transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });

  const safeDate = escapeHtml(payload.date);
  const safeTime = escapeHtml(payload.time);
  const safeFood = escapeHtml(payload.food);

  await transporter.sendMail({
    from: config.from,
    to: config.to,
    subject: 'Date invitation accepted',
    text: [
      'The answer is YES.',
      '',
      `Preferred date: ${payload.date}`,
      `Preferred time: ${payload.time}`,
      `Food preference: ${payload.food}`,
      '',
      'This was sent from the Date Invite web app.',
    ].join('\n'),
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6;">
        <h1>Good news: yes</h1>
        <p><strong>Preferred date:</strong> ${safeDate}</p>
        <p><strong>Preferred time:</strong> ${safeTime}</p>
        <p><strong>Food preference:</strong> ${safeFood}</p>
        <p>This was sent from the Date Invite web app.</p>
      </div>
    `,
  });

  return NextResponse.json({ ok: true, emailed: true });
}
