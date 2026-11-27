# Tris (Tic-Tac-Toe)

Tris per due giocatori in locale, fatto con Vue 3, Pinia e Tailwind CSS.

## Funzionalità

- Turni alternati X / O, con anteprima della mossa al passaggio del mouse
- Rilevamento di vittoria e pareggio, con linea vincente animata
- Punteggio (X, O, pareggi) con pulsante per azzerarlo
- Pulsante "Gioca ancora" a fine partita

## Stack

Vue 3 (`<script setup>` + TypeScript) · Pinia · Tailwind CSS v4 · Lucide icons · Vite

## Avvio

```bash
npm install
npm run dev      # server di sviluppo
npm run build    # type-check + build di produzione
npm run preview  # anteprima della build
```

## Struttura

```
src/
├── App.vue                  # layout
├── stores/game.ts           # stato e logica di gioco (Pinia)
└── components/
    ├── Grid.vue             # griglia 3×3 e linea vincente
    ├── StatusMessage.vue    # turno / vincitore / pareggio
    ├── Scoreboard.vue       # punteggio e azzeramento
    └── ResetButton.vue      # nuova partita
```
