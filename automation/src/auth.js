/**
 * One-time script to generate a Google OAuth2 refresh token.
 * Run once with: node src/auth.js
 * Copy the printed refresh_token into your .env file.
 */

import { google } from 'googleapis';
import { createServer } from 'http';
import { config } from './config.js';

const SCOPES = [
  'https://www.googleapis.com/auth/calendar',
  'https://www.googleapis.com/auth/gmail.send',
];

const oauth2Client = new google.auth.OAuth2(
  config.google.clientId,
  config.google.clientSecret,
  'http://localhost:4000/callback'
);

const authUrl = oauth2Client.generateAuthUrl({
  access_type: 'offline',
  scope: SCOPES,
  prompt: 'consent',
});

console.log('\nAvaa tämä URL selaimessa ja kirjaudu Google-tilillesi:\n');
console.log(authUrl);
console.log('\nOdotetaan vastausta portissa 4000...\n');

const server = createServer(async (req, res) => {
  if (!req.url.startsWith('/callback')) return;
  const code = new URL(req.url, 'http://localhost:4000').searchParams.get('code');
  if (!code) { res.end('Ei koodia.'); return; }

  const { tokens } = await oauth2Client.getToken(code);
  res.end('<h2>Valmis! Voit sulkea tämän välilehden.</h2>');

  console.log('\n✅ Lisää nämä arvot .env-tiedostoon:\n');
  console.log(`GOOGLE_REFRESH_TOKEN=${tokens.refresh_token}`);
  console.log('');
  server.close();
});

server.listen(4000);
