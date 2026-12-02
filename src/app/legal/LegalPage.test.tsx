import { describe, expect, mock, test } from 'bun:test';
import { createElement } from 'react';
import type { ImgHTMLAttributes } from 'react';
import { renderToStaticMarkup } from 'react-dom/server.node';

mock.module('next/image', () => ({
  default: (props: ImgHTMLAttributes<HTMLImageElement>) => createElement('img', props),
}));

const { default: PrivacyPolicyPage } = await import('../privacy-policy/page');
const { default: TermsOfUsePage } = await import('../terms-of-use/page');

const pages = [
  {
    name: 'Privacy Policy',
    Page: PrivacyPolicyPage,
    otherHref: '/terms-of-use',
    facts: ['support@hushtimer.app', 'Seoul', 'RevenueCat', 'Crashlytics', 'ConfigCat'],
  },
  {
    name: 'Terms of Use',
    Page: TermsOfUsePage,
    otherHref: '/privacy-policy',
    facts: ['support@hushtimer.app', 'Taipei District Court', 'third-party beneficiar'],
  },
];

describe.each(pages)('$name', ({ Page, otherHref, facts }) => {
  const html = renderToStaticMarkup(<Page />);

  test('every contents link points to a section on the page', () => {
    const anchors = Array.from(html.matchAll(/href="#([^"]+)"/g), (match) => match[1]);

    expect(anchors.length).toBeGreaterThan(0);
    for (const anchor of anchors) {
      expect(html).toContain(`id="${anchor}"`);
    }
  });

  test('links to the other legal document', () => {
    expect(html).toContain(`href="${otherHref}"`);
  });

  test('states the key facts and never mentions a desktop app', () => {
    for (const fact of facts) {
      expect(html).toContain(fact);
    }
    expect(html.toLowerCase()).not.toContain('desktop');
  });
});
