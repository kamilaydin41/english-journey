# English Journey — A1 → A2

An Expo/React Native starter app for a 90-day Turkish-supported English learning journey.

## Included in this starter
- Home dashboard and 90-day day-plan structure
- 30 themed learning modules, each with vocabulary, 10 phrases, grammar notes and short dialogues
- Lessons browser
- Role-play dialogue practice (currently text-based sample; live voice/AI not yet connected)
- Vocabulary review cards
- Progress screen and local persistence for demo completion count
- Expo Router tab navigation

## Run
1. Install Node.js LTS and Expo tooling.
2. `npm install`
3. `npx expo start`
4. Use Expo Go or an emulator to test.

## APK build
1. `npm install -g eas-cli`
2. `eas login`
3. `eas build:configure` (review generated configuration and set your EAS project ID)
4. `eas build --platform android --profile preview`

## Release checklist still needed
- Add real text-to-speech and speech recognition / pronunciation feedback
- Connect an AI tutor securely (API keys must not be placed in the client app; use a server)
- Add comprehensive lesson quizzes and writing feedback
- Replace demo progress logic with per-lesson, per-word spaced-repetition records
- Add privacy policy, terms, account/export/delete flows if accounts or cloud data are used
- QA on multiple Android devices, accessibility, offline behavior and Play Console policy review
- Create store screenshots, app icon, feature graphic and listing text

The 90-day plan is generated from the 30 lesson packs: three study days per pack (learn, practice, review). The day-plan is a scaffold and should be adapted to the learner's performance.


## Web deployment (GitHub + Vercel)

- Install dependencies: `npm install`
- Run web locally: `npm run web` (or `npx expo start --web`)
- Build web: `npm run build`
- Vercel output folder: `dist` (configuration in `vercel.json`)
- Push the project folder to a GitHub repository, then import that repository in Vercel.

This deploys the web version for browser testing. Android/iOS native builds remain separate Expo/EAS builds.
