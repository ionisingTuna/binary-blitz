# Binary Blitz

A fast-paced web game to practice converting between binary and decimal numbers. Challenge yourself with 10 questions per round and track your improvement over time!

## Screenshots

![Binary Blitz showing a binary-to-decimal question and the round score](./binary-round.png)

Captured from the first round of a local game.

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
