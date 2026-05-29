/**
 * Lead qualification flow for Nails 88.
 *
 * Conversation steps:
 *  1. Welcome + ask for desired service (quick replies)
 *  2. Ask about allergies / special wishes (free text)
 *  3. Ask preferred day (quick replies: this week Mon–Sat)
 *  4. Ask preferred time slot (quick replies: available slots)
 *  5. Confirm summary and ask for approval
 *  6. Book → send confirmations
 */

import {
  getConversation, createConversation, setState, setAnswer, updateConversation, STATES,
} from './conversationStore.js';
import { sendMessage, sendQuickReplies } from './facebookService.js';
import { bookAppointment, getAvailableSlots } from './calendarService.js';
import { sendCustomerConfirmation, sendBusinessNotification } from './gmailService.js';
import { sendBookingConfirmation } from './whatsappService.js';
import { SERVICES, config } from './config.js';

const SERVICE_OPTIONS = [
  { title: 'Rakennekynnet', payload: 'SERVICE_rakennekynnet' },
  { title: 'Geelilakkaus', payload: 'SERVICE_geelilakkaus' },
  { title: 'Ripsienpidennykset', payload: 'SERVICE_ripsienpidennykset' },
  { title: 'Jalkahoito', payload: 'SERVICE_jalkahoito' },
  { title: 'Lisäpalvelu', payload: 'SERVICE_lisapalvelu' },
];

/**
 * Start a new lead conversation. Called when a Facebook Lead Ad fires.
 */
export async function startLeadFlow(senderId, leadData) {
  const existing = getConversation(senderId);
  if (existing && existing.state === STATES.BOOKED) {
    await sendMessage(senderId, `Hei ${leadData.name || 'arvoisa asiakas'}! Sinulla on jo varaus meillä. Soita ${config.business.phone} jos haluat muuttaa sitä.`);
    return;
  }

  createConversation(senderId, leadData);

  const greeting = leadData.name
    ? `Hei ${leadData.name}! 🌸`
    : 'Hei! 🌸';

  await sendMessage(senderId, `${greeting} Kiitos kiinnostuksestasi ${config.business.name}:aa kohtaan! Olen täällä auttamassa sinua varaamaan ajan. Se vie vain hetken.`);

  await sendQuickReplies(
    senderId,
    'Mitä palvelua olet kiinnostunut?',
    SERVICE_OPTIONS
  );

  setState(senderId, STATES.ASKED_SERVICE);
}

/**
 * Handle an incoming Messenger message in the context of an ongoing flow.
 */
export async function handleReply(senderId, messageText, payload) {
  const conv = getConversation(senderId);

  if (!conv) {
    await sendMessage(senderId, `Hei! Voit varata ajan soittamalla ${config.business.phone} tai käymällä osoitteessa ${config.business.address}.`);
    return;
  }

  switch (conv.state) {
    case STATES.ASKED_SERVICE:
      await handleServiceReply(senderId, conv, payload || messageText);
      break;

    case STATES.ASKED_ALLERGIES:
      await handleAllergiesReply(senderId, conv, messageText);
      break;

    case STATES.ASKED_DAY:
      await handleDayReply(senderId, conv, payload || messageText);
      break;

    case STATES.ASKED_TIME:
      await handleTimeReply(senderId, conv, payload || messageText);
      break;

    case STATES.CONFIRMING:
      await handleConfirmation(senderId, conv, payload || messageText);
      break;

    case STATES.BOOKED:
      await sendMessage(senderId, `Varauksesi on jo vahvistettu! 🎉 Jos tarvitset apua, soita ${config.business.phone}.`);
      break;

    default:
      await startLeadFlow(senderId, conv.leadData);
  }
}

