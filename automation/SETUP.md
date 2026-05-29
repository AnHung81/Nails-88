# Nails 88 — Facebook Leads Automation Setup

This backend service automatically handles Facebook leads: it asks qualifying questions via Messenger, books appointments to Google Calendar, and sends confirmations via Gmail and WhatsApp.

---

## How it works

```
Facebook Lead Ad submitted
        ↓
Webhook fires → bot sends 5 qualifying questions via Messenger
        ↓
Customer answers (service, allergies, day, time, confirms)
        ↓
Google Calendar event created
        ↓
Gmail confirmation → customer + business owner
WhatsApp confirmation → customer
```

---

## Step 1 — Install dependencies

```bash
cd automation
npm install
```

---

## Step 2 — Set up Facebook App

1. Go to [developers.facebook.com](https://developers.facebook.com) → Create App → Business type
2. Add **Messenger** product
3. Connect your **Nails 88 Facebook Page**
4. Under **Messenger → Settings**:
   - Generate a **Page Access Token** → paste into `.env` as `FB_PAGE_ACCESS_TOKEN`
5. Under **Settings → Basic**:
   - Copy **App Secret** → paste into `.env` as `FB_APP_SECRET`
6. Under **Webhooks**:
   - URL: `https://your-domain.com/webhook`
   - Verify token: same as `FB_VERIFY_TOKEN` in `.env`
   - Subscribe to: `messages`, `messaging_postbacks`, `leadgen`

---

## Step 3 — Set up Google Cloud (Calendar + Gmail)

1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a project → Enable **Google Calendar API** + **Gmail API**
3. Create **OAuth 2.0 Client ID** (Desktop app type)
4. Copy Client ID + Secret into `.env`
5. Run the auth helper **once** to get your refresh token:
   ```bash
   node src/auth.js
   ```
   Open the printed URL in your browser, sign in, and copy the `GOOGLE_REFRESH_TOKEN` into `.env`.

---

## Step 4 — Set up WhatsApp Business API

1. In your Meta Developer App → Add **WhatsApp** product
2. Go to **WhatsApp → API Setup**
3. Copy **Access Token** → `WHATSAPP_ACCESS_TOKEN`
4. Copy **Phone Number ID** → `WHATSAPP_PHONE_NUMBER_ID`

---

## Step 5 — Configure environment

```bash
cp .env.example .env
# Edit .env with all the values from steps above
```

---

## Step 6 — Deploy & run

**Local development:**
```bash
npm run dev
# Use ngrok to expose locally: ngrok http 3000
```

**Production (e.g. Railway, Fly.io, Render):**
```bash
npm start
```

Set all `.env` variables as environment variables in your hosting platform.

---

## Conversation flow (in Finnish)

| Step | Bot asks | Customer answers |
|------|----------|-----------------|
| 1 | Palvelun valinta (quick replies) | Rakennekynnet / Geelilakkaus / Ripsienpidennykset / Jalkahoito / Lisäpalvelu |
| 2 | Allergiat / erityistoiveet | Free text (tai "ei") |
| 3 | Päivä (quick replies: seuraavat 4 auki-päivää) | Mon / Tue / Wed / Thu / Fri / Sat |
| 4 | Kellonaika (quick replies: vapaat ajat kalenterista) | 10:00 / 11:30 / 13:00 / 14:30 / 16:00 |
| 5 | Vahvistus (yhteenveto) | KYLLÄ / EI |

---

## Files

```
automation/
├── server.js                 # Express server + Facebook webhook handler
├── .env.example              # All required environment variables
├── package.json
└── src/
    ├── config.js             # Centralised config (reads .env)
    ├── conversationStore.js  # Lead conversation state (JSON file)
    ├── facebookService.js    # Facebook Graph API (lead fetch, Messenger send)
    ├── leadFlow.js           # Main conversation logic / state machine
    ├── calendarService.js    # Google Calendar booking
    ├── gmailService.js       # Gmail customer + owner notifications
    ├── whatsappService.js    # WhatsApp Business confirmations
    └── auth.js               # One-time OAuth2 token helper
```
