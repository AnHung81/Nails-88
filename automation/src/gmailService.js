import { google } from 'googleapis';
import nodemailer from 'nodemailer';
import { config, SERVICES } from './config.js';

function getAuth() {
  const auth = new google.auth.OAuth2(
    config.google.clientId,
    config.google.clientSecret
  );
  auth.setCredentials({ refresh_token: config.google.refreshToken });
  return auth;
}

async function getTransport() {
  const auth = getAuth();
  const { token } = await auth.getAccessToken();
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      type: 'OAuth2',
      user: config.gmail.user,
      clientId: config.google.clientId,
      clientSecret: config.google.clientSecret,
      refreshToken: config.google.refreshToken,
      accessToken: token,
    },
  });
}

/**
 * Send a booking confirmation to the customer.
 */
export async function sendCustomerConfirmation({ name, email, phone, service, date, time, calendarLink }) {
  if (!email) return;

  const serviceInfo = SERVICES[service] || { name: service, price: '' };
  const transport = await getTransport();

  const formattedDate = new Date(date).toLocaleDateString('fi-FI', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
    timeZone: config.business.timezone,
  });

  await transport.sendMail({
    from: `${config.business.name} <${config.gmail.user}>`,
    to: email,
    subject: `Varausvahvistus — ${serviceInfo.name} ${formattedDate}`,
    html: `
<!DOCTYPE html>
<html lang="fi">
<body style="font-family: 'Helvetica Neue', Arial, sans-serif; background:#fdf2f8; padding:32px 0; margin:0;">
  <div style="max-width:520px; margin:0 auto; background:#fff; border-radius:16px; overflow:hidden; box-shadow:0 4px 24px rgba(0,0,0,0.08);">
    <div style="background:#d4afb9; padding:28px 32px;">
      <h1 style="margin:0; color:#fff; font-size:22px; font-weight:600;">Varauksesi on vahvistettu! 💅</h1>
    </div>
    <div style="padding:28px 32px;">
      <p style="color:#2f3e46; font-size:16px;">Hei ${name},</p>
      <p style="color:#555; font-size:15px;">Varauksesi on vahvistettu. Tässä yhteenveto:</p>

      <table style="width:100%; border-collapse:collapse; margin:20px 0;">
        <tr><td style="padding:10px 0; color:#888; font-size:14px; width:40%;">Palvelu</td><td style="padding:10px 0; color:#2f3e46; font-size:15px; font-weight:600;">${serviceInfo.name}</td></tr>
        <tr style="border-top:1px solid #f0e6ee;"><td style="padding:10px 0; color:#888; font-size:14px;">Hinta</td><td style="padding:10px 0; color:#2f3e46; font-size:15px;">${serviceInfo.price}</td></tr>
        <tr style="border-top:1px solid #f0e6ee;"><td style="padding:10px 0; color:#888; font-size:14px;">Päivä</td><td style="padding:10px 0; color:#2f3e46; font-size:15px;">${formattedDate}</td></tr>
        <tr style="border-top:1px solid #f0e6ee;"><td style="padding:10px 0; color:#888; font-size:14px;">Kellonaika</td><td style="padding:10px 0; color:#2f3e46; font-size:15px;">${time}</td></tr>
        <tr style="border-top:1px solid #f0e6ee;"><td style="padding:10px 0; color:#888; font-size:14px;">Osoite</td><td style="padding:10px 0; color:#2f3e46; font-size:15px;">${config.business.address}</td></tr>
      </table>

      ${calendarLink ? `<a href="${calendarLink}" style="display:inline-block; background:#d4afb9; color:#fff; padding:12px 24px; border-radius:8px; text-decoration:none; font-size:15px; margin:8px 0;">Lisää kalenteriin</a>` : ''}

      <p style="color:#555; font-size:14px; margin-top:24px;">Jos sinun täytyy peruuttaa tai muuttaa aikaa, ota yhteyttä:<br>
        <strong>📞 ${config.business.phone}</strong><br>
        Viimeistään 24 tuntia ennen ajanvarausta.
      </p>
      <p style="color:#888; font-size:13px; margin-top:8px;">Nähdään pian!<br><strong>${config.business.name}</strong></p>
    </div>
  </div>
</body>
</html>`,
  });
}

/**
 * Notify the business owner of a new booking.
 */
export async function sendBusinessNotification({ name, phone, email, service, date, time }) {
  const serviceInfo = SERVICES[service] || { name: service, price: '' };
  const transport = await getTransport();

  const formattedDate = new Date(date).toLocaleDateString('fi-FI', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
    timeZone: config.business.timezone,
  });

  await transport.sendMail({
    from: `${config.business.name} Automaatio <${config.gmail.user}>`,
    to: config.gmail.businessEmail,
    subject: `Uusi varaus: ${name} — ${serviceInfo.name} ${formattedDate} klo ${time}`,
    html: `
<div style="font-family:Arial,sans-serif; max-width:480px;">
  <h2 style="color:#d4afb9;">Uusi Facebook-varaus</h2>
  <table style="width:100%; border-collapse:collapse;">
    <tr><td style="padding:8px; font-weight:bold; color:#555;">Nimi</td><td style="padding:8px;">${name}</td></tr>
    <tr style="background:#f9f0f5;"><td style="padding:8px; font-weight:bold; color:#555;">Puhelin</td><td style="padding:8px;">${phone || '—'}</td></tr>
    <tr><td style="padding:8px; font-weight:bold; color:#555;">Sähköposti</td><td style="padding:8px;">${email || '—'}</td></tr>
    <tr style="background:#f9f0f5;"><td style="padding:8px; font-weight:bold; color:#555;">Palvelu</td><td style="padding:8px;">${serviceInfo.name} (${serviceInfo.price})</td></tr>
    <tr><td style="padding:8px; font-weight:bold; color:#555;">Päivä</td><td style="padding:8px;">${formattedDate}</td></tr>
    <tr style="background:#f9f0f5;"><td style="padding:8px; font-weight:bold; color:#555;">Kellonaika</td><td style="padding:8px;">${time}</td></tr>
  </table>
  <p style="color:#888; font-size:12px; margin-top:16px;">Lähde: Facebook Lead Ads automaatio</p>
</div>`,
  });
}
