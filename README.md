# English Journey v1.4.0

Personal A1-A2 English practice app with 90-day plan, 30 lessons, vocabulary spaced repetition, quizzes, browser speech synthesis/recognition, local sentence-rule checks, personal sentence notebook and progress tracking. AI Coach is intentionally removed.

## Run / Deploy
- `npm install`
- `npm run web`
- For Vercel: Expo web export, output `dist` (see `vercel.json`).

## Limitations
Speech recognition depends on browser support and microphone permissions. Local sentence correction is a small rule-based helper, not a comprehensive grammar engine. Data is stored locally in AsyncStorage; no account or cross-device sync.
