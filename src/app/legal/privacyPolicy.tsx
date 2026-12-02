import { InternalLink, SecondaryContacts, SupportEmail, type LegalDocument } from './LegalPage';

export const privacyPolicy: LegalDocument = {
  title: 'Privacy Policy',
  lastUpdated: 'December 2, 2026',
  intro: (
    <>
      <p>
        This policy explains what data the HUSH Timer app for Android and iOS and this website
        collect, why, who else handles it, and what you can do about it. "HushTimer" refers to the
        same service.
      </p>
      <p>
        In short: your Sessions and Solves stay on your device. Signing in is optional. We do not
        show ads and we do not sell your data.
      </p>
    </>
  ),
  sections: [
    {
      id: 'who-we-are',
      heading: 'Who we are',
      body: (
        <p>
          HUSH Timer is operated by Ricky Hu, an individual developer based in Taiwan ("we", "us").
          You can reach us at <SupportEmail />.
        </p>
      ),
    },
    {
      id: 'on-device-data',
      heading: 'Data that stays on your device',
      body: (
        <>
          <p>
            Your Sessions, Solves, player names, scrambles, times, settings and timer stats
            configuration are stored only on your device. We do not sync them to a server and we
            cannot see them.
          </p>
          <p>
            When you share a result card, the app hands it to your device's share sheet. It is only
            sent where you choose to send it.
          </p>
        </>
      ),
    },
    {
      id: 'hush-timer-account',
      heading: 'HUSH Timer Account',
      body: (
        <>
          <p>
            Signing in is optional. You need a HUSH Timer Account only to get Pro. You can sign in
            with:
          </p>
          <ul>
            <li>Google, on Android and iOS</li>
            <li>Sign in with Apple, on iOS</li>
            <li>WCA (World Cube Association), on Android and iOS</li>
          </ul>
          <p>When you sign in, we store this data in your HUSH Timer Account:</p>
          <ul>
            <li>your name and email address</li>
            <li>the URL of your avatar image</li>
            <li>which login providers are connected (Google, Apple, WCA)</li>
            <li>for WCA logins, your WCA ID, WCA name and WCA profile picture</li>
          </ul>
          <p>
            You can choose which login provider's avatar the app shows. You cannot upload images,
            and you cannot edit your name or email in the app. Avatar images are loaded from the
            login provider's servers.
          </p>
        </>
      ),
    },
    {
      id: 'purchases',
      heading: 'Purchases and Pro',
      body: (
        <>
          <p>
            We use RevenueCat to manage subscriptions. Before you sign in, RevenueCat identifies you
            only by an anonymous ID. After you sign in, your HUSH Timer Account ID is your
            RevenueCat customer ID.
          </p>
          <p>
            RevenueCat receives your purchase and subscription status, the product you bought, and
            store transaction data from the App Store or Google Play. Payments are handled by Apple
            or Google. We never see your card details.
          </p>
        </>
      ),
    },
    {
      id: 'analytics-and-crash-reports',
      heading: 'Usage analytics and crash reports',
      body: (
        <>
          <h3>Usage analytics</h3>
          <p>
            We use Firebase Analytics, a Google service, to record a small set of in-app events:
          </p>
          <ul>
            <li>requesting Pro, and which locked feature led you there</li>
            <li>steps through login and purchase</li>
            <li>the outcome of a purchase</li>
            <li>which kind of Solve deletion you use</li>
          </ul>
          <p>
            These events never include your player names, Session names, WCA ID, solve times or HUSH
            Timer Account ID. Advertising ID collection is turned off on Android. Firebase also
            records standard device information: device model, OS version, app version, and an
            approximate location derived from your IP address.
          </p>
          <h3>Crash reports</h3>
          <p>
            We use Firebase Crashlytics, a Google service, to receive crash reports. A crash report
            contains the stack trace, device model, OS version, app version and an installation ID.
          </p>
          <h3>Your choice</h3>
          <p>
            The "Share usage analytics" setting in the app controls analytics. It is on by default,
            and you can turn it off at any time. In versions of the app that include it, turning off
            Share usage analytics also turns off crash reporting.
          </p>
        </>
      ),
    },
    {
      id: 'remote-configuration',
      heading: 'Remote configuration',
      body: (
        <p>
          The app fetches remote configuration from ConfigCat, for example the minimum supported app
          version and feature switches. ConfigCat's servers see the IP address of the request.
        </p>
      ),
    },
    {
      id: 'website',
      heading: 'This website',
      body: (
        <p>
          hushtimer.app is hosted on GitHub Pages and served through Cloudflare. Like any web
          server, they receive your IP address and browser details when you visit. We do not use
          analytics or set cookies on this website. The home page loads the Buy Me a Coffee widget,
          so Buy Me a Coffee also receives your IP address and browser details.
        </p>
      ),
    },
    {
      id: 'service-providers',
      heading: 'Service providers',
      body: (
        <>
          <p>These providers handle data on our behalf or when you choose to use them:</p>
          <ul>
            <li>
              <strong>Supabase</strong>: sign-in and storage of HUSH Timer Accounts. Our Supabase
              project is hosted in Seoul, South Korea.
            </li>
            <li>
              <strong>Google</strong>: Firebase Analytics, Firebase Crashlytics and Google Sign-In.
            </li>
            <li>
              <strong>Apple</strong>: Sign in with Apple and the App Store.
            </li>
            <li>
              <strong>World Cube Association</strong>: WCA login.
            </li>
            <li>
              <strong>RevenueCat</strong>: subscription management.
            </li>
            <li>
              <strong>Google Play and the App Store</strong>: payments.
            </li>
            <li>
              <strong>ConfigCat</strong>: remote configuration.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'international-transfers',
      heading: 'International transfers',
      body: (
        <>
          {/* LAWYER-CHECK: confirm each vendor's data processing terms actually include Standard Contractual Clauses (or another valid transfer mechanism) before we name them here. */}
          <p>
            Your data is processed in South Korea, the United States and other countries where these
            providers operate. Where it applies, we rely on the providers' safeguards for these
            transfers, such as Standard Contractual Clauses.
          </p>
        </>
      ),
    },
    {
      id: 'no-ads',
      heading: 'No ads and no selling of data',
      body: (
        <p>
          HUSH Timer shows no ads. We do not sell your personal data, and we do not share it for
          cross-context behavioral advertising. We do not track you across other companies' apps or
          websites.
        </p>
      ),
    },
    {
      id: 'account-deletion',
      heading: 'Deleting your HUSH Timer Account',
      body: (
        <>
          <p>
            You can delete your account in the app under Settings → Profile. You must sign in again
            first. Then:
          </p>
          <ul>
            <li>
              You are signed out on every device, and your account is blocked and then deleted from
              Supabase Auth.
            </li>
            <li>
              Your RevenueCat customer and its purchase history are erased. An active store
              subscription can then be restored to another account on the same store account.
            </li>
            <li>
              If you used Sign in with Apple, we try to revoke its authorization. If that fails, you
              can remove HUSH Timer yourself in your Apple ID settings.
            </li>
            <li>
              We keep a record of the deletion (account ID, status and timestamps) for 7 days after
              it completes, then purge it. Failed steps are retried automatically.
            </li>
          </ul>
          <p>
            Deleting your account does not cancel a subscription. The App Store or Google Play keeps
            billing you until you cancel it there.
          </p>
          <p>
            Data stored on your device, such as Sessions and Solves, stays there until you uninstall
            the app or delete it yourself.
          </p>
          <p>
            You can also ask us to delete your account by emailing <SupportEmail />.
          </p>
        </>
      ),
    },
    {
      id: 'retention',
      heading: 'How long we keep data',
      body: (
        <ul>
          <li>HUSH Timer Account data: until you delete your account.</li>
          <li>Analytics and crash data: according to Google's retention settings for Firebase.</li>
          <li>The deletion record: 7 days after the deletion completes.</li>
          <li>Data on your device: until you uninstall the app or delete it.</li>
        </ul>
      ),
    },
    {
      id: 'gdpr',
      heading: 'Your rights in the EEA and the UK',
      body: (
        <>
          <p>
            Under the GDPR and the UK GDPR, Ricky Hu is the controller of your personal data. We
            rely on these legal bases:
          </p>
          <ul>
            <li>
              <strong>Contract</strong>: to provide your HUSH Timer Account and your purchases.
            </li>
            <li>
              <strong>Legitimate interests</strong>: for crash reports and remote configuration, so
              the app keeps working.
            </li>
            <li>
              {/* LAWYER-CHECK: analytics is on by default (opt-out), so confirm whether legitimate interests is enough or whether EEA/UK users need opt-in consent under GDPR and ePrivacy rules. */}
              <strong>Legitimate interests or consent</strong>: for usage analytics, to understand
              how the app is used. Where the law requires consent, we rely on consent.
            </li>
          </ul>
          <p>You have the right to:</p>
          <ul>
            <li>access your personal data</li>
            <li>correct it</li>
            <li>have it erased</li>
            <li>restrict how we process it</li>
            <li>receive it in a portable format</li>
            <li>object to processing based on legitimate interests</li>
            <li>withdraw consent at any time, without affecting earlier processing</li>
            <li>complain to a data protection supervisory authority</li>
          </ul>
          <p>
            To use these rights, email <SupportEmail />.
          </p>
        </>
      ),
    },
    {
      id: 'california',
      heading: 'Your rights in California',
      body: (
        <>
          <p>
            Under the CCPA, as amended by the CPRA, these are the categories of personal information
            we collect:
          </p>
          <ul>
            <li>
              <strong>Identifiers</strong>: name, email address, HUSH Timer Account ID, WCA ID and
              the installation ID in crash reports.
            </li>
            <li>
              <strong>Commercial information</strong>: purchase and subscription records.
            </li>
            <li>
              <strong>Internet or other electronic network activity</strong>: the in-app events
              described above.
            </li>
            <li>
              <strong>Approximate geolocation</strong>: derived from your IP address.
            </li>
          </ul>
          <p>
            We do not sell or share your personal information. We do not use or disclose sensitive
            personal information.
          </p>
          <p>
            You have the right to know what personal information we collect, use and disclose, to
            delete it, and to correct it. We will not discriminate against you for using these
            rights. To make a request, email <SupportEmail />.
          </p>
        </>
      ),
    },
    {
      id: 'taiwan',
      heading: 'Your rights in Taiwan',
      body: (
        <>
          <p>Under Article 3 of Taiwan's Personal Data Protection Act, you have the right to:</p>
          <ul>
            <li>inquire about and review your personal data</li>
            <li>request a copy of it</li>
            <li>supplement or correct it</li>
            <li>ask us to stop collecting, processing or using it</li>
            <li>ask us to delete it</li>
          </ul>
          <p>
            To use these rights, email <SupportEmail />.
          </p>
        </>
      ),
    },
    {
      id: 'children',
      heading: 'Children',
      body: (
        <p>
          HUSH Timer is not directed to children under 13. We do not knowingly collect personal data
          from children under 13. If you believe a child under 13 has given us personal data, email{' '}
          <SupportEmail /> so we can delete it.
        </p>
      ),
    },
    {
      id: 'security',
      heading: 'Security',
      body: (
        <p>
          We take reasonable measures to protect your personal data. No method of storing or sending
          data is completely secure, so we cannot guarantee its security.
        </p>
      ),
    },
    {
      id: 'changes',
      heading: 'Changes to this policy',
      body: (
        <p>
          When we change this policy, we will announce it in the app or on this website and update
          the "Last updated" date above.
        </p>
      ),
    },
    {
      id: 'contact',
      heading: 'Contact us',
      body: (
        <>
          <p>
            For questions about this policy or your data, email <SupportEmail />.
          </p>
          <SecondaryContacts />
          <p>
            See also our <InternalLink href="/terms-of-use">Terms of Use</InternalLink>.
          </p>
        </>
      ),
    },
  ],
};
