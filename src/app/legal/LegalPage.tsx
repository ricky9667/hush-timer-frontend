import Link from 'next/link';
import type { ReactNode } from 'react';
import { Footer } from '@/components/ui/Footer';

export type LegalSection = {
  id: string;
  heading: string;
  body: ReactNode;
};

export type LegalDocument = {
  title: string;
  lastUpdated: string;
  intro: ReactNode;
  sections: readonly LegalSection[];
};

const proseClassName =
  '[&_h3]:mt-6 [&_h3]:mb-3 [&_h3]:text-xl [&_h3]:font-medium [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6';

const linkClassName = 'text-primary underline-offset-2 hover:underline';

export function LegalPage({ document }: { document: LegalDocument }) {
  const { title, lastUpdated, intro, sections } = document;

  return (
    <>
      <main className="text-foreground mx-auto max-w-4xl px-4 py-8 leading-relaxed">
        <h1 className="mb-4 text-3xl font-bold">{title}</h1>
        <p className="text-muted-foreground mb-6 italic">Last updated: {lastUpdated}</p>
        <div className={proseClassName}>{intro}</div>

        <nav
          aria-labelledby="contents-heading"
          className="border-border my-8 rounded-lg border p-6"
        >
          <h2 id="contents-heading" className="mb-3 text-lg font-semibold">
            Contents
          </h2>
          <ol className="list-decimal space-y-1 pl-6">
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className={linkClassName}>
                  {section.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {sections.map((section, index) => (
          <section key={section.id} id={section.id} className="scroll-mt-24">
            <h2 className="mt-8 mb-4 text-2xl font-semibold">
              {index + 1}. {section.heading}
            </h2>
            <div className={proseClassName}>{section.body}</div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}

export function SupportEmail() {
  return (
    <a href="mailto:support@hushtimer.app" className={linkClassName}>
      support@hushtimer.app
    </a>
  );
}

export function SecondaryContacts() {
  return (
    <p>
      If you don't hear back by email, you can also reach us on{' '}
      <ExternalLink href="https://discord.gg/GjfMKprt7q">Discord</ExternalLink> or{' '}
      <ExternalLink href="https://instagram.com/hush_cubing_apps">Instagram</ExternalLink>. Please
      don't post personal data in public channels. Send privacy and account requests by email.
    </p>
  );
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClassName}>
      {children}
    </a>
  );
}

export function InternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={linkClassName}>
      {children}
    </Link>
  );
}
