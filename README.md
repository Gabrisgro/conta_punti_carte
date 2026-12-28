# Conta Punti

Segnapunti per giochi di carte: scopa, briscola, briscola a 5, burraco, scala 40 e partite personalizzate.
I dati restano sul telefono.

## Avvio

```bash
npm install
npm start          # inquadra il QR con Expo Go
npm run web        # nel browser
```

Controlli: `npm test`, `npm run lint`, `npm run typecheck`.

## Struttura

- `src/engine/` – regole e calcoli, senza grafica
- `src/components/round/` – schermate di inserimento della mano
- `src/components/match/`, `setup/`, `ui/` – tabellone, nuova partita, componenti di base
- `src/context/`, `src/storage/` – partite in memoria e salvataggio
- `src/app/` – pagine (Expo Router)

## Aggiungere un gioco

1. Aggiungi l'id a `GameId` in `src/engine/types.ts`.
2. Descrivi limiti, squadre e varianti in `src/engine/games.ts`.
3. Scegli icona e colori in `src/constants/gameTheme.ts`.
4. Se i punti sono una somma di voci, come a scopa, elencale in `src/engine/fields.ts`: la schermata si crea da sola.
   Per contare solo il totale usa `guidedEntry: 'manual'`.
