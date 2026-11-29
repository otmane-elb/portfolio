import type { Metadata } from 'next';

const POLICY_URL = 'https://otmaneportfolio.vercel.app/voltrepo/privacy-policy';
const CONTACT = 'otmane.elbaghzaoui@gmail.com';

export const metadata: Metadata = {
  title: 'Voltrepo — Privacy Policy',
  description:
    'Privacy Policy for the Voltrepo interval workout timer (Android). Your routines stay on your device; ads are served by Google AdMob with consent where required.',
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: POLICY_URL,
  },
};

const h2 = 'text-2xl font-bold text-white border-l-4 border-cyan-400 pl-4';
const h3 = 'text-xl font-semibold text-stone-100';
const link = 'text-cyan-400 hover:text-cyan-300 underline underline-offset-4';
const list = 'list-disc list-outside ml-5 space-y-2 text-stone-300';

const permissions: [string, string][] = [
  ['android.permission.INTERNET', 'Required by Google Mobile Ads to load ads and the consent form. Workouts themselves never need the internet.'],
  ['android.permission.ACCESS_NETWORK_STATE', 'Lets the ads SDK check whether a connection is available before requesting an ad.'],
  ['com.google.android.gms.permission.AD_ID', 'Lets Google Mobile Ads read the Android advertising ID, subject to your consent and your device settings.'],
  ['android.permission.POST_NOTIFICATIONS', 'Shows the live workout countdown with Pause and Skip buttons in your notifications (Android 13+, asked when you start a workout).'],
  ['android.permission.FOREGROUND_SERVICE / FOREGROUND_SERVICE_MEDIA_PLAYBACK', 'Keeps the timer and the coach voice running while the app is in the background or the screen is off.'],
  ['android.permission.WAKE_LOCK', 'Keeps the screen awake during a workout so you can see the countdown.'],
  ['android.permission.VIBRATE', 'Vibrates at interval changes if you enable vibration in Settings.'],
];

