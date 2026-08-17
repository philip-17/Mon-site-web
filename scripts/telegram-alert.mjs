#!/usr/bin/env node
// Envoie une alerte marché sur Telegram.
// Zéro dépendance : utilise fetch / FormData / Blob natifs de Node 18+.
//
//   node scripts/telegram-alert.mjs --pair EUR/USD --side achat --entry 1.0850 \
//     --sl 1.0800 --tp 1.0950 --tf H1 --confiance 4 \
//     --raison "RSI < 30" --raison "Rebond sur support" --capture ./chart.png
//
// Voir `--help` et docs/alertes-telegram.md.

import { parseArgs } from 'node:util';
import { readFile, writeFile } from 'node:fs/promises';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(fileURLToPath(new URL('..', import.meta.url)));
const STATE_FILE = path.join(ROOT, '.telegram-alert-state.json');
const API = 'https://api.telegram.org';

/* ------------------------------------------------------------------ env --- */

/** Charge .env.local puis .env sans jamais écraser une variable déjà définie. */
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

/* ----------------------------------------------------------------- args --- */

const OPTIONS = {
  pair: { type: 'string' },
  side: { type: 'string' },
  entry: { type: 'string' },
  sl: { type: 'string' },
  tp: { type: 'string', multiple: true },
  tf: { type: 'string' },
  confiance: { type: 'string' },
  raison: { type: 'string', multiple: true },
  capture: { type: 'string' },
  note: { type: 'string' },
  titre: { type: 'string' },
  text: { type: 'string' },
  chat: { type: 'string' },
  dedup: { type: 'string' },
  'dedup-ttl': { type: 'string' },
  silencieux: { type: 'boolean' },
  'dry-run': { type: 'boolean' },
  test: { type: 'boolean' },
  help: { type: 'boolean', short: 'h' },
};

// Alias anglais -> français, pour que l'appelant puisse écrire dans les deux langues.
const ALIASES = {
  '--pair': '--pair',
  '--paire': '--pair',
  '--sens': '--side',
  '--entree': '--entry',
  '--entrée': '--entry',
  '--stop': '--sl',
  '--timeframe': '--tf',
  '--ut': '--tf',
  '--confidence': '--confiance',
  '--reason': '--raison',
  '--screenshot': '--capture',
  '--title': '--titre',
  '--texte': '--text',
  '--silent': '--silencieux',
};

function normalizeArgv(argv) {
  return argv.map((arg) => {
    const eq = arg.indexOf('=');
    const flag = eq === -1 ? arg : arg.slice(0, eq);
    const alias = ALIASES[flag];
    if (!alias) return arg;
    return eq === -1 ? alias : alias + arg.slice(eq);
  });
}

const HELP = `
Envoie une alerte marché sur Telegram.

  node scripts/telegram-alert.mjs [options]

Signal de trading
  --pair <EUR/USD>       Paire de devises (obligatoire, sauf --text / --test)
  --side <achat|vente>   Sens de l'opération
  --entry <prix>         Prix d'entrée
  --sl <prix>            Stop loss
  --tp <prix>            Take profit (répétable : --tp 1.09 --tp 1.10)
  --tf <H1>              Unité de temps
  --confiance <1-5>      Niveau de confiance (affiché en étoiles)
  --raison "<texte>"     Condition remplie (répétable)
  --note "<texte>"       Remarque libre ajoutée en bas

Divers
  --capture <fichier|url>  Capture d'écran jointe (optionnel)
  --text "<message>"       Message libre, sans le gabarit de signal
  --titre "<texte>"        Remplace le titre par défaut
  --chat <id>              Force le destinataire (défaut : TELEGRAM_CHAT_ID)
  --dedup <clé>            N'envoie pas deux fois la même alerte
  --dedup-ttl <minutes>    Fenêtre de déduplication (défaut : 240)
  --silencieux             Notification sans son
  --dry-run                Affiche le message sans rien envoyer
  --test                   Envoie un message de test
  -h, --help               Cette aide

Configuration : TELEGRAM_BOT_TOKEN et TELEGRAM_CHAT_ID (via .env.local).
Pour les obtenir : node scripts/telegram-setup.mjs
`.trim();

/* ------------------------------------------------------------- formatage --- */

const escapeHtml = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Accepte "1.0850" comme "1,0850". Renvoie null si ce n'est pas un nombre. */
function toNumber(value) {
  if (value === undefined || value === null || value === '') return null;
  const parsed = Number(String(value).trim().replace(',', '.').replace(/\s/g, ''));
  return Number.isFinite(parsed) ? parsed : null;
}

const NON_FOREX = /^(XAU|XAG|XPD|XPT|BTC|ETH|WTI|OIL|US30|NAS|SPX|GER)/;

