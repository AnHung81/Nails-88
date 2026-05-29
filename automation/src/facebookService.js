import axios from 'axios';
import { createHmac, timingSafeEqual } from 'crypto';
import { config } from './config.js';

const BASE = `https://graph.facebook.com/${config.facebook.graphApiVersion}`;

/**
 * Send a plain text message to a Messenger user.
 */
export async function sendMessage(recipientId, text) {
  const url = `${BASE}/me/messages`;
  await axios.post(
    url,
    {
      recipient: { id: recipientId },
      message: { text },
      messaging_type: 'RESPONSE',
    },
    { params: { access_token: config.facebook.pageAccessToken } }
  );
}

/**
 * Send a quick-reply message so the user can tap structured options.
 * replies: [{ title: 'Option label', payload: 'OPTION_PAYLOAD' }]
 */
export async function sendQuickReplies(recipientId, text, replies) {
  const url = `${BASE}/me/messages`;
  await axios.post(
    url,
    {
      recipient: { id: recipientId },
      message: {
        text,
        quick_replies: replies.map(r => ({
          content_type: 'text',
          title: r.title,
          payload: r.payload,
        })),
      },
      messaging_type: 'RESPONSE',
    },
    { params: { access_token: config.facebook.pageAccessToken } }
  );
}

/**
 * Fetch full lead data from a Lead Ads leadgen_id.
 */
export async function fetchLeadData(leadgenId) {
  const url = `${BASE}/${leadgenId}`;
  const res = await axios.get(url, {
    params: {
      access_token: config.facebook.pageAccessToken,
      fields: 'field_data,created_time,ad_id,ad_name,form_id',
    },
  });
  return res.data;
}

/**
 * Parse flat field_data array into a plain object.
 */
export function parseLeadFields(fieldData) {
  const result = {};
  for (const field of fieldData || []) {
    result[field.name] = Array.isArray(field.values) ? field.values[0] : field.values;
  }
  return result;
}

/**
 * Verify the X-Hub-Signature-256 header from Facebook.
 */
export function verifySignature(rawBody, signature) {
  if (!signature || !config.facebook.appSecret) return false;
  const expected = 'sha256=' + createHmac('sha256', config.facebook.appSecret).update(rawBody).digest('hex');
  const sigBuf = Buffer.from(signature.padEnd(expected.length));
  const expBuf = Buffer.from(expected);
  return sigBuf.length === expBuf.length && timingSafeEqual(sigBuf, expBuf);
}
