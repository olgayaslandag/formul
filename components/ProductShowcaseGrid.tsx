'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, X } from 'lucide-react';
import {
  PRODUCT_SYSTEMS,
  type ProductCategory,
  type ProductSystem,
} from '@/lib/formul-data';

type FilterValue = 'all' | ProductCategory;

interface ProductShowcaseGridProps {
  variant?: 'home' | 'catalog';
  initialFilter?: FilterValue;
}

export default function ProductShowcaseGrid({
  variant = 'home',
  initialFilter = 'all',
}: ProductShowcaseGridProps) {
  const [filter, setFilter] = useState<FilterValue>(initialFilter);
  const [prevInitialFilter, setPrevInitialFilter] = useState<FilterValue>(initialFilter);
  const [selectedProduct, setSelectedProduct] = useState<ProductSystem | null>(null);

  if (initialFilter !== prevInitialFilter) {
    setPrevInitialFilter(initialFilter);
    setFilter(initialFilter);
  }

  const visibleProducts = PRODUCT_SYSTEMS.filter((item) =>
    filter === 'all' ? true : item.category === filter
  );

  const visualProducts = visibleProducts.filter((p) => Boolean(p.image));
  const engineeringProducts = visibleProducts.filter((p) => !p.image);

  useEffect(() => {
    if (!selectedProduct) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProduct]);

  return (
    <>
      <div className="flex flex-col gap-10">
        {/* Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-light-outline-variant/40 pb-4">
          <div
            role="tablist"
            aria-label="Ürün Kategorileri"
            className="inline-flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                filter === 'all'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              Tüm Sistemler (6)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'water'}
              onClick={() => setFilter('water')}
              className={`px-4 py-2 rounded-lg font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                filter === 'water'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              Temiz &amp; Atık Su
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'heating'}
              onClick={() => setFilter('heating')}
              className={`px-4 py-2 rounded-lg font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                filter === 'heating'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low'
              }`}
            >
              Isıtma &amp; Metal
            </button>
          </div>

          {variant === 'catalog' && (
            <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
              AENOR · TSE · DVGW · CSTB · GOST
            </p>
          )}
        </div>

        {/* Primary Visual Product Series (Borderless Editorial Photo Blocks) */}
        {visualProducts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            {visualProducts.map((product) => {
              const specToneClass =
                product.accentTone === 'tertiary'
                  ? 'text-light-tertiary'
                  : 'text-light-primary';

              return (
                <article
                  key={product.id}
                  className="flex flex-col justify-between gap-4 pb-6 border-b border-light-outline-variant/40"
                >
                  <div className="flex flex-col gap-4">
                    {product.image && (
                      <div className="relative aspect-[4/3] rounded overflow-hidden bg-light-surface-container">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 420px"
                          referrerPolicy="no-referrer"
                          className="object-cover transition-transform duration-300 hover:scale-[1.02]"
                        />
                      </div>
                    )}
                    <div className="flex flex-col gap-2">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className={`font-label text-label-sm tabular-nums ${specToneClass}`}>
                          {product.diameterSpec}
                        </span>
                        <span className="font-label text-label-sm text-light-on-surface-variant">
                          {product.standardTag}
                        </span>
                      </div>
                      <h3 className="font-headline text-title-lg text-light-on-surface">
                        {product.name}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {variant === 'catalog' ? product.detailedDesc : product.shortDesc}
                      </p>
                    </div>
                  </div>

                  <footer className="flex items-center justify-between gap-4 pt-1">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="inline-flex items-center gap-2 text-light-primary font-label text-label-lg hover:underline cursor-pointer"
                    >
                      <span>
                        {variant === 'catalog' ? 'Teknik Föyü Aç' : 'Teknik Föyü İncele'}
                      </span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                    {variant === 'catalog' && (
                      <a
                        href="#teknik-tablo"
                        className="inline-flex items-center gap-1 font-label text-label-sm text-light-on-surface-variant hover:text-light-primary"
                      >
                        <span>Tablo</span>
                        <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </footer>
                </article>
              );
            })}
          </div>
        )}

        {/* Secondary Engineering Series (Clean Editorial Rows without Boxes or Decorative Icons) */}
        {engineeringProducts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
            {engineeringProducts.map((product, index) => {
              const orderNumber = `0${visualProducts.length + index + 1}`;
              return (
                <article
                  key={product.id}
                  className="flex flex-col justify-between gap-4 border-t border-light-outline-variant/40 pt-5"
                >
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-sm text-light-primary tabular-nums">
                        {orderNumber} · {product.diameterSpec}
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant">
                        {product.standardTag}
                      </span>
                    </div>
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      {product.name}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {variant === 'catalog' ? product.detailedDesc : product.shortDesc}
                    </p>
                  </div>
                  <footer>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="inline-flex items-center gap-2 text-light-primary font-label text-label-lg hover:underline cursor-pointer"
                    >
                      <span>{variant === 'catalog' ? 'Teknik Föyü Aç' : 'Detayları Gör'}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Interactive Technical Datasheet Modal */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 bg-light-inverse-surface/85 flex items-center justify-center p-4 lg:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedProduct(null);
          }}
        >
          <div className="bg-light-surface rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-light-surface-container">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-primary uppercase tabular-nums">
                  {selectedProduct.diameterSpec} · {selectedProduct.standardTag}
                </span>
                <h3
                  id="product-modal-title"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  {selectedProduct.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Teknik föyü kapat"
                className="w-10 h-10 rounded-lg bg-light-surface-container-low flex items-center justify-center text-light-on-surface hover:bg-light-surface-container shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant">
              {selectedProduct.detailedDesc}
            </p>

            {/* Technical Spec Table (Clean Hairline Key-Value List) */}
            <div className="flex flex-col gap-2">
              <h4 className="font-label text-label-sm text-light-on-surface uppercase">
                Teknik Parametreler
              </h4>
              <dl className="divide-y divide-light-surface-container border-t border-b border-light-surface-container">
                {selectedProduct.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1"
                  >
                    <dt className="font-label text-label-sm text-light-on-surface-variant">
                      {spec.label}
                    </dt>
                    <dd className="font-headline text-title-md text-light-on-surface tabular-nums">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Applications */}
            <div className="flex flex-col gap-2">
              <h4 className="font-label text-label-sm text-light-on-surface uppercase">
                Önerilen Uygulama Alanları
              </h4>
              <ul className="flex flex-col gap-1.5 text-light-on-surface-variant font-body text-body-md">
                {selectedProduct.applications.map((app) => (
                  <li key={app}>— {app}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3 pt-3 border-t border-light-surface-container">
              <Link
                href="/urun-sistemleri#teknik-tablo"
                onClick={() => setSelectedProduct(null)}
                className="inline-flex items-center justify-center gap-2 bg-light-surface-container-low text-light-on-surface px-4 py-2.5 rounded-lg hover:bg-light-surface-container font-label text-label-lg whitespace-nowrap"
              >
                <span>Tüm Çap Tablosu</span>
              </Link>
              <Link
                href="/bayi#bayilerimiz"
                onClick={() => setSelectedProduct(null)}
                className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-5 py-2.5 rounded-lg hover:bg-light-primary-container font-label text-label-lg whitespace-nowrap"
              >
                <span>Yetkili Bayi &amp; Tedarik Ağı</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
