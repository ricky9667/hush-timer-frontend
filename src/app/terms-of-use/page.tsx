import type { Metadata } from 'next';
import { LegalPage } from '../legal/LegalPage';
import { termsOfUse } from '../legal/termsOfUse';

export const metadata: Metadata = {
  title: 'HUSH Timer - Terms of Use',
  description: 'Terms of Use for HUSH Timer',
};

export default function TermsOfUsePage() {
  return <LegalPage document={termsOfUse} />;
}
