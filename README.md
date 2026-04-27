# SafeBet IQ Live - Cricket Engine Version

Educational sports prediction dashboard for a college project.

It fetches upcoming/live odds from The Odds API, converts bookmaker odds into margin-normalised implied probability, and only flags markets that pass the 70% safe-threshold rule.

This updated version adds a **Cricket Live Model Lab** for totals/unders/overs analysis.

## What it does

- Shows upcoming/live matches from cricket, tennis, and football/soccer where available.
- Pulls markets like h2h/match winner, spreads/handicap, and totals/over-under.
- Converts decimal odds into market-implied probability.
- Removes bookmaker margin by normalising probabilities within each market.
- Marks a market safe only if probability is 70% or higher.
- Shows demo data if the API key is missing or the API fails.

## New cricket features added

For cricket matches, open the match and use the **Cricket Live Model Lab**.

It lets you enter:

- Current score
- Overs
- Wickets
- Total line
- Under or Over
- Match format: T20 or ODI
- Recent RPO, optional
- Venue

It calculates:

- Current run rate
- Overs left
- Required run rate to beat the line
- Modelled remaining run rate
- Projected final score
- Estimated over where the line gets crossed
- Dynamic milestones, such as 10/20/30/40/45/50 overs or 5/10/15/18/20 overs
- Still Safe / Borderline / Getting Dangerous / Likely Loss status
- Live probability for the selected total line
- Venue/pitch profile notes for known venues
- Danger signals such as death-over acceleration, wickets lost, and under-pressure state

You can click **Apply this live cricket projection to probability table** to add the cricket live model result into the main probability table.

## Important live-data note

The Odds API is used for odds and markets. It does not always provide cricket ball-by-ball data like overs and wickets. That is why the app includes manual live cricket inputs.

For a production-grade cricket model, connect a dedicated cricket data provider for ball-by-ball score, innings state, venue, weather, and player stats. Examples include Sportmonks Cricket, API Cricket, Roanuz CricketAPI, EntitySport, or other paid cricket data feeds.

## How to run locally

1. Install Node.js LTS from https://nodejs.org/
2. Extract this folder.
3. Open the folder in Terminal / Command Prompt.
4. Run:

```bash
npm install
```

5. Rename `.env.example` to `.env.local`
6. Paste your The Odds API key inside `.env.local`
7. Run:

```bash
npm run dev
```

8. Open:

```bash
http://localhost:3000
```

## Environment variables

```bash
ODDS_API_KEY=your_key_here
ODDS_REGIONS=uk,eu,au
ODDS_MARKETS=h2h,spreads,totals
MAX_SPORTS=8
```

Keep `MAX_SPORTS` low on free plans because each sport odds request can use quota.

## Deployment on Vercel

1. Push this folder to GitHub.
2. Import the GitHub repo into Vercel.
3. Add this environment variable in Vercel:

```bash
ODDS_API_KEY=your_key_here
```

4. Deploy.

Your public browser link will be available after deployment.

## Important note

This is not a betting platform and does not place bets. It is an educational prediction dashboard. The cricket model is a transparent heuristic model for a college project, not a guarantee of any outcome.