/** Taille d'un pip, ou null si la paire n'est pas un couple de devises standard. */
function pipSize(pair) {
  const symbol = String(pair).toUpperCase().replace(/[^A-Z]/g, '');
  if (symbol.length !== 6 || NON_FOREX.test(symbol)) return null;
  return symbol.endsWith('JPY') ? 0.01 : 0.0001;
}

const signed = (value, digits) => `${value >= 0 ? '+' : '−'}${Math.abs(value).toFixed(digits)}`;

/** Écart entre deux prix, en pips pour le forex, en pourcentage sinon. */
function spread(from, to, pair) {
  if (from === null || to === null || from === 0) return null;
  const pip = pipSize(pair);
  if (pip) return `${signed((to - from) / pip, 1)} pips`;
  return `${signed(((to - from) / from) * 100, 2)} %`;
}

function normalizeSide(side) {
  const value = String(side ?? '').trim().toLowerCase();
  if (['achat', 'acheter', 'buy', 'long', 'haussier'].includes(value)) return 'achat';
  if (['vente', 'vendre', 'sell', 'short', 'baissier'].includes(value)) return 'vente';
  return null;
}

function confidenceLabel(value) {
  const level = toNumber(value);
  if (level === null) return String(value);
  const filled = Math.max(0, Math.min(5, Math.round(level)));
  return `${'★'.repeat(filled)}${'☆'.repeat(5 - filled)} (${filled}/5)`;
}

function timestamp() {
  // dateStyle/timeStyle ne peuvent pas cohabiter avec timeZoneName : on liste les composants.
  return new Intl.DateTimeFormat('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short',
    timeZone: process.env.ALERT_TZ || undefined,
  }).format(new Date());
}

/** Construit le message HTML du signal + la liste des incohérences détectées. */
function buildSignalMessage(values) {
  const pair = String(values.pair).toUpperCase();
  const side = normalizeSide(values.side);
  const entry = toNumber(values.entry);
  const stop = toNumber(values.sl);
  const targets = (values.tp ?? []).map(toNumber).filter((tp) => tp !== null);
  const warnings = [];

  if (values.side && !side) warnings.push(`Sens non reconnu : « ${values.side} »`);
  if (values.entry && entry === null) warnings.push(`Prix d'entrée illisible : « ${values.entry} »`);

  const sideLabel = side === 'achat' ? "d'achat" : 'de vente';
  if (side && entry !== null && stop !== null) {
    const stopOnWrongSide = side === 'achat' ? stop >= entry : stop <= entry;
    if (stopOnWrongSide) {
      warnings.push(`Stop du mauvais côté de l'entrée pour un signal ${sideLabel}`);
    }
  }
  if (side && entry !== null) {
    for (const tp of targets) {
      const targetOnWrongSide = side === 'achat' ? tp <= entry : tp >= entry;
      if (targetOnWrongSide) {
        warnings.push(`Take profit ${tp} du mauvais côté de l'entrée pour un signal ${sideLabel}`);
        break;
      }
    }
  }

  const icon = side === 'vente' ? '🔴' : side === 'achat' ? '🟢' : '⚪️';
  const action = side === 'vente' ? 'VENDRE' : side === 'achat' ? 'ACHETER' : 'SIGNAL';
  const heading = values.titre ?? `${action} ${pair}`;

  const lines = [`${icon} <b>${escapeHtml(heading)}</b>`, ''];
  const row = (emoji, label, value) => lines.push(`${emoji} <b>${label} :</b> ${value}`);

  row('💱', 'Paire', escapeHtml(pair));
  if (side) row(side === 'achat' ? '📈' : '📉', 'Sens', side === 'achat' ? 'Achat (long)' : 'Vente (short)');
  if (entry !== null) row('💵', 'Entrée', escapeHtml(values.entry));

  if (stop !== null) {
    const distance = entry !== null ? spread(entry, stop, pair) : null;
    row('🛑', 'Stop loss', escapeHtml(values.sl) + (distance ? ` <i>(${distance})</i>` : ''));
  }
  targets.forEach((tp, index) => {
    const label = targets.length > 1 ? `Take profit ${index + 1}` : 'Take profit';
    const distance = entry !== null ? spread(entry, tp, pair) : null;
    row('🎯', label, escapeHtml(values.tp[index]) + (distance ? ` <i>(${distance})</i>` : ''));
  });

  if (entry !== null && stop !== null && targets.length > 0) {
    const risk = Math.abs(entry - stop);
    const reward = Math.abs(targets[0] - entry);
    if (risk > 0) row('⚖️', 'Ratio R:R', `1 : ${(reward / risk).toFixed(2)}`);
  }

  if (values.tf) row('🕐', 'Unité de temps', escapeHtml(values.tf));
  if (values.confiance) row('📊', 'Confiance', escapeHtml(confidenceLabel(values.confiance)));

  const reasons = values.raison ?? [];
  if (reasons.length > 0) {
    lines.push('', '<b>Conditions réunies</b>');
    for (const reason of reasons) lines.push(`• ${escapeHtml(reason)}`);
  }

  if (values.note) lines.push('', escapeHtml(values.note));

  if (warnings.length > 0) {
    lines.push('', '⚠️ <b>À vérifier</b>');
    for (const warning of warnings) lines.push(`• ${escapeHtml(warning)}`);
  }

  lines.push('', `<i>${escapeHtml(timestamp())} · analyse automatique</i>`);
  return { text: lines.join('\n'), warnings };
}

