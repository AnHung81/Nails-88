import 'dotenv/config';
import express from 'express';
import { createHmac, timingSafeEqual } from 'crypto';
import { config } from './src/config.js';
import { fetchLeadData, parseLeadFields } from './src/facebookService.js';
import { startLeadFlow, handleReply } from './src/leadFlow.js';

const app = express();

// Raw body capture for signature verification
app.use(express.json({
  verify: (req, _res, buf) => { req.rawBody = buf; },
}));

// ─── FACEBOOK WEBHOOK VERIFICATION ──────────────────────────────────────────
app.get('/webhook', (req, res) => {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === config.facebook.verifyToken) {
    console.log('[Webhook] Verification success');
    return res.status(200).send(challenge);
  }
  res.sendStatus(403);
});

// ─── FACEBOOK WEBHOOK EVENTS ─────────────────────────────────────────────────
app.post('/webhook', async (req, res) => {
  // Verify signature
  if (config.facebook.appSecret) {
    const sig = req.headers['x-hub-signature-256'];
    if (!verifySignature(req.rawBody, sig)) {
      console.warn('[Webhook] Invalid signature');
      return res.sendStatus(401);
    }
  }

  const body = req.body;
  res.sendStatus(200); // Respond immediately to Facebook

  if (body.object === 'page') {
    for (const entry of body.entry || []) {

      // ── Lead Ads: new lead submitted ──────────────────────────────────────
      for (const change of entry.changes || []) {
        if (change.field === 'leadgen') {
          handleLeadgenEvent(change.value).catch(err =>
            console.error('[LeadGen] Error:', err.message)
          );
        }
      }

      // ── Messenger: user replied ───────────────────────────────────────────
      for (const event of entry.messaging || []) {
        if (event.message || event.postback) {
          handleMessagingEvent(event).catch(err =>
            console.error('[Messenger] Error:', err.message)
          );
        }
      }
    }
  }
});

// ─── HEALTH CHECK ─────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', business: config.business.name, ts: new Date().toISOString() });
});

// ─── INTERNAL HELPERS ─────────────────────────────────────────────────────────
async function handleLeadgenEvent(value) {
  console.log(`[LeadGen] New lead: ${value.leadgen_id} from page ${value.page_id}`);

  let leadFields = {};
  try {
    const rawLead = await fetchLeadData(value.leadgen_id);
    leadFields = parseLeadFields(rawLead.field_data);
  } catch (err) {
    console.warn('[LeadGen] Could not fetch lead data:', err.message);
  }

  const leadData = {
    leadgenId: value.leadgen_id,
    pageId: value.page_id,
    adId: value.ad_id,
    formId: value.form_id,
    name: leadFields.full_name || leadFields.name || '',
    email: leadFields.email || '',
    phone: leadFields.phone_number || leadFields.phone || '',
    ...leadFields,
  };

  // senderId for Messenger: use PSID if provided, otherwise use lead ID as fallback key
  const senderId = value.psid || value.leadgen_id;
  await startLeadFlow(senderId, leadData);
}

async function handleMessagingEvent(event) {
  const senderId = event.sender?.id;
  if (!senderId) return;

  // Ignore own messages echoed back
  if (event.message?.is_echo) return;

  const text = event.message?.text || '';
  const payload = event.postback?.payload || event.message?.quick_reply?.payload || null;

  console.log(`[Messenger] From ${senderId}: text="${text}" payload="${payload}"`);
  await handleReply(senderId, text, payload);
}

function verifySignature(rawBody, signature) {
  if (!signature || !config.facebook.appSecret) return true; // skip if not configured
  try {
    const expected = 'sha256=' + createHmac('sha256', config.facebook.appSecret).update(rawBody).digest('hex');
    const sigBuf = Buffer.from(signature.padEnd(expected.length));
    const expBuf = Buffer.from(expected);
    return sigBuf.length === expBuf.length && timingSafeEqual(sigBuf, expBuf);
  } catch {
    return false;
  }
}

// ─── START ────────────────────────────────────────────────────────────────────
app.listen(config.port, () => {
  console.log(`\n🌸 ${config.business.name} Lead Automation running on port ${config.port}`);
  console.log(`   Webhook URL: https://your-domain.com/webhook`);
  console.log(`   Health:      https://your-domain.com/health\n`);
});
