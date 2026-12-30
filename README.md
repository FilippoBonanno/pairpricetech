# PairPriceTech — Mini-sito GitHub Pages

Sito statico leggero (zero build, solo HTML/CSS/JS) per guide tech e supporto al canale Telegram **PairPriceTech**, predisposto per la revisione del Programma Affiliazione Amazon IT.

## Configurazione rapida (`assets/affiliate.js`)

Apri `assets/affiliate.js` e aggiorna:
- `telegramUrl`: URL definitivo del canale Telegram (es. `https://t.me/PairPriceTech`)
- `amazonTag`: il tuo ID affiliato dopo l'iscrizione (es. `pairpricetech-21`)

## Pubblicazione su GitHub Pages

1. Autenticati con GitHub CLI:
   ```powershell
   gh auth login
   ```
2. Crea il repo pubblico e fai push da questa cartella:
   ```powershell
   gh repo create pairpricetech --public --source=. --remote=origin --push
   ```
3. Su GitHub vai in **Settings → Pages → Build and deployment**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main` / `/ (root)` → **Save**
4. Dopo 1–2 minuti il sito è online su `https://<tuo-username>.github.io/pairpricetech/`.
