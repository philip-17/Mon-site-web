# Alertes marché sur Telegram

Ce dossier contient le canal de notification utilisé par la tâche d'analyse
horaire : quand les conditions d'un signal sont réunies, une commande envoie le
message directement sur ton Telegram, avec la paire à traiter et, si tu le
veux, une capture d'écran du graphique.

Deux scripts, aucune dépendance à installer :

| Script | Rôle |
| --- | --- |
| `scripts/telegram-setup.mjs` | Configuration initiale : vérifie le token, trouve ton `chat_id` |
| `scripts/telegram-alert.mjs` | Envoi d'une alerte |

---

## 1. Créer le bot (une seule fois, ~2 minutes)

1. Dans Telegram, ouvre une conversation avec **@BotFather**.
2. Envoie `/newbot`, puis réponds aux deux questions :
   - un nom d'affichage libre (ex. « Mes alertes marché ») ;
   - un identifiant technique qui **doit finir par `bot`** (ex. `philip_marche_bot`).
3. BotFather répond avec un token du type `123456789:AAF3xQ...`.
4. Crée le fichier `.env.local` à la racine du projet (copie de `.env.example`) :

   ```bash
   cp .env.example .env.local
   ```

   puis colle le token :

   ```
   TELEGRAM_BOT_TOKEN=123456789:AAF3xQ...
   ```

5. **Étape indispensable :** ouvre la conversation avec *ton* bot et envoie-lui
   `/start`. Un bot Telegram n'a pas le droit d'écrire le premier — sans ce
   message, tous les envois échoueront avec « chat not found ».

6. Lance l'assistant, qui retrouve et enregistre ton `chat_id` tout seul :

   ```bash
   npm run telegram:setup
   ```

   ```
   ✅ Token valide — bot « Mes alertes marché » (@philip_marche_bot)

   Conversations détectées :
     • 123456789  —  Philip (privé)

   ✅ TELEGRAM_CHAT_ID=123456789 ajouté dans .env.local
   ```

7. Vérifie que le message arrive bien :

   ```bash
   npm run telegram:test
   ```

`.env.local` n'est pas versionné : ton token ne partira jamais sur GitHub.

---

## 2. Envoyer une alerte

La commande complète, telle que la tâche horaire doit l'appeler :

```bash
node scripts/telegram-alert.mjs \
  --pair EUR/USD \
  --side achat \
  --entry 1.0850 \
  --sl 1.0800 \
  --tp 1.0950 \
  --tf H1 \
  --confiance 4 \
  --raison "RSI H1 sous 30 (survente)" \
  --raison "Rebond sur le support 1.0800 testé 3 fois" \
  --capture ./captures/eurusd.png
```

Résultat sur le téléphone :

> 🟢 **ACHETER EUR/USD**
>
> 💱 **Paire :** EUR/USD
> 📈 **Sens :** Achat (long)
> 💵 **Entrée :** 1.0850
> 🛑 **Stop loss :** 1.0800 *(−50.0 pips)*
> 🎯 **Take profit :** 1.0950 *(+100.0 pips)*
> ⚖️ **Ratio R:R :** 1 : 2.00
> 🕐 **Unité de temps :** H1
> 📊 **Confiance :** ★★★★☆ (4/5)
>
> **Conditions réunies**
> • RSI H1 sous 30 (survente)
> • Rebond sur le support 1.0800 testé 3 fois

Seul `--pair` est réellement obligatoire : tous les autres champs sont
optionnels et les lignes correspondantes disparaissent si tu ne les fournis
pas. Les écarts en pips et le ratio R:R sont calculés automatiquement à partir
des prix.

### Toutes les options

