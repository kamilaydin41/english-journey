# English Journey v1.5.0

Personal A1-A2 English practice app with a 90-day plan, 30 lessons, spaced vocabulary review, quizzes, browser speech, local sentence-rule checks, personal notebook and progress tracking. AI Coach is intentionally removed.

## v1.5.0 UI update
- Lesson screen uses a compact topic selector and content tabs (words, phrases, grammar, dialogue).
- Speaking Lab uses a compact scenario selector and one-reply-at-a-time dialogue practice.
- Long topic lists are hidden until the user opens the selector.

## Run / Deploy
- `npm install`
- `npm run web`
- For Vercel: Expo web export, output `dist` (see `vercel.json`).

## Limitations
Speech recognition depends on browser support and microphone permissions. Local sentence correction is a small rule-based helper, not a comprehensive grammar engine. Data is stored locally in AsyncStorage; no account or cross-device sync.
