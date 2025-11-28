# Player MVP Leaderboard

A small React Native / Expo demo that shows a **cricket player MVP leaderboard**. The app reads mock JSON data, calculates an MVP score for each player based on match events, and displays a modern leaderboard UI with a Top Performers filter.

## Tech Stack

- React Native (Expo)
- Functional components with Hooks (`useState`, `useMemo`)
- Static JSON data bundled with the app

## Project Structure

```text
leaderboardStats/
  App.js                # Root entry – renders LeaderBoard screen
  screens/
    LeaderBoard.jsx     # Main MVP leaderboard screen
  assets/
    data/
      players.json      # List of players (id, name)
      events.json       # Match events mapped to playerId
  package.json
  app.json
  README.md
```

## Data Model

### `players.json`

Each player has an `id` and `name`:

```json
[
  { "id": 101, "name": "Virat K." },
  { "id": 102, "name": "Pat C." }
]
```

### `events.json`

Each event references a `playerId` and an `action`:

```json
[
  { "playerId": 101, "action": "50_RUNS_MILESTONE" },
  { "playerId": 102, "action": "TAKE_WICKET" }
]
```

## MVP Scoring Rules

The MVP score for each player is derived from their events using the following rule set:

- `TAKE_WICKET` → **+20** points
- `50_RUNS_MILESTONE` → **+15** points
- `HIT_SIX` → **+2** points
- `HIT_FOUR` → **+1** point

The app:

1. Aggregates all events per `playerId`.
2. Converts event actions to points using the rules above.
3. Sums the points to produce an **MVP score** for each player.
4. Joins scores with the `players.json` list.
5. Sorts players by score (highest to lowest). Ties are broken alphabetically by name.

## UI / Behavior

- **Header**
  - Title: `Player MVP Leaderboard`.
  - Subtitle: explains that points come from wickets, milestones and boundaries.
  - Chip: shows how many players are in the leaderboard.

- **Toggle Pills**
  - `All Players` – shows the full leaderboard.
  - `Top Performers (20+)` – filters the list to players with **score ≥ 20**.

- **Cards**
  - Each row is a modern card showing:
    - Circular rank badge (`#1`, `#2`, `#3`, ...). Top 3 ranks use gold / silver / bronze styles.
    - Player name and a label (`Top MVP`, `Elite Performer`, or `MVP Player`).
    - Score block on the right: large number with `Points` label.

## How the Logic Works

Core logic lives in `buildLeaderboard` inside `screens/LeaderBoard.jsx`:

1. Loop through `events.json` to build `scoresByPlayer`.
2. Map over `players.json` to create `{ id, name, score }` objects.
3. Sort the resulting array and expose it to the UI via `useMemo`.
4. Apply an optional filter when **Top Performers** is selected.

## Running the App

From the project root (`leaderboardStats`):

```bash
npm install
npx expo start
```

Then:

- Press `a` to open on Android, or
- Scan the QR code with the Expo Go app on your device.

## Customization

- To change the scoring rules, edit `SCORE_RULES` in `screens/LeaderBoard.jsx`.
- To add or remove players, update `assets/data/players.json`.
- To simulate different matches, change events in `assets/data/events.json`.
- All visual styles (colors, padding, card design) can be adjusted in the `styles` object in `LeaderBoard.jsx`.
