import React, { useState } from 'react';
import { Check, Copy, Download, ExternalLink, FileCode2, ShieldCheck, Smartphone } from 'lucide-react';
import type { Language } from '../types/shop';

interface PlayStoreAABTabProps {
  lang: Language;
}

const LISTING_TITLE = 'Aura Shop — আউরা শপ';
const SHORT_DESC = 'নিরাপদ ও নির্ভরযোগ্য খাদ্য পণ্য, ঘরে পৌঁছে দেওয়া হয়।';
const FULL_DESC = `Aura Shop (আউরা শপ) — ঘরের কাছের প্যান্ট্রি। আপনার পরিবারের জন্য খাঁটি, নিরাপদ ও নির্ভরযোগ্য খাদ্য পণ্য এখন এক অ্যাপে।

আমাদের পণ্যের ক্যাটাগরি:
• Organic (অর্গানিক পণ্য)
• Honey (সুন্দরবন ও কালোজিরা ফুলের খাঁটি মধু)
• Dates (প্রিমিয়াম খেজুর)
• Oils & Ghee (খাঁটি ঘানি ভাঙা সরিষার তেল ও গাওয়া ঘি)
• Spices (খাঁটি মসলা ও কম্বো প্যাক)

সুবিধাসমূহ:
• সহজ বাংলা এআই চ্যাট অ্যাসিস্ট্যান্টের মাধ্যমে মাত্র ১ মিনিটে অর্ডার
• ঢাকার ভিতরে, সাব-ঢাকা এবং সারা বাংলাদেশে হোম ডেলিভারি
• bKash ও Nagad পেমেন্ট সুবিধা (২টি সফল অর্ডারের পর আজীবন Cash on Delivery আনলক!)
• অফলাইন কার্ট সংরক্ষণ ও রিয়েল-টাইম অর্ডার ট্র্যাকিং
• সরাসরি WhatsApp সাপোর্ট: 01964544142 (রামপুরা, ঢাকা)`;

