#!/usr/bin/env node
// Assistant de configuration des alertes Telegram.
// Vérifie le token, retrouve ton chat_id et renseigne .env.local.
//
//   node scripts/telegram-setup.mjs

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

async function callTelegram(token, method) {
  const response = await fetch(`${API}/bot${token}/${method}`);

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
Comment créer le bot (2 minutes, une seule fois) :

  1. Dans Telegram, ouvre une conversation avec @BotFather
  2. Envoie  /newbot  puis suis les questions (nom, puis identifiant finissant par "bot")
  3. BotFather te répond avec un token qui ressemble à
       123456789:AAF3xQ...
  4. Colle-le dans .env.local à la racine du projet :
       TELEGRAM_BOT_TOKEN=123456789:AAF3xQ...
  5. Ouvre la conversation avec TON bot et envoie-lui  /start
  6. Relance :  node scripts/telegram-setup.mjs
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

  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) {
    console.log("⚠️  TELEGRAM_BOT_TOKEN n'est pas encore défini.\n");
    console.log(MODE_EMPLOI);
    process.exit(1);
  }

  // 1. Le token est-il valide ?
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

  if (chats.size === 0) {
    console.log(`\n⚠️  Personne n'a encore écrit à @${bot.username}.`);
    console.log(`   Ouvre la conversation avec @${bot.username} dans Telegram, envoie « /start », puis relance ce script.`);
    process.exit(1);
  }

  console.log('\nConversations détectées :');
  for (const chat of chats.values()) {
    const name = [chat.first_name, chat.last_name].filter(Boolean).join(' ') || chat.title || '(sans nom)';
    const kind = chat.type === 'private' ? 'privé' : chat.type;
    console.log(`  • ${chat.id}  —  ${name} (${kind})`);
  }

  // 3. Enregistrer le chat_id.
  const existing = process.env.TELEGRAM_CHAT_ID;
  if (existing) {
    console.log(`\nℹ️  TELEGRAM_CHAT_ID vaut déjà ${existing} — je n'y touche pas.`);
  } else if (chats.size === 1) {
    const [chatId] = chats.keys();
    const outcome = await upsertEnv('TELEGRAM_CHAT_ID', String(chatId));
    console.log(`\n✅ TELEGRAM_CHAT_ID=${chatId} ${outcome} dans .env.local`);
  } else {
    console.log('\n👉 Plusieurs conversations : choisis-en une et ajoute-la dans .env.local');
    console.log('   TELEGRAM_CHAT_ID=<identifiant ci-dessus>');
    process.exit(1);
  }

  console.log('\nTout est prêt. Teste l\'envoi avec :\n   node scripts/telegram-alert.mjs --test');
}

main().catch((error) => {
  console.error(`❌ ${error.message}`);
  process.exit(1);
});