/* ------------------------------------------------------------------ API --- */

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Appelle l'API Telegram, avec relance sur 429 et erreurs serveur/réseau. */
async function callTelegram(token, method, payload, { attempts = 3 } = {}) {
  const url = `${API}/bot${token}/${method}`;
  const isForm = payload instanceof FormData;

  for (let attempt = 1; ; attempt++) {
    let response;
    try {
      response = await fetch(url, {
        method: 'POST',
        ...(isForm ? { body: payload } : {
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(payload),
        }),
      });
    } catch (error) {
      if (attempt >= attempts) throw new Error(`Réseau injoignable : ${error.message}`);
      await sleep(1000 * 2 ** (attempt - 1));
      continue;
    }

    // Telegram répond toujours en JSON : autre chose signale un intermédiaire
    // (proxy d'entreprise, portail captif, pare-feu) qui a intercepté l'appel.
    const raw = await response.text().catch(() => '');
    let body = null;
    try {
      body = JSON.parse(raw);
    } catch {
      body = null;
    }

    if (body?.ok) return body.result;

    const retryAfter = body?.parameters?.retry_after;
    const retryable = response.status === 429 || response.status >= 500;
    if (retryable && attempt < attempts) {
      await sleep(retryAfter ? retryAfter * 1000 : 1000 * 2 ** (attempt - 1));
      continue;
    }
    if (!body) {
      throw new Error(
        `Réponse inattendue de api.telegram.org (HTTP ${response.status}) : ${raw.slice(0, 200) || '(vide)'}\n→ Un proxy ou un pare-feu bloque probablement api.telegram.org depuis cette machine.`,
      );
    }
    throw new Error(explainApiError(response.status, body.description ?? 'erreur inconnue'));
  }
}

function explainApiError(status, description) {
  const base = `Telegram a refusé l'envoi (${status}) : ${description}`;
  if (status === 401) {
    return `${base}\n→ TELEGRAM_BOT_TOKEN est invalide. Récupère-le auprès de @BotFather.`;
  }
  if (/chat not found/i.test(description)) {
    return `${base}\n→ TELEGRAM_CHAT_ID est faux, ou tu n'as jamais écrit à ton bot. Envoie-lui « /start » puis relance : node scripts/telegram-setup.mjs`;
  }
  if (/bot was blocked/i.test(description)) {
    return `${base}\n→ Tu as bloqué le bot dans Telegram. Débloque-le et réessaie.`;
  }
  return base;
}

const MAX_TEXT = 4096;
const MAX_CAPTION = 1024;

/** Envoie le message, avec la capture d'écran si elle est fournie. */
async function send(token, chatId, message, { photo, silent } = {}) {
  const common = { chat_id: chatId, parse_mode: 'HTML', disable_notification: Boolean(silent) };

  if (!photo) {
    const results = [];
    for (const chunk of splitText(message, MAX_TEXT)) {
      results.push(await callTelegram(token, 'sendMessage', { ...common, text: chunk }));
    }
    return results;
  }

  // Une légende est limitée à 1024 caractères : au-delà, la photo part avec un
  // titre court et le détail suit dans un message séparé.
  const captionFits = message.length <= MAX_CAPTION;
  const caption = captionFits ? message : message.split('\n')[0];

  const results = [await sendPhoto(token, { ...common, caption }, photo)];
  if (!captionFits) {
    for (const chunk of splitText(message, MAX_TEXT)) {
      results.push(await callTelegram(token, 'sendMessage', { ...common, text: chunk }));
    }
  }
  return results;
}

async function sendPhoto(token, fields, photo) {
  // Une URL est transmise telle quelle : Telegram va la chercher lui-même.
  if (/^https?:\/\//i.test(photo)) {
    return callTelegram(token, 'sendPhoto', { ...fields, photo });
  }

  const file = path.resolve(process.cwd(), photo);
  if (!existsSync(file)) throw new Error(`Capture d'écran introuvable : ${file}`);

  const size = statSync(file).size;
  if (size > 10 * 1024 * 1024) {
    throw new Error(
      `La capture fait ${(size / 1024 / 1024).toFixed(1)} Mo, or Telegram plafonne les photos à 10 Mo. Réduis l'image et réessaie.`,
    );
  }

  const form = new FormData();
  for (const [key, value] of Object.entries(fields)) form.set(key, String(value));
  form.set('photo', new Blob([await readFile(file)]), path.basename(file));
  return callTelegram(token, 'sendPhoto', form);
}

