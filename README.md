# TaskMaster

A gamified fitness and productivity web app. Complete workouts and tasks to earn XP and coins, keep a daily streak, beat challenges, and spend what you earn.

**Live:** https://task-master-web-app.web.app

## Features

- **Workouts and tasks:** a library of 20 workouts plus your own daily or one-off tasks, with search and filters for category, difficulty and status.
- **Levels and ranks:** fixed XP thresholds, seven ranks from Rookie to Legend, and a coin bonus per level.
- **Streaks:** one completion a day keeps it alive. Streak freezes cover missed days.
- **Challenges:** three daily and three weekly, tracked automatically and claimed in one click.
- **Rewards shop:** badges, boosts, virtual gear and rewards you define, with redemption history.
- **Accounts:** email and password (with email verification), Google and GitHub through Firebase Auth.

## Run it locally

Needs Node.js 22.12 or later.

```bash
git clone https://github.com/Ahnaf101001/task-master-web-app.git
cd task-master-web-app
npm install
npm run dev
```

The app uses the project's public Firebase web config by default. To use your own Firebase project, copy `.env.example` to `.env` and fill it in.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm test` | Game rules and storage tests |
| `npm run lint` | ESLint, with no warnings allowed |
| `npm run build` | Production build in `dist/` |
| `npm run preview` | Serve the production build |

To test sign-in without touching real accounts, run `firebase emulators:start --only auth` and set `VITE_AUTH_EMULATOR_URL=http://127.0.0.1:9099`.

## How it is organised

```
public/          Workout, gear and event data (JSON), images, icons
src/game/        Rules, dates and storage. Plain JavaScript, no React
src/context/     Auth and game providers
src/components/  Shared interface
src/pages/       One file per route, loaded on demand
src/lib/         Firebase setup, error messages, hooks, sound
tests/           Tests for src/game and the JSON data
```

All XP, coin, streak and redemption changes go through `src/game/engine.js`.

## Where progress is stored

Firebase handles accounts only. Progress is saved in the browser's `localStorage`, separately for each account, so it does not sync between devices and is lost if site data is cleared. It can also be edited by the person using the browser, so treat it as personal tracking rather than a trusted score.

## Deploy

```bash
npm run build
firebase deploy --only hosting --project task-master-web-app
```

Enable the Email/Password, Google and GitHub providers in Firebase Authentication, and add your domain under **Authentication > Settings > Authorized domains**.

## Built with

React 18, React Router, Firebase Auth and Hosting, Tailwind CSS, Vite