async function handleServiceReply(senderId, conv, input) {
  const serviceKey = extractServiceKey(input);
  if (!serviceKey) {
    await sendQuickReplies(senderId, 'Valitse palvelu painamalla alla olevaa vaihtoehtoa:', SERVICE_OPTIONS);
    return;
  }

  setAnswer(senderId, 'service', serviceKey);
  setState(senderId, STATES.ASKED_ALLERGIES);

  const serviceInfo = SERVICES[serviceKey];
  await sendMessage(
    senderId,
    `Loistava valinta! ${serviceInfo.name} (${serviceInfo.price}) 💅\n\nOnko sinulla allergioita, ihoreaktioita tai erityistoiveita jotka meidän tulisi tietää? (Kirjoita "ei" jos ei ole mitään erityistä)`
  );
}

async function handleAllergiesReply(senderId, conv, text) {
  setAnswer(senderId, 'allergies', text);
  setState(senderId, STATES.ASKED_DAY);

  const dayOptions = getUpcomingDayOptions();
  await sendQuickReplies(senderId, 'Mikä päivä sopii sinulle parhaiten?', dayOptions);
}

async function handleDayReply(senderId, conv, input) {
  const dateStr = extractDate(input);
  if (!dateStr) {
    const dayOptions = getUpcomingDayOptions();
    await sendQuickReplies(senderId, 'Valitse päivä painamalla alla olevaa vaihtoehtoa:', dayOptions);
    return;
  }

  setAnswer(senderId, 'date', dateStr);
  setState(senderId, STATES.ASKED_TIME);

  let slots;
  try {
    slots = await getAvailableSlots(dateStr);
  } catch {
    slots = config.business.appointmentSlots;
  }

  if (slots.length === 0) {
    await sendMessage(senderId, 'Valitettavasti tänä päivänä ei ole vapaita aikoja. Valitaan toinen päivä!');
    setState(senderId, STATES.ASKED_DAY);
    const dayOptions = getUpcomingDayOptions();
    await sendQuickReplies(senderId, 'Mikä päivä sopii sinulle parhaiten?', dayOptions);
    return;
  }

  const slotOptions = slots.map(s => ({ title: s, payload: `TIME_${s}` }));
  await sendQuickReplies(senderId, 'Mitä kellonaikaa toivoisit?', slotOptions);
}

async function handleTimeReply(senderId, conv, input) {
  const time = extractTime(input);
  if (!time) {
    await sendMessage(senderId, 'Valitse kellonaika painamalla alla olevia vaihtoehtoja tai kirjoita haluamasi aika (esim. 14:00).');
    return;
  }

  setAnswer(senderId, 'time', time);
  setState(senderId, STATES.CONFIRMING);

  const { answers, leadData } = conv;
  const serviceInfo = SERVICES[answers.service] || { name: answers.service, price: '' };
  const formattedDate = new Date(answers.date).toLocaleDateString('fi-FI', {
    weekday: 'long', day: 'numeric', month: 'long',
    timeZone: config.business.timezone,
  });

  const summary = [
    '📋 *Yhteenveto varauksestasi:*',
    '',
    `👤 Nimi: ${leadData.name || '—'}`,
    `💅 Palvelu: ${serviceInfo.name} (${serviceInfo.price})`,
    `📅 Päivä: ${formattedDate}`,
    `🕐 Aika: ${time}`,
    `📍 Osoite: ${config.business.address}`,
    answers.allergies && answers.allergies.toLowerCase() !== 'ei'
      ? `⚠️ Erityistoiveet: ${answers.allergies}`
      : '',
    '',
    'Vahvistatko varauksen? Vastaa *KYLLÄ* vahvistaaksesi tai *EI* peruuttaaksesi.',
  ].filter(Boolean).join('\n');

  await sendMessage(senderId, summary);
}

async function handleConfirmation(senderId, conv, input) {
  const answer = input.trim().toLowerCase();

  if (['kyllä', 'kylla', 'yes', 'joo', 'ok', 'vahvistan'].includes(answer)) {
    await confirmBooking(senderId, conv);
  } else if (['ei', 'no', 'peruuta', 'peru'].includes(answer)) {
    setState(senderId, STATES.CANCELLED);
    await sendMessage(senderId, `Selvä, varaus peruutettu. Jos haluat varata uuden ajan, soita meille: ${config.business.phone} 📞`);
  } else {
    await sendMessage(senderId, 'Vastaa *KYLLÄ* vahvistaaksesi tai *EI* peruuttaaksesi varauksen.');
  }
}

