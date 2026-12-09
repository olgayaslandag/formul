'use client';

import { useSearchParams } from 'next/navigation';
import ProductShowcaseGrid from '@/components/ProductShowcaseGrid';
import QuoteRequestForm from '@/components/QuoteRequestForm';
import type { ProductCategory } from '@/lib/formul-data';

export function CatalogShowcaseWithParams() {
  const searchParams = useSearchParams();
  const rawCat = searchParams.get('cat');
  const initialFilter: 'all' | ProductCategory =
    rawCat === 'water' || rawCat === 'heating' ? rawCat : 'all';

  return <ProductShowcaseGrid variant="catalog" initialFilter={initialFilter} />;
}

export function ContactFormWithParams() {
  const searchParams = useSearchParams();
  const productParam = searchParams.get('product') ?? undefined;

  return (
    <QuoteRequestForm
      key={productParam ?? 'default'}
      variant="contact"
      defaultProduct={productParam}
    />
  );
}