export default function VoltrepoPrivacyPolicy() {
  return (
    <article className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-stone-200">
      {/* Header */}
      <header className="border-b border-cyan-400/20 pb-8 mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-4 border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
          Mobile Application Legal Document
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">
          Voltrepo — Privacy Policy
        </h1>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone-400">
          <div><strong className="text-stone-300">Effective Date:</strong> November 29, 2026</div>
          <div><strong className="text-stone-300">Last Updated:</strong> November 29, 2026</div>
          <div><strong className="text-stone-300">Application:</strong> Voltrepo (Android)</div>
          <div><strong className="text-stone-300">Package:</strong> <code className="text-cyan-300 font-mono text-xs bg-cyan-950/50 px-1.5 py-0.5 rounded border border-cyan-800/40">com.voltrepo.app</code></div>
        </div>
      </header>

      {/* Developer & Publisher Identity */}
      <div className="p-4 sm:p-5 rounded-xl bg-stone-900/60 border border-stone-800 mb-10 text-sm space-y-2">
        <p className="font-semibold uppercase tracking-wider text-xs text-cyan-400">Developer & Publisher Identity</p>
        <div className="space-y-1.5 text-stone-300">
          <div><strong className="text-stone-200">Developer:</strong> Otmane El Baghazaoui (Independent Individual Developer)</div>
          <div><strong className="text-stone-200">Privacy Contact Email:</strong> <a href={`mailto:${CONTACT}`} className={link}>{CONTACT}</a></div>
          <div><strong className="text-stone-200">Country of Operation / Jurisdiction:</strong> Morocco</div>
          <div><strong className="text-stone-200">Policy URL:</strong> <a href={POLICY_URL} className={`${link} font-mono text-xs break-all`}>{POLICY_URL}</a></div>
        </div>
      </div>

      <div className="space-y-12 text-stone-300 leading-relaxed text-base sm:text-lg">
        {/* 1 */}
        <section id="section-1" className="space-y-4">
          <h2 className={h2}>1. Introduction</h2>
          <p>
            Voltrepo (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the App&rdquo;) is an interval workout timer for HIIT, Tabata and circuit training, developed and published by{' '}
            <strong className="text-white">Otmane El Baghazaoui</strong>, an individual developer operating in Morocco (not a registered company).
          </p>
          <div className="p-4 sm:p-5 rounded-xl bg-cyan-950/30 border border-cyan-400/30 text-stone-200">
            <p className="font-medium text-white mb-2">On-Device Guarantee</p>
            <p className="text-sm sm:text-base text-stone-300">
              <strong className="text-cyan-300">Your routines, exercises and settings are stored only on your device.</strong> Voltrepo has no account system, no backend server and no user database. We never receive your workout data.
            </p>
          </div>
          <p>This Privacy Policy explains:</p>
          <ol className="list-decimal list-inside space-y-2 pl-2 text-stone-300">
            <li>What data the App keeps on your device.</li>
            <li>Which Android permissions it uses and why.</li>
            <li>How advertising data is handled by the <strong className="text-white">Google Mobile Ads SDK</strong>.</li>
            <li>How consent is collected where the law requires it (GDPR, UK GDPR, Swiss FADP, US state laws).</li>
            <li>Your rights and choices.</li>
          </ol>
        </section>

        {/* 2 */}
        <section id="section-2" className="space-y-4">
          <h2 className={h2}>2. Data Stored on Your Device</h2>
          <div className="space-y-3">
            <h3 className={h3}>2.1 Workouts and Settings</h3>
            <ul className={list}>
              <li><strong className="text-white">Routines and exercises</strong> you create or edit (names, rounds, work and rest durations).</li>
              <li><strong className="text-white">Preferences</strong> such as sound, voice, volume, vibration, theme, language and default rest times.</li>
              <li>This data is saved in the App&apos;s private storage on your device. It is not uploaded, synced or shared, and we cannot access it.</li>
            </ul>
          </div>
          <div className="space-y-3 pt-2">
            <h3 className={h3}>2.2 Coach Voice</h3>
            <ul className={list}>
              <li>Coach phrases and preset exercise names are pre-recorded audio files bundled inside the App.</li>
              <li>Custom exercise names are read aloud by the text-to-speech engine installed on your device. Voltrepo does not send these names to us or to any other service; how your text-to-speech engine works is governed by its own provider.</li>
            </ul>
          </div>
          <div className="space-y-3 pt-2">
            <h3 className={h3}>2.3 What We Do Not Collect</h3>
            <p>
              Voltrepo does not collect your name, email address, contacts, location, photos, health or fitness data, and does not use analytics or crash-reporting services.
            </p>
          </div>
        </section>

        {/* 3 */}
        <section id="section-3" className="space-y-4">
          <h2 className={h2}>3. Device Permissions</h2>
          <p>Voltrepo uses only the permissions needed for the timer, its notification and advertising:</p>
          <div className="overflow-x-auto rounded-xl border border-stone-700/60 bg-stone-900/40 my-4">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-800/60 text-stone-200 border-b border-stone-700/60">
                <tr>
                  <th className="py-3 px-4 font-semibold">Permission</th>
                  <th className="py-3 px-4 font-semibold">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800 text-stone-300">
                {permissions.map(([name, purpose]) => (
                  <tr key={name}>
                    <td className="py-3 px-4 font-mono text-xs text-cyan-300 break-all">{name}</td>
                    <td className="py-3 px-4">{purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            The Google Mobile Ads SDK may also declare Android Privacy Sandbox permissions (ACCESS_ADSERVICES_AD_ID, ACCESS_ADSERVICES_ATTRIBUTION, ACCESS_ADSERVICES_TOPICS), which are controlled by your device&apos;s privacy settings.
          </p>
        </section>

        {/* 4 */}
        <section id="section-4" className="space-y-4">
          <h2 className={h2}>4. Third-Party Services: Google Mobile Ads (AdMob)</h2>
          <p>
            To keep Voltrepo free, it shows ads through the <strong className="text-white">Google Mobile Ads SDK</strong> (Google LLC and Google Ireland Limited): a banner on the home and workout screens and, occasionally, a full-screen ad after you finish a workout. Ads are never shown in the middle of a workout as a full-screen interruption.
          </p>
          <div className="space-y-3">
            <h3 className={h3}>4.1 Data Processed by Google</h3>
            <p>
              Voltrepo itself does not collect personal data. Google Mobile Ads may collect and process the following, as described in{' '}
              <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className={link}>Google&apos;s Privacy Policy</a>{' '}
              and{' '}
              <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className={link}>How Google uses information from sites or apps that use its services</a>:
            </p>
            <ul className={list}>
              <li><strong className="text-white">IP address</strong>, used to estimate coarse location (country or city) and to prevent fraud.</li>
              <li><strong className="text-white">Device information and identifiers</strong>, such as OS version, device model, and the Android advertising ID where permitted.</li>
              <li><strong className="text-white">Ad interactions</strong>, such as impressions and clicks, used for measurement, frequency capping and fraud prevention.</li>
            </ul>
          </div>
          <div className="space-y-3 pt-2">
            <h3 className={h3}>4.2 Personalized and Non-Personalized Ads</h3>
            <ul className={list}>
              <li><strong className="text-white">Personalized ads</strong> are shown only where you have consented (where consent is required) or where the law allows.</li>
              <li><strong className="text-white">Non-personalized or limited ads</strong> rely on context such as the app and coarse location, not on your activity across other apps.</li>
              <li>You can reset or delete your advertising ID, or opt out of ads personalization, in your device&apos;s Android settings (Settings &gt; Privacy &gt; Ads).</li>
            </ul>
          </div>
        </section>

        {/* 5 */}
        <section id="section-5" className="space-y-4">
          <h2 className={h2}>5. Consent (Google User Messaging Platform)</h2>
          <div className="space-y-3">
            <h3 className={h3}>5.1 EEA, United Kingdom and Switzerland</h3>
            <ul className={list}>
              <li>Voltrepo uses Google&apos;s <strong className="text-white">User Messaging Platform (UMP)</strong>, a certified consent management platform implementing the <strong className="text-white">IAB Transparency and Consent Framework</strong>.</li>
              <li>Before any ad is requested, users in these regions see a consent message where they can accept, refuse or customize consent.</li>
              <li>If consent is not given, ads are withheld or limited as the law requires.</li>
              <li>You can change your choice at any time in <strong className="text-white">Settings &gt; Ad privacy choices</strong> inside Voltrepo.</li>
            </ul>
          </div>
          <div className="space-y-3 pt-2">
            <h3 className={h3}>5.2 United States</h3>
            <ul className={list}>
              <li>Google Mobile Ads may process identifiers and network activity for targeted advertising.</li>
              <li>We do not sell your personal data, and we have no personal data of yours to sell.</li>
              <li>Where US state laws apply, you can opt out through the consent message, the in-app privacy choices when shown, or your device&apos;s ads settings.</li>
            </ul>
          </div>
          <div className="space-y-3 pt-2">
            <h3 className={h3}>5.3 Offline Use</h3>
            <p>
              If you are offline or the consent service does not respond, Voltrepo simply shows no ads. Every timer feature keeps working.
            </p>
          </div>
        </section>

        {/* 6 */}
        <section id="section-6" className="space-y-4">
          <h2 className={h2}>6. Data Retention & Security</h2>
          <ul className={list}>
            <li><strong className="text-white">Workout data:</strong> kept only on your device until you delete it in the App, clear the App&apos;s data, or uninstall it. Nothing is kept on our side.</li>
            <li>
              <strong className="text-white">Advertising data:</strong> retained by Google according to{' '}
              <a href="https://policies.google.com/technologies/retention" target="_blank" rel="noopener noreferrer" className={link}>Google&apos;s retention policies</a>.
            </li>
            <li><strong className="text-white">Security:</strong> your data stays inside Android&apos;s app sandbox; communication between the ads SDK and Google is encrypted in transit.</li>
          </ul>
        </section>

        {/* 7 */}
        <section id="section-7" className="space-y-4">
          <h2 className={h2}>7. Children&apos;s Privacy</h2>
          <p>
            Voltrepo is intended for adults and is not directed to children under 13 (or under 16 in the EU and UK). We do not knowingly collect personal information from children.
          </p>
        </section>

        {/* 8 */}
        <section id="section-8" className="space-y-4">
          <h2 className={h2}>8. Health Notice</h2>
          <p>
            Voltrepo is a timer, not medical advice. High-intensity training is demanding; consult a doctor before starting if you have a medical condition, an injury, or have been inactive for a long time.
          </p>
        </section>

        {/* 9 */}
        <section id="section-9" className="space-y-4">
          <h2 className={h2}>9. Your Rights</h2>
          <ul className={list}>
            <li><strong className="text-white">Access and erasure:</strong> all your workout data is on your device; you can edit or delete it in the App, or remove everything by clearing the App&apos;s data or uninstalling it.</li>
            <li><strong className="text-white">Withdraw consent:</strong> use <strong className="text-white">Settings &gt; Ad privacy choices</strong> in the App (where shown) or your device&apos;s ads settings.</li>
            <li><strong className="text-white">Complaints:</strong> you may contact your local data protection authority.</li>
          </ul>
        </section>

        {/* 10 */}
        <section id="section-10" className="space-y-4">
          <h2 className={h2}>10. Contact</h2>
          <p>Questions about this policy or Voltrepo&apos;s privacy practices:</p>
          <div className="p-5 rounded-xl bg-stone-900/60 border border-stone-800 space-y-2 text-sm sm:text-base">
            <div><strong className="text-stone-300">Developer:</strong> <span className="text-white">Otmane El Baghazaoui (Independent Developer)</span></div>
            <div><strong className="text-stone-300">Email:</strong> <a href={`mailto:${CONTACT}`} className={`${link} font-mono text-sm`}>{CONTACT}</a></div>
            <div><strong className="text-stone-300">Country:</strong> <span className="text-white">Morocco</span></div>
          </div>
        </section>

        {/* 11 */}
        <section id="section-11" className="space-y-4">
          <h2 className={h2}>11. Changes to This Policy</h2>
          <p>
            We may update this policy when the App, the law or our advertising partners&apos; requirements change. The current version is always available at this URL, with its &ldquo;Last Updated&rdquo; date.
          </p>
        </section>
      </div>

      <footer className="mt-16 pt-8 border-t border-stone-800/80 text-center text-xs text-stone-500">
        <p>© 2026 Voltrepo. All rights reserved.</p>
      </footer>
    </article>
  );
}
