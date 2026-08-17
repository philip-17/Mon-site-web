<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Alertes marché sur Telegram

Pour prévenir Philip d'un signal de trading, n'écris pas de code : appelle le
script existant.

```bash
node scripts/telegram-alert.mjs --pair EUR/USD --side achat --entry 1.0850 \
  --sl 1.0800 --tp 1.0950 --tf H1 --confiance 4 \
  --raison "<condition remplie>" --dedup eurusd-achat-h1
```

- Seul `--pair` est obligatoire ; les autres champs sont optionnels.
- Ajoute toujours `--dedup <paire>-<sens>-<unité>` : l'analyse tourne toutes les
  heures et une même condition reste vraie plusieurs heures d'affilée.
- `--capture <fichier|url>` joint une capture d'écran, `--dry-run` affiche le
  message sans l'envoyer.
- N'envoie rien si aucune condition n'est remplie.

Détails et dépannage : `docs/alertes-telegram.md`.
