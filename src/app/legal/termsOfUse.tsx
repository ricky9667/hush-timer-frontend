import {
  ExternalLink,
  InternalLink,
  SecondaryContacts,
  SupportEmail,
  type LegalDocument,
} from './LegalPage';

export const termsOfUse: LegalDocument = {
  title: 'Terms of Use',
  lastUpdated: 'December 2, 2026',
  intro: (
    <p>
      These terms are an agreement between you and us about using the HUSH Timer app for Android and
      iOS and your HUSH Timer Account. "HushTimer" refers to the same service. Please read them
      together with our <InternalLink href="/privacy-policy">Privacy Policy</InternalLink>.
    </p>
  ),
  sections: [
    {
      id: 'acceptance',
      heading: 'Accepting these terms',
      body: (
        <>
          <p>
            HUSH Timer is operated by Ricky Hu, an individual developer based in Taiwan ("we",
            "us"). You can reach us at <SupportEmail />.
          </p>
          <p>
            By installing or using HUSH Timer, you agree to these terms. If you do not agree, do not
            use the app.
          </p>
        </>
      ),
    },
    {
      id: 'age',
      heading: 'Age requirements',
      body: (
        <p>
          You must be at least 13 years old to use HUSH Timer. If you are under the age of majority
          where you live, you need a parent or guardian's consent to use the app, including to make
          purchases.
        </p>
      ),
    },
    {
      id: 'license',
      heading: 'Your license to use HUSH Timer',
      body: (
        <p>
          We give you a personal, non-commercial, revocable, non-transferable license to use HUSH
          Timer.
        </p>
      ),
    },
    {
      id: 'hush-timer-account',
      heading: 'HUSH Timer Account',
      body: (
        <ul>
          <li>A HUSH Timer Account is optional. You need one only for Pro.</li>
          <li>Keep your login secure.</li>
          <li>
            Each login, such as a particular Google account, can be connected to only one HUSH Timer
            Account.
          </li>
        </ul>
      ),
    },
    {
      id: 'acceptable-use',
      heading: 'Acceptable use',
      body: (
        <>
          <p>When you use HUSH Timer, you must not:</p>
          <ul>
            <li>commit fraud</li>
            <li>abuse Pro Free Trials or Pro Redeem Codes</li>
            <li>reverse engineer the app, beyond what the law allows</li>
            <li>attack or overload our backend</li>
            <li>circumvent the limits that Pro unlocks</li>
          </ul>
        </>
      ),
    },
    {
      id: 'pro',
      heading: 'Pro subscriptions',
      body: (
        <>
          <ul>
            <li>Pro requires a HUSH Timer Account.</li>
            <li>
              Pro Subscription Monthly and Pro Subscription Yearly renew automatically through the
              App Store or Google Play until you cancel. Prices are shown in the store.
            </li>
            <li>
              A Pro Free Trial lasts one month. The store decides whether you are eligible. It
              converts to a paid subscription unless you cancel before it ends.
            </li>
            <li>
              Pro Redeem Codes are issued for one store and work only on that store's platform.
            </li>
            <li>
              Use Restore Purchases in the app to restore an active subscription bought with your
              current App Store or Google Play account.
            </li>
          </ul>
          <h3>Billing, cancellation and refunds</h3>
          <p>
            Apple or Google handles billing, cancellation and refunds under their own policies. We
            do not issue refunds ourselves. To request a refund, follow{' '}
            <ExternalLink href="https://support.apple.com/en-us/118223">
              Apple's refund instructions
            </ExternalLink>{' '}
            or{' '}
            <ExternalLink href="https://support.google.com/googleplay/answer/2479637">
              Google Play's refund instructions
            </ExternalLink>
            .
          </p>
          <p>
            Deleting your HUSH Timer Account does not cancel your subscription. Cancel it in the App
            Store or Google Play.
          </p>
        </>
      ),
    },
    {
      id: 'pro-features',
      heading: 'What Pro includes',
      body: (
        <>
          <p>Pro currently includes:</p>
          <ul>
            <li>
              <strong>Unlimited Solves:</strong> a Session can hold more than 50 Solves.
            </li>
            <li>
              <strong>Multiple Sessions:</strong> create, switch between, edit and reorder Sessions.
            </li>
            <li>
              <strong>Custom Timer Stats:</strong> choose which statistics are shown for each
              player, and in what order.
            </li>
            <li>
              <strong>Time Handicap:</strong> add a fixed number of seconds to a player's result
              when scoring a Solve.
            </li>
            <li>
              <strong>Session Emoji:</strong> pick an emoji that identifies a Session.
            </li>
          </ul>
          {/* LAWYER-CHECK: EU consumer law (Digital Content Directive, Art. 19) limits changing paid digital content mid-term; confirm this clause and the "notified in advance" exception are enforceable. */}
          <p>
            What Pro includes may change, and so may the 50-Solve limit of the free version. If you
            have paid for Pro, you keep what you paid for until the end of your current paid period,
            unless we tell you about a change in advance.
          </p>
        </>
      ),
    },
    {
      id: 'termination',
      heading: 'Suspension and termination',
      body: (
        <>
          <p>
            We may suspend or terminate your access to HUSH Timer or your HUSH Timer Account if you
            breach these terms or abuse the service.
          </p>
          <p>
            You can stop using HUSH Timer at any time. You can delete your HUSH Timer Account in the
            app under Settings → Profile.
          </p>
        </>
      ),
    },
    {
      id: 'third-party-services',
      heading: 'Third-party services and links',
      body: (
        <p>
          HUSH Timer and this website use or link to services run by others, such as Google, Apple,
          the World Cube Association, Buy Me a Coffee, Discord and Instagram. Their own terms govern
          your use of them.
        </p>
      ),
    },
    {
      id: 'disclaimer',
      heading: 'Disclaimer of warranties',
      body: (
        <p>
          HUSH Timer is provided "as is" and "as available", without warranties of any kind, to the
          extent the law allows.
        </p>
      ),
    },
    {
      id: 'limitation-of-liability',
      heading: 'Limitation of liability',
      body: (
        <>
          {/* LAWYER-CHECK: a USD 0 cap for free users may be unenforceable or unconscionable in some jurisdictions; consider a small fixed floor. */}
          <p>
            To the extent the law allows, our total liability to you for any claim is limited to the
            amount you paid for Pro in the 12 months before the claim. If you have not paid
            anything, our liability is limited to USD 0.
          </p>
          <p>
            Some consumer laws do not allow these limits. Where that is the case, they do not apply
            to you.
          </p>
        </>
      ),
    },
    {
      id: 'governing-law',
      heading: 'Governing law and disputes',
      body: (
        <p>
          These terms are governed by the laws of Taiwan. The Taiwan Taipei District Court has
          jurisdiction over disputes. If you are a consumer, you keep the mandatory protections of
          the laws of the country where you live.
        </p>
      ),
    },
    {
      id: 'app-store',
      heading: 'Additional terms for the App Store',
      body: (
        <>
          <p>If you downloaded HUSH Timer from the Apple App Store, these terms also apply:</p>
          <ul>
            <li>
              This agreement is between you and us, not Apple. Apple is not responsible for HUSH
              Timer or its content.
            </li>
            <li>
              Your license is limited to using HUSH Timer on Apple-branded devices that you own or
              control, as permitted by the Usage Rules in Apple's terms of service.
            </li>
            <li>Apple has no obligation to provide maintenance or support for HUSH Timer.</li>
            <li>
              If HUSH Timer fails to meet any applicable warranty, you may notify Apple, and Apple
              will refund the purchase price of the app, if any. To the extent the law allows, Apple
              has no other warranty obligation for HUSH Timer.
            </li>
            <li>
              We, not Apple, are responsible for any claims about HUSH Timer, including product
              liability claims, claims that the app fails to meet legal or regulatory requirements,
              and claims under consumer protection or similar laws.
            </li>
            <li>
              If someone claims that HUSH Timer or your use of it infringes their intellectual
              property rights, we, not Apple, are responsible for investigating, defending, settling
              and resolving that claim.
            </li>
            <li>
              You confirm that you are not located in a country subject to a US Government embargo
              or designated by the US Government as a "terrorist supporting" country, and that you
              are not on any US Government list of prohibited or restricted parties.
            </li>
            <li>
              {/* LAWYER-CHECK: Apple's minimum EULA terms ask for the developer's address; we list email only by decision. Confirm email-only contact is acceptable. */}
              Questions, complaints or claims about HUSH Timer go to Ricky Hu at <SupportEmail />.
            </li>
            <li>
              You must comply with any third-party terms that apply when you use HUSH Timer, such as
              your mobile data service agreement.
            </li>
            <li>
              Apple and its subsidiaries are third-party beneficiaries of these terms. Once you
              accept these terms, Apple has the right to enforce them against you as a third-party
              beneficiary.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: 'changes',
      heading: 'Changes to these terms',
      body: (
        <p>
          When we change these terms, we will announce it in the app or on this website and update
          the "Last updated" date above. If you keep using HUSH Timer after a change, you accept the
          new terms.
        </p>
      ),
    },
    {
      id: 'contact',
      heading: 'Contact us',
      body: (
        <>
          <p>
            For questions about these terms, email <SupportEmail />.
          </p>
          <SecondaryContacts />
          <p>
            See also our <InternalLink href="/privacy-policy">Privacy Policy</InternalLink>.
          </p>
        </>
      ),
    },
  ],
};