async function confirmBooking(senderId, conv) {
  const { answers, leadData } = conv;

  try {
    const event = await bookAppointment({
      name: leadData.name || 'Asiakas',
      phone: leadData.phone_number || leadData.phone || '',
      email: leadData.email || '',
      service: answers.service,
      date: answers.date,
      time: answers.time,
    });

    setState(senderId, STATES.BOOKED);
    updateConversation(senderId, { calendarEventId: event.id, calendarLink: event.htmlLink });

    const serviceInfo = SERVICES[answers.service] || { name: answers.service };
    await sendMessage(
      senderId,
      `✅ Varaus vahvistettu! Nähdään ${config.business.name}:ssa. Saat myös vahvistusviestin sähköpostiin. 🌸\n\nOsoite: ${config.business.address}\nPuhelin: ${config.business.phone}`
    );

    const bookingDetails = {
      name: leadData.name || 'Asiakas',
      phone: leadData.phone_number || leadData.phone || '',
      email: leadData.email || '',
      service: answers.service,
      date: answers.date,
      time: answers.time,
      calendarLink: event.htmlLink,
    };

    await Promise.allSettled([
      sendCustomerConfirmation(bookingDetails),
      sendBusinessNotification(bookingDetails),
      sendBookingConfirmation(bookingDetails),
    ]);

  } catch (err) {
    console.error('Booking failed:', err.message);
    await sendMessage(
      senderId,
      `Pahoittelen, varauksen vahvistamisessa oli tekninen ongelma. Soita suoraan: ${config.business.phone} 📞`
    );
  }
}

function extractServiceKey(input) {
  if (!input) return null;
  const str = input.toLowerCase();
  if (str.includes('SERVICE_')) return str.split('SERVICE_')[1];
  if (str.includes('rakennekynnet') || str.includes('rakennekyns') || str.includes('akryyli')) return 'rakennekynnet';
  if (str.includes('geeli') || str.includes('lakkaus') || str.includes('manikyyri')) return 'geelilakkaus';
  if (str.includes('ripsi') || str.includes('lashes')) return 'ripsienpidennykset';
  if (str.includes('jalka') || str.includes('pedicure')) return 'jalkahoito';
  if (str.includes('lisä') || str.includes('extra')) return 'lisapalvelu';
  return null;
}

function extractDate(input) {
  if (!input) return null;
  const match = input.match(/DATE_(\d{4}-\d{2}-\d{2})/);
  if (match) return match[1];
  // Accept "2024-06-15" format in free text
  const iso = input.match(/\d{4}-\d{2}-\d{2}/);
  if (iso) return iso[0];
  return null;
}

function extractTime(input) {
  if (!input) return null;
  const match = input.match(/TIME_(\d{2}:\d{2})/);
  if (match) return match[1];
  const time = input.match(/\d{1,2}:\d{2}/);
  if (time) return time[0].padStart(5, '0');
  return null;
}

function getUpcomingDayOptions() {
  const tz = config.business.timezone;
  const options = [];
  const dayNames = ['sunnuntai', 'maanantai', 'tiistai', 'keskiviikko', 'torstai', 'perjantai', 'lauantai'];
  const openDays = [1, 2, 3, 4, 5, 6]; // Mon–Sat

  const now = new Date();
  let daysAdded = 0;
  let offset = 1;

  while (daysAdded < 4 && offset < 14) {
    const candidate = new Date(now);
    candidate.setDate(now.getDate() + offset);

    const dayOfWeek = candidate.getDay();
    if (openDays.includes(dayOfWeek)) {
      const dateStr = candidate.toISOString().split('T')[0];
      const label = `${dayNames[dayOfWeek]} ${candidate.getDate()}.${candidate.getMonth() + 1}.`;
      options.push({ title: label, payload: `DATE_${dateStr}` });
      daysAdded++;
    }
    offset++;
  }

  return options;
}
