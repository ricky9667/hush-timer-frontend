import type { Metadata } from 'next';
import { LegalPage } from '../legal/LegalPage';
import { privacyPolicy } from '../legal/privacyPolicy';

export const metadata: Metadata = {
  title: 'HUSH Timer - Privacy Policy',
  description: 'Privacy Policy for HUSH Timer',
};

export default function PrivacyPolicyPage() {
  return <LegalPage document={privacyPolicy} />;
}