| Option | Description |
| --- | --- |
| `--pair EUR/USD` | Paire de devises (obligatoire, sauf `--text` / `--test`) |
| `--side achat\|vente` | Sens de l'opération (`buy`, `sell`, `long`, `short` acceptés) |
| `--entry 1.0850` | Prix d'entrée |
| `--sl 1.0800` | Stop loss |
| `--tp 1.0950` | Take profit — répétable pour TP1, TP2… |
| `--tf H1` | Unité de temps |
| `--confiance 4` | Niveau 1 à 5, affiché en étoiles |
| `--raison "…"` | Condition remplie — répétable, une puce par occurrence |
| `--note "…"` | Remarque libre en bas du message |
| `--capture chart.png` | Capture d'écran jointe — chemin local ou URL |
| `--text "…"` | Message libre, sans le gabarit de signal |
| `--titre "…"` | Remplace le titre par défaut |
| `--dedup <clé>` | N'envoie pas deux fois la même alerte (voir plus bas) |
| `--dedup-ttl 240` | Durée de la fenêtre de déduplication, en minutes |
| `--silencieux` | Notification sans son |
| `--dry-run` | Affiche le message sans rien envoyer — pratique pour tester |
| `--test` | Envoie un message de test |

Les prix acceptent la virgule décimale (`1,0850`) comme le point. Les options
existent aussi en anglais (`--reason`, `--screenshot`, `--confidence`,
`--timeframe`, `--silent`…).

### Éviter les alertes en double

L'analyse tourne toutes les heures, mais une condition de marché reste souvent
vraie plusieurs heures d'affilée — sans précaution, tu recevrais le même signal
cinq fois de suite. L'option `--dedup` règle ça : la même clé n'est envoyée
qu'une fois par fenêtre (4 heures par défaut).

```bash
node scripts/telegram-alert.mjs --pair EUR/USD --side achat --dedup eurusd-achat-h1
```

Le second appel dans la fenêtre n'envoie rien et sort en succès :

```
⏭️  Alerte « eurusd-achat-h1 » déjà envoyée il y a moins de 240 min — rien n'a été envoyé.
```

L'état est stocké dans `.telegram-alert-state.json` (non versionné).

### La capture d'écran

`--capture` accepte un chemin de fichier local ou une URL publique. La photo
part avec le message en légende ; si le message dépasse la limite de légende de
Telegram (1024 caractères), le détail suit dans un second message.

Le fichier doit rester sous 10 Mo — c'est la limite des photos chez Telegram.

---

## 3. Brancher la tâche horaire

Dans le prompt de ta tâche récurrente, indique à Claude d'appeler le script
quand — et seulement quand — les conditions sont réunies :

> Analyse les marchés selon mes critères. Si un signal valide se présente,
> envoie-le-moi en exécutant :
>
> ```
> node scripts/telegram-alert.mjs --pair <paire> --side <achat|vente> \
>   --entry <prix> --sl <prix> --tp <prix> --tf <unité> --confiance <1-5> \
>   --raison "<condition remplie>" --dedup <paire>-<sens>-<unité>
> ```
>
> Utilise `--dedup` pour ne pas me répéter le même signal, et n'envoie
> rien si aucune condition n'est remplie.

Ne mets pas de `--dry-run` dans ce prompt : le message ne partirait pas.

---

## En cas de problème

| Message | Cause et solution |
| --- | --- |
| `TELEGRAM_BOT_TOKEN n'est pas défini` | `.env.local` absent ou vide → reprends l'étape 1 |
| `Telegram a refusé l'envoi (401)` | Token incorrect → recopie la ligne entière de @BotFather |
| `chat not found` | Tu n'as pas envoyé `/start` à ton bot, ou le `chat_id` est faux → relance `npm run telegram:setup` |
| `Personne n'a encore écrit à @ton_bot` | Envoie `/start` à ton bot, puis relance l'assistant |
| `Réponse inattendue de api.telegram.org` | Un proxy ou un pare-feu bloque `api.telegram.org` sur cette machine |
| `Un webhook est actif sur ce bot` | Supprime-le : `curl "https://api.telegram.org/bot<TON_TOKEN>/deleteWebhook"` |

Le script sort en code `1` en cas d'échec, `0` si l'envoi a réussi ou a été
volontairement sauté par `--dedup`.
