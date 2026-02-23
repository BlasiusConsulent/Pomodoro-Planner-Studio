# 🧰 React Apps Suite — Open Source

> **3 applicazioni React standalone, senza login, senza database, privacy-first.**
> Dati salvati esclusivamente in `localStorage` del browser dell'utente.

---

## 📋 Indice Progetti

| # | App | Cartella | Descrizione |
|---|-----|----------|-------------|
| 1 | Task Manager | `task-manager/` | Gestione task con priorità intelligente |
| 2 | Pomodoro Planner | `pomodoro-planner/` | Studio con timer Pomodoro e tracking materie |
| 3 | Comparatore Prezzi | `comparatore-prezzi/` | Confronto prezzi supermercati con ranking |

---

## ⚡ Come installare ed avviare

### Prerequisiti
- **Node.js** ≥ 18.x ([scarica qui](https://nodejs.org))
- **npm** ≥ 9.x (incluso con Node.js)

### Avvio di ogni progetto

```bash
# 1. Entra nella cartella del progetto
cd task-manager        # oppure: pomodoro-planner / comparatore-prezzi

# 2. Installa le dipendenze
npm install

# 3. Avvia il server di sviluppo
npm run dev

# → Apri il browser su: http://localhost:5173
```

### Build di produzione

```bash
npm run build
# I file ottimizzati saranno in /dist
# Puoi servirli con: npm run preview
```

---

## 📁 Struttura di ogni progetto

```
nome-progetto/
├── index.html          ← Entry HTML con CSP
├── vite.config.js      ← Configurazione Vite + React
├── package.json        ← Dipendenze e script
└── src/
    ├── main.jsx        ← Entry point React
    └── NomeApp.jsx     ← Componente principale + tutta la logica
```

---

## 🔒 Privacy & Sicurezza

- **Nessun dato trasmesso** a server remoti di alcun tipo
- **Nessun login** o registrazione richiesti
- **Nessun cookie** di tracciamento o analytics
- Dati salvati solo in `localStorage` del dispositivo dell'utente
- **Content Security Policy (CSP)** configurata nell'`index.html`
- **GDPR-compliant by design**: l'utente controlla completamente i propri dati
- I dati possono essere eliminati in qualsiasi momento svuotando il `localStorage` del browser

---

## 📱 Compatibilità

- ✅ Chrome / Chromium 90+
- ✅ Firefox 90+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile (responsive)

---

## 🛠️ Stack Tecnologico

- **React 18** — UI framework
- **Vite 5** — Build tool e dev server
- **localStorage** — Persistenza dati locale
- **Web Audio API** — Suono timer (solo Pomodoro)
- **CSS-in-JS** — Styling inline per zero dipendenze extra
- **Google Fonts** — Font esterni (richiede connessione internet)

---

## 📦 Descrizione App

### 1. 📌 Task Manager con Priorità Intelligente

**Algoritmo di priorità:** ogni task riceve uno score dinamico basato su:
- Livello di urgenza selezionato (Alta/Media/Bassa)
- Vicinanza alla data di scadenza (scaduto +200, oggi +150, entro 3gg +80, ecc.)
- Ordinamento automatico per massimizzare la produttività

**Funzionalità:**
- ✅ Aggiunta task con titolo, urgenza, categoria, scadenza e note
- ✅ Ordinamento per priorità / scadenza / creazione
- ✅ Filtro per stato (tutte / attive / completate)
- ✅ Badge visivi urgenza + evidenziazione task scadute
- ✅ Eliminazione rapida completate
- ✅ Persistenza automatica in localStorage

---

### 2. 🍅 Studio Planner con Timer Pomodoro

Implementazione ispirata alla **Tecnica Pomodoro** di Francesco Cirillo.

**Modalità timer:**
- Focus: 25 minuti
- Pausa breve: 5 minuti
- Pausa lunga: 15 minuti (ogni 4 pomodori)

**Funzionalità:**
- ✅ Ring timer animato con progresso SVG
- ✅ Auto-switch modalità al completamento
- ✅ Suono di notifica via Web Audio API (nessun file audio esterno)
- ✅ Gestione materie personalizzate
- ✅ Log sessioni odierne con totale minuti di focus per materia
- ✅ Contatore pomodori con indicatori visivi 🍅

> **Nota legale:** "Pomodoro" è un marchio registrato di Francesco Cirillo.
> Questa app è un'implementazione ispirata alla tecnica, non è affiliata ufficialmente.

---

### 3. 🛒 Comparatore Prezzi Supermercati

**Funzionalità:**
- ✅ Aggiunta prodotti con categoria
- ✅ Inserimento prezzi per ogni supermercato (nome, prezzo, quantità, unità)
- ✅ Calcolo automatico **prezzo per unità** (€/kg, €/l) per confronto reale
- ✅ Evidenziazione best price 🏆 e worst price 💸
- ✅ Calcolo percentuale di risparmio automatico
- ✅ **Classifica negozi**: quale supermercato ha più spesso il prezzo più basso
- ✅ Filtro per categoria + ricerca per nome
- ✅ Gestione negozi personalizzati

> **Disclaimer:** I prezzi sono inseriti manualmente dall'utente. L'app non è affiliata
> con nessuna catena di distribuzione. I nomi dei supermercati sono marchi registrati
> dei rispettivi proprietari.

---

## 📄 Licenza

```
MIT License

Copyright (c) 2025

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## ⚠️ Esclusione di Responsabilità Completa

IL SOFTWARE VIENE FORNITO "COSÌ COM'È" ("AS IS"), SENZA GARANZIE DI ALCUN TIPO,
ESPLICITE O IMPLICITE, INCLUSE MA NON LIMITATE A GARANZIE DI COMMERCIABILITÀ,
IDONEITÀ A UNO SCOPO PARTICOLARE E NON VIOLAZIONE DI DIRITTI.

IN NESSUN CASO GLI AUTORI O I TITOLARI DEL COPYRIGHT SARANNO RITENUTI RESPONSABILI
PER QUALSIASI RECLAMO, DANNO O ALTRA RESPONSABILITÀ, SIA IN UN'AZIONE CONTRATTUALE,
CIVILE O DI ALTRO TIPO, DERIVANTE DA, FUORI DI O IN CONNESSIONE CON IL SOFTWARE O
L'USO O ALTRI RAPPORTI NEL SOFTWARE.

L'UTILIZZO DI QUESTO SOFTWARE È A PROPRIO RISCHIO E PERICOLO ESCLUSIVO DELL'UTENTE.

---

## 🤝 Contributing

Le PR sono benvenute! Per modifiche importanti, apri prima una issue.
Segui le stesse convenzioni di codice presenti nei file sorgente.

---

*Progetto open source — Nessuna affiliazione commerciale — Privacy first*
