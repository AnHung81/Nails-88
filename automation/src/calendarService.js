import { google } from 'googleapis';
import { config, SERVICES } from './config.js';

function getAuth() {
  const auth = new google.auth.OAuth2(
    config.google.clientId,
    config.google.clientSecret
  );
  auth.setCredentials({ refresh_token: config.google.refreshToken });
  return auth;
}

/**
 * Create a calendar event for a confirmed appointment.
 * Returns the created event object.
 */
export async function bookAppointment({ name, phone, email, service, date, time }) {
  const auth = getAuth();
  const calendar = google.calendar({ version: 'v3', auth });

  const serviceInfo = SERVICES[service] || { name: service, duration: 60 };
  const [hours, minutes] = time.split(':').map(Number);

  const startDate = new Date(date);
  startDate.setHours(hours, minutes, 0, 0);

  const endDate = new Date(startDate);
  endDate.setMinutes(endDate.getMinutes() + serviceInfo.duration);

  const event = {
    summary: `${serviceInfo.name} — ${name}`,
    description: [
      `Asiakas: ${name}`,
      `Puhelin: ${phone || 'ei annettu'}`,
      `Sähköposti: ${email || 'ei annettu'}`,
      `Palvelu: ${serviceInfo.name} (${serviceInfo.price})`,
      `Lähde: Facebook Lead`,
    ].join('\n'),
    location: config.business.address,
    start: {
      dateTime: startDate.toISOString(),
      timeZone: config.business.timezone,
    },
    end: {
      dateTime: endDate.toISOString(),
      timeZone: config.business.timezone,
    },
    reminders: {
      useDefault: false,
      overrides: [
        { method: 'email', minutes: 24 * 60 },
        { method: 'popup', minutes: 60 },
      ],
    },
  };

  const response = await calendar.events.insert({
    calendarId: config.google.calendarId,
    resource: event,
    sendUpdates: 'none',
  });

  return response.data;
}

/**
 * Return available slots for a given date (ISO date string, e.g. "2024-06-15").
 * Checks existing calendar events and removes already-booked slots.
 */
export async function getAvailableSlots(dateStr) {
  const auth = getAuth();
  const calendar = google.calendar({ version: 'v3', auth });

  const dayStart = new Date(`${dateStr}T00:00:00`);
  const dayEnd = new Date(`${dateStr}T23:59:59`);

  const res = await calendar.events.list({
    calendarId: config.google.calendarId,
    timeMin: dayStart.toISOString(),
    timeMax: dayEnd.toISOString(),
    singleEvents: true,
    orderBy: 'startTime',
  });

  const bookedTimes = (res.data.items || []).map(e => {
    if (!e.start?.dateTime) return null;
    const d = new Date(e.start.dateTime);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }).filter(Boolean);

  return config.business.appointmentSlots.filter(slot => !bookedTimes.includes(slot));
}
