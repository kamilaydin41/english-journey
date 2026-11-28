# English Journey v1.2.0

A Turkish-supported 90-day A1–A2 English learning prototype.

## Added in v1.2.0
- Spaced repetition vocabulary review: difficulty buttons schedule word reviews (1, 3, 7 or 14 days) using local AsyncStorage.
- Voice practice screen: browser Text-to-Speech when available; sentence shadowing workflow.
- English Coach guided practice: local scenario-based coach flows and starter prompts. Not yet connected to an AI service.
- 90-day plan (existing curriculum) and navigation improvements.

## Run
`npm install` then `npm run web` or `npm run start`.

## Important limitations
This release is a prototype. The coach uses local scripted responses (not a live AI), voice is browser TTS only (no microphone pronunciation grading), progress tracking is basic, and this package has not been tested on every device or built as a native APK.
