'use client';

import Link from 'next/link';
import type { ComponentType, SVGProps } from 'react';
import { usePathname } from 'next/navigation';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';

type LegalLinkProps = {
  href: string;
  label: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

export function LegalLink({ href, label, Icon }: LegalLinkProps) {
  const pathname = usePathname();

  return (
    <Tooltip
      onOpenChange={(open, eventDetails) => {
        if (open && eventDetails.reason !== 'trigger-hover') {
          eventDetails.cancel();
        }
      }}
    >
      <TooltipTrigger
        render={
          <Link
            href={href}
            aria-label={label}
            aria-current={pathname === href ? 'page' : undefined}
            className="border-border hover:bg-accent focus-visible:ring-ring inline-flex size-10 items-center justify-center rounded-full border transition-[transform,background-color] duration-200 hover:-translate-y-px focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transform-none motion-reduce:transition-none"
          />
        }
      >
        <Icon className="size-[19px]" />
      </TooltipTrigger>
      <TooltipContent side="bottom">
        <p>{label}</p>
      </TooltipContent>
    </Tooltip>
  );
}
