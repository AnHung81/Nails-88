/**
 * In-memory conversation store with JSON persistence.
 * Tracks the multi-step qualifying flow state for each lead.
 *
 * State machine:
 *  NEW → ASKED_SERVICE → ASKED_ALLERGIES → ASKED_DAY → ASKED_TIME → CONFIRMING → BOOKED | CANCELLED
 */

import { readFileSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dir = dirname(fileURLToPath(import.meta.url));
const DB_PATH = join(__dir, '..', 'data', 'conversations.json');

function load() {
  try {
    if (existsSync(DB_PATH)) {
      return JSON.parse(readFileSync(DB_PATH, 'utf8'));
    }
  } catch {}
  return {};
}

function persist(data) {
  try {
    const dir = join(__dir, '..', 'data');
    if (!existsSync(dir)) {
      import('fs').then(fs => fs.mkdirSync(dir, { recursive: true }));
    }
    writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
  } catch {}
}

let store = load();

export const STATES = {
  NEW: 'NEW',
  ASKED_SERVICE: 'ASKED_SERVICE',
  ASKED_ALLERGIES: 'ASKED_ALLERGIES',
  ASKED_DAY: 'ASKED_DAY',
  ASKED_TIME: 'ASKED_TIME',
  CONFIRMING: 'CONFIRMING',
  BOOKED: 'BOOKED',
  CANCELLED: 'CANCELLED',
};

export function getConversation(senderId) {
  return store[senderId] || null;
}

export function createConversation(senderId, leadData) {
  store[senderId] = {
    senderId,
    state: STATES.NEW,
    leadData,
    answers: {},
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  persist(store);
  return store[senderId];
}

export function updateConversation(senderId, updates) {
  if (!store[senderId]) return null;
  store[senderId] = {
    ...store[senderId],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  persist(store);
  return store[senderId];
}

export function setAnswer(senderId, key, value) {
  if (!store[senderId]) return null;
  store[senderId].answers[key] = value;
  store[senderId].updatedAt = new Date().toISOString();
  persist(store);
  return store[senderId];
}

export function setState(senderId, state) {
  return updateConversation(senderId, { state });
}

export function getAllConversations() {
  return Object.values(store);
}
