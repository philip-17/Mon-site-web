#!/usr/bin/env node
// Assistant de configuration des alertes Telegram.
// Enregistre le token, retrouve ton chat_id, renseigne .env.local et envoie un
// message de test — tout en une commande.
//
//   node scripts/telegram-setup.mjs --token 123456789:AAF3xQ...
//   node scripts/telegram-setup.mjs                  (token déjà dans .env.local)

import { parseArgs } from 'node:util';
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const ENV_FILE = path.join(ROOT, '.env.local');
const API = 'https://api.telegram.org';

function loadEnvFiles() {
  for (const name of ['.env.local', '.env']) {
    const file = path.join(ROOT, name);
    if (!existsSync(file)) continue;
    for (const rawLine of readFileSync(file, 'utf8').split('\n')) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) continue;
      const match = /^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/.exec(line);
      if (!match) continue;
      const [, key, rawValue] = match;
      if (process.env[key] !== undefined) continue;
      let value = rawValue.trim();
      if (
        (value.startsWith('"') && value.endsWith('"') && value.length > 1) ||
        (value.startsWith("'") && value.endsWith("'") && value.length > 1)
      ) {
        value = value.slice(1, -1);
      }
      process.env[key] = value;
    }
  }
}

async function callTelegram(token, method, payload) {
  const response = await fetch(`${API}/bot${token}/${method}`, payload
    ? { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload) }
    : undefined);

  // Telegram répond toujours en JSON : autre chose signale un intermédiaire
  // (proxy d'entreprise, portail captif, pare-feu) qui a intercepté l'appel.
  const raw = await response.text().catch(() => '');
  let body = null;
  try {
    body = JSON.parse(raw);
  } catch {
    throw new Error(
      `Réponse inattendue de api.telegram.org (HTTP ${response.status}) : ${raw.slice(0, 200) || '(vide)'}\n   Un proxy ou un pare-feu bloque probablement api.telegram.org depuis cette machine.`,
    );
  }

  if (!body?.ok) {
    const error = new Error(body?.description ?? `HTTP ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return body.result;
}

const MODE_EMPLOI = `
Trois étapes, une seule fois :

  1. Dans Telegram, écris à @BotFather :  /newbot
     (un nom d'affichage libre, puis un identifiant finissant par "bot")
     Il te répond avec un token du type  123456789:AAF3xQ...

  2. Ouvre la conversation avec TON bot et envoie-lui  /start
     Indispensable : un bot n'a pas le droit d'écrire le premier.

  3. Reviens ici et lance, en collant ton token :

       node scripts/telegram-setup.mjs --token 123456789:AAF3xQ...

     Le script enregistre tout dans .env.local et t'envoie un message de test.
`.trim();

/** Ajoute ou met à jour une variable dans .env.local sans toucher au reste. */
async function upsertEnv(key, value) {
  let content = '';
  try {
    content = await readFile(ENV_FILE, 'utf8');
  } catch {
    content = '';
  }

  const pattern = new RegExp(`^(?:export\\s+)?${key}\\s*=.*$`, 'm');
  if (pattern.test(content)) {
    const current = pattern.exec(content)[0];
    if (current.includes(value)) return 'inchangé';
    content = content.replace(pattern, `${key}=${value}`);
    await writeFile(ENV_FILE, content);
    return 'mis à jour';
  }

  const separator = content === '' || content.endsWith('\n') ? '' : '\n';
  await writeFile(ENV_FILE, `${content}${separator}${key}=${value}\n`);
  return 'ajouté';
}

async function main() {
  loadEnvFiles();

  let values;
  try {
    ({ values } = parseArgs({
      options: {
        token: { type: 'string' },
        chat: { type: 'string' },
        'sans-test': { type: 'boolean' },
        help: { type: 'boolean', short: 'h' },
      },
      allowPositionals: false,
      strict: true,
    }));
  } catch (error) {
    console.error(`❌ ${error.message}\n\n${MODE_EMPLOI}`);
    process.exit(2);
  }

  if (values.help) {
    console.log(MODE_EMPLOI);
    return;
  }

  const token = values.token ?? process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    console.log("⚠️  Aucun token : ni --token, ni TELEGRAM_BOT_TOKEN dans .env.local\n");
    console.log(MODE_EMPLOI);
    process.exit(1);
  }

  // 1. Le token est-il valide ? On le vérifie avant de l'écrire sur le disque.
  let bot;
  try {
    bot = await callTelegram(token, 'getMe');
  } catch (error) {
    if (error.status === 401) {
      console.error("❌ Ce token est refusé par Telegram. Vérifie que tu as bien copié la ligne entière donnée par @BotFather.\n");
      console.error(MODE_EMPLOI);
      process.exit(1);
    }
    throw error;
  }
  console.log(`✅ Token valide — bot « ${bot.first_name} » (@${bot.username})`);

  if (values.token) {
    const outcome = await upsertEnv('TELEGRAM_BOT_TOKEN', values.token);
    console.log(`✅ TELEGRAM_BOT_TOKEN ${outcome} dans .env.local`);
  }

  // 2. Qui a écrit au bot ?
  let updates;
  try {
    updates = await callTelegram(token, 'getUpdates');
  } catch (error) {
    if (error.status === 409) {
      console.error("❌ Un webhook est actif sur ce bot, impossible de lire les messages reçus.");
      console.error(`   Supprime-le puis relance :  curl "${API}/bot<TON_TOKEN>/deleteWebhook"`);
      process.exit(1);
    }
    throw error;
  }

  const chats = new Map();
  for (const update of updates) {
    const message = update.message ?? update.channel_post ?? update.edited_message;
    const chat = message?.chat;
    if (chat) chats.set(chat.id, chat);
  }

  if (chats.size > 0) {
    console.log('\nConversations détectées :');
    for (const chat of chats.values()) {
      const name = [chat.first_name, chat.last_name].filter(Boolean).join(' ') || chat.title || '(sans nom)';
      const kind = chat.type === 'private' ? 'privé' : chat.type;
      console.log(`  • ${chat.id}  —  ${name} (${kind})`);
    }
  }

  // 3. Déterminer le destinataire.
  // --chat et .env.local priment : getUpdates peut légitimement être vide, les
  // messages non lus expirant au bout de 24 h côté Telegram.
  let chatId = values.chat ?? process.env.TELEGRAM_CHAT_ID ?? null;
  if (!chatId && chats.size === 1) [chatId] = chats.keys();

  if (!chatId) {
    if (chats.size === 0) {
      console.log(`\n⚠️  Personne n'a encore écrit à @${bot.username}.`);
      console.log(`   Ouvre la conversation avec @${bot.username} dans Telegram, envoie « /start », puis relance ce script.`);
    } else {
      console.log('\n👉 Plusieurs conversations : relance en précisant laquelle,');
      console.log('   par exemple :  node scripts/telegram-setup.mjs --chat <identifiant ci-dessus>');
    }
    process.exit(1);
  }

  if (String(chatId) === String(process.env.TELEGRAM_CHAT_ID)) {
    console.log(`\nℹ️  TELEGRAM_CHAT_ID vaut déjà ${chatId} — inchangé.`);
  } else {
    const outcome = await upsertEnv('TELEGRAM_CHAT_ID', String(chatId));
    console.log(`\n✅ TELEGRAM_CHAT_ID=${chatId} ${outcome} dans .env.local`);
  }

  // 4. Envoyer le message de test.
  if (values['sans-test']) {
    console.log('\nTout est prêt. Teste l\'envoi avec :\n   node scripts/telegram-alert.mjs --test');
    return;
  }

  await callTelegram(token, 'sendMessage', {
    chat_id: chatId,
    parse_mode: 'HTML',
    text: [
      '✅ <b>Configuration terminée</b>',
      '',
      'Les alertes marché arriveront dans cette conversation.',
    ].join('\n'),
  });
  console.log('\n🎉 Message de test envoyé — regarde Telegram, tu dois l\'avoir reçu.');
}

main().catch((error) => {
  console.error(`❌ ${error.message}`);
  process.exit(1);
});
