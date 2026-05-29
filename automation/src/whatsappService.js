import axios from 'axios';
import { config, SERVICES } from './config.js';

const BASE = `https://graph.facebook.com/${config.whatsapp.apiVersion}`;

/**
 * Send a plain text WhatsApp message.
 */
export async function sendWhatsAppMessage(phoneNumber, text) {
  const phone = normalizePhone(phoneNumber);
  if (!phone) return;

  await axios.post(
    `${BASE}/${config.whatsapp.phoneNumberId}/messages`,
    {
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to: phone,
      type: 'text',
      text: { body: text },
    },
    {
      headers: {
        Authorization: `Bearer ${config.whatsapp.accessToken}`,
        'Content-Type': 'application/json',
      },
    }
  );
}

/**
 * Send a booking confirmation via WhatsApp.
 */
export async function sendBookingConfirmation({ name, phone, service, date, time }) {
  if (!phone) return;

  const serviceInfo = SERVICES[service] || { name: service, price: '' };
  const formattedDate = new Date(date).toLocaleDateString('fi-FI', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
    timeZone: config.business.timezone,
  });

  const message = [
    `✅ *Varausvahvistus — ${config.business.name}*`,
    '',
    `Hei ${name}! Varauksesi on vahvistettu.`,
    '',
    `💅 *Palvelu:* ${serviceInfo.name}`,
    `📅 *Päivä:* ${formattedDate}`,
    `🕐 *Kellonaika:* ${time}`,
    `📍 *Osoite:* ${config.business.address}`,
    `💰 *Hinta:* ${serviceInfo.price}`,
    '',
    `Peruutukset viimeistään 24h ennen → ${config.business.phone}`,
    '',
    'Nähdään pian! 🌸',
  ].join('\n');

  await sendWhatsAppMessage(phone, message);
}

/**
 * Normalise a Finnish phone number to E.164 format (+358...).
 */
function normalizePhone(phone) {
  if (!phone) return null;
  const digits = phone.replace(/\D/g, '');
  if (digits.startsWith('358')) return '+' + digits;
  if (digits.startsWith('0')) return '+358' + digits.slice(1);
  if (digits.startsWith('+')) return phone.replace(/\s/g, '');
  return '+' + digits;
}
