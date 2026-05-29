import 'dotenv/config';

export const config = {
  port: parseInt(process.env.PORT || '3000', 10),

  facebook: {
    appSecret: process.env.FB_APP_SECRET,
    pageAccessToken: process.env.FB_PAGE_ACCESS_TOKEN,
    verifyToken: process.env.FB_VERIFY_TOKEN || 'nails88_webhook_verify_2024',
    pageId: process.env.FB_PAGE_ID,
    graphApiVersion: 'v19.0',
  },

  google: {
    clientId: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
    calendarId: process.env.GOOGLE_CALENDAR_ID || 'primary',
  },

  gmail: {
    user: process.env.GMAIL_USER,
    businessEmail: process.env.BUSINESS_EMAIL,
  },

  whatsapp: {
    accessToken: process.env.WHATSAPP_ACCESS_TOKEN,
    phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID,
    apiVersion: 'v19.0',
  },

  business: {
    name: process.env.BUSINESS_NAME || 'Nails 88',
    phone: process.env.BUSINESS_PHONE || '+358401818888',
    address: process.env.BUSINESS_ADDRESS || 'Laurinkatu 48, 08100 Lohja',
    timezone: process.env.BUSINESS_TIMEZONE || 'Europe/Helsinki',
    openHours: {
      monday: { open: 10, close: 18 },
      tuesday: { open: 10, close: 18 },
      wednesday: { open: 10, close: 18 },
      thursday: { open: 10, close: 18 },
      friday: { open: 10, close: 18 },
      saturday: { open: 10, close: 15 },
      sunday: null,
    },
    appointmentSlots: ['10:00', '11:30', '13:00', '14:30', '16:00'],
  },
};

export const SERVICES = {
  rakennekynnet: { name: 'Rakennekynnet', duration: 90, price: '€80–90' },
  geelilakkaus: { name: 'Geelilakkaus', duration: 60, price: '€45–60' },
  ripsienpidennykset: { name: 'Ripsienpidennykset', duration: 90, price: '€69–99' },
  jalkahoito: { name: 'Jalkahoito / Manikyyri', duration: 60, price: '€35–79' },
  lisapalvelu: { name: 'Lisäpalvelu', duration: 30, price: '€5–20' },
};
