import type { Metadata } from 'next';
import { JsonLd } from '@/components/json-ld';
import { HomePage } from '@/features/home';
import { homeGraph } from './structured-data';

export const metadata: Metadata = { alternates: { canonical: '/' } };

export default function Page() {
  return (
    <>
      <JsonLd data={homeGraph} />
      <HomePage />
    </>
  );
}
