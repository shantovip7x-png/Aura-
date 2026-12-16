# Aura Shop (আউরা শপ) — Google Play Store `.aab` Release Guide

## 1. Option A: Trusted Web Activity (TWA) via Bubblewrap (Fastest)
Requires Node.js 18+, Java JDK 17+, and Android SDK (Bubblewrap can auto-download JDK & Android CLI tools on your local machine).

1. Publish this app from AI Studio so your live URL (`https://...`) serves `manifest.webmanifest`, icons, and `/privacy-policy.html`.
2. In your project folder on your computer:
   ```bash
   npm i -g @bubblewrap/cli
   bubblewrap updateConfig --manifest https://YOUR_PUBLISHED_URL/manifest.webmanifest
   bubblewrap build
   ```
3. Bubblewrap outputs **`app-release-bundle.aab`** signed with your upload keystore.
4. Copy the **App signing key certificate SHA-256 fingerprint** from Google Play Console (`Setup → App signing`) into `public/.well-known/assetlinks.json` (or generate it in **Admin → Play Store AAB**), re-publish, so Android opens Aura Shop fullscreen with zero browser bar.

## 2. Option B: Capacitor Native-Wrapped `.aab` (100% Offline Asset Bundle)
If you prefer bundling `dist/` inside the `.aab` directly:
```bash
npm run build
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap add android
npx cap sync android
# Ensure android/variables.gradle has minSdkVersion = 26 and targetSdkVersion = 34
cd android && ./gradlew bundleRelease
# Output: android/app/build/outputs/bundle/release/app-release.aab
```

## 3. Google Play Console Checklist
- **Title**: `Aura Shop — আউরা শপ`
- **Short description**: `নিরাপদ ও নির্ভরযোগ্য খাদ্য পণ্য, ঘরে পৌঁছে দেওয়া হয়।`
- **App Icon**: `public/play-store/app-icon-512x512.png` (512×512 PNG)
- **Feature Graphic**: `public/play-store/feature-graphic-1024x500.png` (1024×500 PNG)
- **Privacy Policy URL**: `https://YOUR_PUBLISHED_URL/privacy-policy.html`
- **Account Deletion URL**: `https://YOUR_PUBLISHED_URL/account-deletion.html` (also wired in-app in Profile → Delete Account)
- **Data Safety**:
  - Collects: Name, Email, Phone number, Physical address, Purchase history
  - Encrypted in transit: Yes (HTTPS/TLS)
  - Deletion mechanism: Yes (In-app + web)
  - Ads: No
  - Shared with third parties: No (only Firebase backend infrastructure)
- **Content Rating**: All Ages (no ads, no user-generated public feeds)