/** Découpe un message trop long sur des sauts de ligne quand c'est possible. */
function splitText(text, limit) {
  if (text.length <= limit) return [text];
  const chunks = [];
  let rest = text;
  while (rest.length > limit) {
    const window = rest.slice(0, limit);
    const cut = window.lastIndexOf('\n');
    let at = cut > limit * 0.5 ? cut : limit;
    if (at === limit) {
      // Coupure en plein milieu d'une ligne : reculer avant une balise ouverte,
      // sinon Telegram rejette le message ("can't parse entities").
      const lastOpen = window.lastIndexOf('<');
      if (lastOpen > 0 && lastOpen > window.lastIndexOf('>')) at = lastOpen;
    }
    chunks.push(rest.slice(0, at));
    rest = rest.slice(at).replace(/^\n/, '');
  }
  if (rest) chunks.push(rest);
  return chunks;
}

/* ------------------------------------------------------------ dédup état --- */

async function readState() {
  try {
    return JSON.parse(await readFile(STATE_FILE, 'utf8'));
  } catch {
    return {};
  }
}

/** true si cette clé a déjà été envoyée dans la fenêtre demandée. */
async function alreadySent(key, ttlMinutes) {
  const state = await readState();
  const sentAt = state[key];
  return typeof sentAt === 'number' && Date.now() - sentAt < ttlMinutes * 60_000;
}

async function rememberSent(key, ttlMinutes) {
  const state = await readState();
  // Purge des entrées expirées pour que le fichier ne grossisse pas indéfiniment.
  const cutoff = Date.now() - ttlMinutes * 60_000;
  for (const [existing, sentAt] of Object.entries(state)) {
    if (typeof sentAt !== 'number' || sentAt < cutoff) delete state[existing];
  }
  state[key] = Date.now();
  await writeFile(STATE_FILE, `${JSON.stringify(state, null, 2)}\n`);
}

/* ----------------------------------------------------------------- main --- */

async function main() {
  loadEnvFiles();

  let values;
  try {
    ({ values } = parseArgs({
      args: normalizeArgv(process.argv.slice(2)),
      options: OPTIONS,
      allowPositionals: false,
      strict: true,
    }));
  } catch (error) {
    console.error(`❌ ${error.message}\n\n${HELP}`);
    process.exit(2);
  }

  if (values.help) {
    console.log(HELP);
    return;
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = values.chat ?? process.env.TELEGRAM_CHAT_ID;

  if (!values['dry-run']) {
    if (!token) throw new Error("TELEGRAM_BOT_TOKEN n'est pas défini. Lance : node scripts/telegram-setup.mjs");
    if (!chatId) throw new Error("TELEGRAM_CHAT_ID n'est pas défini. Lance : node scripts/telegram-setup.mjs");
  }

  let message;
  let warnings = [];
  if (values.test) {
    message = [
      '✅ <b>Test réussi</b>',
      '',
      'Les alertes marché arriveront bien dans cette conversation.',
      '',
      `<i>${escapeHtml(timestamp())}</i>`,
    ].join('\n');
  } else if (values.text) {
    message = values.titre
      ? `<b>${escapeHtml(values.titre)}</b>\n\n${escapeHtml(values.text)}`
      : escapeHtml(values.text);
  } else if (values.pair) {
    ({ text: message, warnings } = buildSignalMessage(values));
  } else {
    console.error(`❌ Il faut au moins --pair, --text ou --test.\n\n${HELP}`);
    process.exit(2);
  }

  for (const warning of warnings) console.warn(`⚠️  ${warning}`);

  if (values['dry-run']) {
    console.log(message);
    if (values.capture) console.log(`\n[capture jointe : ${values.capture}]`);
    return;
  }

  const ttl = toNumber(values['dedup-ttl']) ?? 240;
  if (values.dedup && (await alreadySent(values.dedup, ttl))) {
    console.log(`⏭️  Alerte « ${values.dedup} » déjà envoyée il y a moins de ${ttl} min — rien n'a été envoyé.`);
    return;
  }

  const results = await send(token, chatId, message, {
    photo: values.capture,
    silent: values.silencieux,
  });

  if (values.dedup) await rememberSent(values.dedup, ttl);

  const ids = results.map((result) => result.message_id).join(', ');
  console.log(`✅ Alerte envoyée sur Telegram (message ${ids}).`);
}

main().catch((error) => {
  console.error(`❌ ${error.message}`);
  process.exit(1);
});
