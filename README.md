# AuraFinance website

Next.js (App Router) landing page. The Download button pushes the page back and opens a panel on the right
with a version list (latest plus previous) and Android / iOS downloads.

## Run
    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

## Add a release
Edit `src/data/releases.ts`: add a new entry at the TOP (newest first), then put the APK in `public/downloads/`.
Set `ios.url` to the App Store / TestFlight link when it exists; `null` shows "Coming soon".

## Placeholders to replace
- Releases 0.9.0 and 0.8.0 are samples. Remove or replace them with real builds.
- Minimum OS strings ("Android 8", "iOS 16") are unverified; set them to your real minimums.
- Pricing text must match `src/lib/plans.ts` in the app.
- Large APKs: host on GitHub Releases or object storage and put the full URL in `releases.ts` instead.
