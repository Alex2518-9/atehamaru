# Little Things

A mobile-first, English/Japanese conversation game for two people. Players take turns answering personal statements and guessing how well they know each other.

## How to play

1. The reader sees a statement in English. Select the card to flip it to Japanese, or use the language button.
2. The reader chooses **Yes** or **No**. Their answer stays hidden until the guesser answers.
3. The guesser chooses the answer they think the reader gave. The guesser earns one point for a match.
4. Roles switch for the next round. Cards are shuffled for a new game and do not repeat within a game. When possible, the next card comes from a different category.
5. The player with the most points after all 500 cards wins. A tied score is a tie.

Player names can be edited on the scoreboard. Both players use the same device; the game has no account or online multiplayer, and session state resets when the page is reloaded.

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Available scripts:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build (run `npm run build` first) |

## Statements

The deck is in [`src/data/questions.json`](./src/data/questions.json). It currently contains 500 bilingual statements across 15 categories, including everyday life, personality, connection, life choices, adventure, and identity.

Each category has an ID, English and Japanese labels, and a list of English/Japanese statement pairs:

```json
{
  "categories": [
    {
      "id": "everyday",
      "label": { "en": "Everyday life", "ja": "日々の暮らし" },
      "cards": [
        ["I enjoy grocery shopping.", "食料品の買い物が好きだ。"]
      ]
    }
  ]
}
```

Keep each card as a two-item array in English-then-Japanese order. The deck size shown in the game is derived from this file.

## Project structure

```text
src/
├── app/                 # Next.js route, document layout, and global styles
├── data/
│   └── questions.json   # Bilingual statement deck
└── features/game/
    ├── components/      # Small, presentational game UI components
    ├── game-data.ts     # Deck helpers and card selection
    ├── game-page.tsx    # Game screen composition
    ├── types.ts         # Game state types
    └── use-game.ts      # Turns, scoring, and session state
```

## Accessibility

The game supports keyboard-operable controls, visible focus indicators, screen-reader announcements for turn and round changes, semantic progress information, and language tags for Japanese card content.

## Built with

Next.js, React, TypeScript, and Tailwind CSS.
