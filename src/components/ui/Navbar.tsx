'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { MouseEvent } from 'react';
import { usePathname } from 'next/navigation';
import { LegalLink } from '@/components/LegalLink';
import { PrivacyPolicyIcon, TermsOfUseIcon } from '@/components/icons';
import { ThemeToggle } from '@/components/ThemeToggle';

const legalLinks = [
  { href: '/privacy-policy', label: 'Privacy Policy', Icon: PrivacyPolicyIcon },
  { href: '/terms-of-use', label: 'Terms of Use', Icon: TermsOfUseIcon },
] as const;

export function Navbar() {
  const pathname = usePathname();

  const handleHomeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== '/') return;

    event.preventDefault();
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <header className="border-border bg-background/85 sticky top-0 z-20 h-16 border-b backdrop-blur-[14px] max-sm:h-[58px]">
      <div className="mx-auto flex h-full max-w-[1180px] items-center justify-between px-6 max-sm:px-4">
        <Link
          href="/"
          onClick={handleHomeClick}
          aria-label="HUSH Timer home"
          className="focus-visible:ring-ring flex items-center gap-2.5 rounded-md focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          <Image src="/logo.png" alt="" width={34} height={34} className="rounded-md" priority />
          <span className="font-rubik text-xl font-semibold max-sm:hidden">HUSH Timer</span>
        </Link>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {legalLinks.map((link) => (
            <LegalLink key={link.href} {...link} />
          ))}
        </div>
      </div>
    </header>
  );
}