function downloadTextFile(filename: string, content: string, mime = 'application/json') {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export const PlayStoreAABTab: React.FC<PlayStoreAABTabProps> = ({ lang }) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [sha256, setSha256] = useState('');

  const origin =
    typeof window !== 'undefined'
      ? window.location.origin
      : 'https://ais-pre-6ouxtmaxtmdxveyvihmjfi-995687303757.asia-northeast1.run.app';
  const host = origin.replace(/^https?:\/\//, '');

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const buildTwaManifest = () =>
    JSON.stringify(
      {
        packageId: 'com.aurashop.bd',
        host,
        name: 'Aura Shop — আউরা শপ',
        launcherName: 'Aura Shop',
        display: 'standalone',
        themeColor: '#F68B1E',
        themeColorDark: '#D87412',
        navigationColor: '#FFFFFF',
        backgroundColor: '#F68B1E',
        enableNotifications: true,
        startUrl: '/',
        iconUrl: `${origin}/pwa-512x512.png`,
        maskableIconUrl: `${origin}/pwa-maskable-512x512.png`,
        splashScreenFadeOutDuration: 300,
        signingKey: { path: './android.keystore', alias: 'aurashop' },
        appVersionName: '1.0.0',
        appVersionCode: 1,
        webManifestUrl: `${origin}/manifest.webmanifest`,
        fallbackType: 'customtabs',
        minSdkVersion: 26,
        targetSdkVersion: 34,
        orientation: 'portrait',
        fullScopeUrl: `${origin}/`,
      },
      null,
      2
    );

  const buildAssetLinks = () =>
    JSON.stringify(
      [
        {
          relation: ['delegate_permission/common.handle_all_urls'],
          target: {
            namespace: 'android_app',
            package_name: 'com.aurashop.bd',
            sha256_cert_fingerprints: [
              sha256.trim() || 'REPLACE_WITH_PLAY_APP_SIGNING_SHA256_FINGERPRINT',
            ],
          },
        },
      ],
      null,
      2
    );

  const buildCapacitorConfig = () => `const config = {
  appId: 'com.aurashop.bd',
  appName: 'Aura Shop',
  webDir: 'dist',
  server: { androidScheme: 'https' },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1500,
      backgroundColor: '#f68b1e',
      showSpinner: false,
    },
  },
};
export default config;
`;

  return (
    <div className="space-y-4">
      <div className="bg-[#fff3e8] border border-[#f68b1e]/40 rounded-lg p-4 text-sm text-[#212121]">
        <div className="flex items-start gap-2.5">
          <Smartphone className="w-5 h-5 text-[#d87412] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-[#212121]">
              {lang === 'bn'
                ? 'Google Play Store AAB বিল্ড ও রিলিজ প্যাকেজ'
                : 'Google Play Store AAB Packaging Kit'}
            </h3>
            <p className="text-xs text-[#424242] mt-1 leading-relaxed">
              {lang === 'bn'
                ? 'এই ওয়েব অ্যাপটি একটি পূর্ণাঙ্গ PWA (Manifest + Service Worker + 512px/Maskable Icons সহ)। নিচ থেকে twa-manifest.json বা capacitor.config.ts ডাউনলোড করে Bubblewrap (TWA) অথবা Capacitor দিয়ে আপনার কম্পিউটারে স্বাক্ষরিত .aab তৈরি করতে পারবেন।'
                : 'This app ships as an installable PWA with Web App Manifest, Service Worker, 512px/maskable PNG icons, and Play compliance pages. Download twa-manifest.json or capacitor.config.ts below to compile the signed .aab locally.'}
            </p>
          </div>
        </div>
      </div>

      {/* Build Specs */}
      <div className="bg-white border border-[#e0e0e0] rounded-lg p-4">
        <h4 className="text-sm font-bold text-[#212121] mb-3">
          {lang === 'bn' ? 'Android অ্যাপ স্পেসিফিকেশন' : 'Android Build Configuration'}
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-2.5 rounded bg-[#f4f6f8]">
            <div className="text-[#757575]">Package ID</div>
            <div className="font-bold text-[#212121] mt-0.5">com.aurashop.bd</div>
          </div>
          <div className="p-2.5 rounded bg-[#f4f6f8]">
            <div className="text-[#757575]">Min / Target SDK</div>
            <div className="font-bold text-[#212121] mt-0.5">API 26 / API 34</div>
          </div>
          <div className="p-2.5 rounded bg-[#f4f6f8]">
            <div className="text-[#757575]">Version</div>
            <div className="font-bold text-[#212121] mt-0.5">1.0.0 (Code 1)</div>
          </div>
          <div className="p-2.5 rounded bg-[#f4f6f8]">
            <div className="text-[#757575]">Splash Color</div>
            <div className="font-bold text-[#f68b1e] mt-0.5">#f68b1e</div>
          </div>
          <div className="p-2.5 rounded bg-[#f4f6f8] col-span-2">
            <div className="text-[#757575]">Permissions (Minimal)</div>
            <div className="font-semibold text-[#212121] mt-0.5">
              INTERNET, ACCESS_NETWORK_STATE, POST_NOTIFICATIONS
            </div>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-[#f0f0f0] flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => downloadTextFile('twa-manifest.json', buildTwaManifest())}
            className="px-3 py-2 rounded-lg bg-[#f68b1e] hover:bg-[#d87412] text-white text-xs font-bold inline-flex items-center gap-1.5"
          >
            <FileCode2 className="w-3.5 h-3.5" />
            <span>Download twa-manifest.json</span>
          </button>
          <button
            type="button"
            onClick={() =>
              downloadTextFile('capacitor.config.ts', buildCapacitorConfig(), 'text/typescript')
            }
            className="px-3 py-2 rounded-lg border border-[#e0e0e0] hover:border-[#f68b1e] text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download capacitor.config.ts</span>
          </button>
        </div>
      </div>

      {/* Play Store Graphic Assets */}
      <div className="bg-white border border-[#e0e0e0] rounded-lg p-4 space-y-4">
        <h4 className="text-sm font-bold text-[#212121]">
          {lang === 'bn' ? 'প্রস্তুত Play Store গ্রাফিক্স' : 'Generated Play Store Assets'}
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="border border-[#e0e0e0] rounded-lg p-3 flex items-center gap-3">
            <img
              src="/play-store/app-icon-512x512.png"
              alt="512x512 App Icon"
              className="w-16 h-16 rounded-xl border border-[#e0e0e0] object-cover shrink-0"
            />
            <div className="min-w-0 flex-1">
              <div className="text-xs font-bold text-[#212121]">App Icon (512×512 PNG)</div>
              <div className="text-[11px] text-[#757575]">Adaptive + Play Console ready</div>
              <a
                href="/play-store/app-icon-512x512.png"
                download="aura-shop-icon-512x512.png"
                className="inline-flex items-center gap-1 mt-1.5 text-xs font-semibold text-[#f68b1e] hover:underline"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PNG</span>
              </a>
            </div>
          </div>

          <div className="border border-[#e0e0e0] rounded-lg p-3 space-y-2">
            <img
              src="/play-store/feature-graphic-1024x500.png"
              alt="1024x500 Feature Graphic"
              className="w-full h-20 rounded object-cover border border-[#e0e0e0]"
            />
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#212121]">Feature Graphic (1024×500)</span>
              <a
                href="/play-store/feature-graphic-1024x500.png"
                download="aura-shop-feature-1024x500.png"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#f68b1e] hover:underline"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PNG</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Digital Asset Links Generator */}
      <div className="bg-white border border-[#e0e0e0] rounded-lg p-4 space-y-2.5">
        <h4 className="text-sm font-bold text-[#212121]">
          Digital Asset Links (Fullscreen TWA Verification)
        </h4>
        <p className="text-xs text-[#757575]">
          Paste your Play Console App Signing SHA-256 fingerprint to generate{' '}
          <code>public/.well-known/assetlinks.json</code> so your Android app launches fullscreen without a browser bar.
        </p>
        <div className="flex flex-wrap gap-2">
          <input
            type="text"
            value={sha256}
            onChange={(e) => setSha256(e.target.value)}
            placeholder="AA:BB:CC:11:22:33... (SHA-256 from Play Console)"
            className="flex-1 min-w-[220px] px-3 py-2 text-xs border border-[#e0e0e0] rounded-lg font-mono"
          />
          <button
            type="button"
            onClick={() => downloadTextFile('assetlinks.json', buildAssetLinks())}
            className="px-3.5 py-2 rounded-lg bg-[#212121] text-white text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download assetlinks.json</span>
          </button>
        </div>
      </div>

      {/* Store Listing Copy */}
      <div className="bg-white border border-[#e0e0e0] rounded-lg p-4 space-y-3">
        <h4 className="text-sm font-bold text-[#212121]">Play Store Listing Copy</h4>

        <div>
          <div className="flex items-center justify-between text-xs text-[#757575] mb-1">
            <span>Title (max 30 chars)</span>
            <button
              type="button"
              onClick={() => copyText('title', LISTING_TITLE)}
              className="inline-flex items-center gap-1 text-[#f68b1e] font-semibold"
            >
              {copiedKey === 'title' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'title' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <div className="p-2.5 bg-[#f4f6f8] rounded text-xs font-semibold">{LISTING_TITLE}</div>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs text-[#757575] mb-1">
            <span>Short Description (max 80 chars)</span>
            <button
              type="button"
              onClick={() => copyText('short', SHORT_DESC)}
              className="inline-flex items-center gap-1 text-[#f68b1e] font-semibold"
            >
              {copiedKey === 'short' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'short' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <div className="p-2.5 bg-[#f4f6f8] rounded text-xs">{SHORT_DESC}</div>
        </div>

        <div>
          <div className="flex items-center justify-between text-xs text-[#757575] mb-1">
            <span>Full Description</span>
            <button
              type="button"
              onClick={() => copyText('full', FULL_DESC)}
              className="inline-flex items-center gap-1 text-[#f68b1e] font-semibold"
            >
              {copiedKey === 'full' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedKey === 'full' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <pre className="p-2.5 bg-[#f4f6f8] rounded text-xs whitespace-pre-wrap font-sans leading-relaxed">
            {FULL_DESC}
          </pre>
        </div>
      </div>

      {/* Compliance & TWA AAB Command */}
      <div className="bg-white border border-[#e0e0e0] rounded-lg p-4 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-[#212121]">
          <ShieldCheck className="w-4 h-4 text-[#388e3c]" />
          <span>Compliance URLs, Data Safety & AAB Build Commands</span>
        </div>

        <div className="flex flex-wrap gap-3 text-xs">
          <a
            href="/privacy-policy.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#e0e0e0] hover:border-[#f68b1e] font-semibold"
          >
            <span>/privacy-policy.html</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href="/account-deletion.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#e0e0e0] hover:border-[#f68b1e] font-semibold"
          >
            <span>/account-deletion.html</span>
            <ExternalLink className="w-3 h-3" />
          </a>
          <a
            href="/.well-known/assetlinks.json"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-[#e0e0e0] hover:border-[#f68b1e] font-semibold"
          >
            <span>/.well-known/assetlinks.json</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        <div className="p-3 bg-[#f4f6f8] rounded-lg text-xs text-[#424242] space-y-1">
          <div>
            <strong>Data Safety Form:</strong> Collects Name, Email, Phone, Address, Purchase history · Encrypted in transit: Yes · Deletion supported: Yes · Ads: None
          </div>
          <div>
            <strong>Content Rating:</strong> All Ages (no ads, no public UGC)
          </div>
        </div>

        <pre className="p-3 bg-[#212121] text-[#f4f6f8] rounded-lg text-[11px] overflow-x-auto leading-relaxed">{`# Option A — Build Play-ready .aab via Bubblewrap TWA:
npx @bubblewrap/cli init --manifest ${origin}/manifest.webmanifest
npx @bubblewrap/cli build
# Output: app-release-bundle.aab

# Option B — Build offline-bundled .aab via Capacitor + Android Gradle:
npm run build && npx cap sync android && cd android && ./gradlew bundleRelease
# Output: android/app/build/outputs/bundle/release/app-release.aab`}</pre>
      </div>
    </div>
  );
};

