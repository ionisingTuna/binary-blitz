# Binary Blitz

A fast-paced web game to practice converting between binary and decimal numbers. Challenge yourself with 10 questions per round and track your improvement over time!

https://github.com/user-attachments/assets/3e165b5c-ec27-49fc-95b9-3975101af137

[Watch the 8 second promo](promo/promo.mp4)

## Screenshots

![Binary Blitz gameplay question](screenshots/gameplay.png)

![Binary Blitz round results and progress chart](screenshots/results.png)

## Features

- Convert binary to decimal and decimal to binary
- Progressive difficulty (starts easy, gets harder as you score points)
- Track your streak and total score
- 10 questions per round with time tracking
- Visual progress charts showing improvement across rounds
- Clean, responsive UI with instant feedback

## Getting Started

### Prerequisites

- Node.js 22.12 or newer on a supported LTS line
- npm

### Installation

```bash
# Install dependencies
npm ci
```

### Running the Game

```bash
# Start development server
npm run dev
```

The game will open at `http://localhost:5173`

### Building for Production

```bash
# Create optimized build
npm run build

# Preview production build
npm run preview
```

## Local checks

```bash
npm run lint
npm test
npm run build
```

## How to Play

1. Click "START GAME" to begin
2. You'll see either a binary or decimal number
3. Type the conversion and press Enter (or click SUBMIT)
4. Complete 10 questions to finish a round
5. Track your progress and try to improve your time!

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- Recharts (for progress visualization)
- Lucide React (for icons)

## License

See LICENSE file for details.

## Hosted error monitoring

Sentry is off by default. To test on a staging deployment, set `VITE_BINARY_BLITZ_SENTRY_ENABLED=true`, `VITE_BINARY_BLITZ_SENTRY_DSN` to the staging DSN, and `VITE_BINARY_BLITZ_SENTRY_ENVIRONMENT=staging` before the production-mode build. Do not enable production until the site's disclosure and any required consent are in place. Never put an auth token in a `VITE_` variable.

Only standard browser error types and sanitized stack locations in the app bundle are sent. Raw error text, page URLs, user data, logs, replay, and traces are excluded.
