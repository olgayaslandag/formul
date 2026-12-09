import { Suspense } from 'react';
import type { Metadata } from 'next';
import Image from 'next/image';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import ProductShowcaseGrid from '@/components/ProductShowcaseGrid';
import { CatalogShowcaseWithParams } from '@/components/StaticQueryClients';
import B2BCtaBand from '@/components/B2BCtaBand';
import { HERO_SLIDES, TECH_SPEC_ROWS } from '@/lib/formul-data';

export const metadata: Metadata = {
  title: 'Ürün Sistemleri ve Teknik Föyler — Formül Plastik A.Ş.',
  description:
    'Veliköy ve Çerkezköy OSB tesislerinde üretilen PP-R, Aqua Silent, PE-RT, PVC ve MS58 pirinç kollektör sistemlerinin çap, basınç ve standart tabloları.',
};

export default function ProductSystemsPage() {
  const heroBg = HERO_SLIDES[1].image;

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Subpage Hero Banner */}
        <section className="relative bg-light-inverse-surface text-light-inverse-on-surface overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src={heroBg}
              alt="Formül PP-R ve Aqua Silent Ürün Sistemleri"
              fill
              priority
              sizes="100vw"
              referrerPolicy="no-referrer"
              className="object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-light-inverse-surface via-light-inverse-surface/90 to-light-inverse-surface/60" />
          </div>

          <div className="relative z-10 max-w-[1360px] mx-auto px-4 lg:px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 flex flex-col gap-4">
              <span className="font-label text-label-sm text-light-inverse-primary uppercase tabular-nums">
                ÜRÜN KATALOĞU · 6 ANA TESİSAT GRUBU
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance">
                Sıhhi, Akustik ve Isıtma Tesisat Sistemleri
              </h1>
              <p className="font-body text-body-md lg:text-body-lg text-light-inverse-on-surface max-w-2xl text-pretty">
                Veliköy ve Çerkezköy OSB tesislerimizde ürettiğimiz PP-R, Aqua Silent, PE-RT, PVC ve
                pirinç kollektör gruplarının çap, basınç sınıfı ve standart tablolarını inceleyin.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="border-t border-light-inverse-primary/60 pt-4 w-full max-w-xs flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-inverse-primary">
                  SIFIR SIZDIRMAZLIK
                </span>
                <p className="font-headline text-title-lg text-light-on-primary">
                  Kendi Kalıbında Üretim
                </p>
                <p className="font-body text-body-md text-light-inverse-on-surface">
                  Çok gözlü enjeksiyon kalıpları ve CNC işlenmiş MS58 pirinç insertler
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Filter & Product Grid */}
        <section id="urun-katalog" className="py-14 lg:py-20 bg-light-surface">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6">
            <Suspense fallback={<ProductShowcaseGrid variant="catalog" initialFilter="all" />}>
              <CatalogShowcaseWithParams />
            </Suspense>
          </div>
        </section>

        {/* Technical Specification Table */}
        <section id="teknik-tablo" className="py-14 lg:py-20 bg-light-surface-container-low">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 flex flex-col gap-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="font-label text-label-sm text-light-primary uppercase">
                  MÜHENDİSLİK VERİLERİ
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-1">
                  Öne Çıkan Çap ve Basınç Tablosu
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                Proje metraj ve şartname hesaplarınızda referans alabileceğiniz standart üretim
                ölçüleri.
              </p>
            </div>

            {/* Desktop Table */}
            <div className="hidden md:block bg-light-surface rounded overflow-x-auto border border-light-outline-variant/40">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-light-surface-container-high text-light-on-surface">
                    <th className="py-3.5 px-5 font-label text-label-sm uppercase">Sistem / Seri</th>
                    <th className="py-3.5 px-5 font-label text-label-sm uppercase">
                      Dış Çap (mm)
                    </th>
                    <th className="py-3.5 px-5 font-label text-label-sm uppercase">
                      Et Kalınlığı (mm)
                    </th>
                    <th className="py-3.5 px-5 font-label text-label-sm uppercase">
                      Basınç / Akustik
                    </th>
                    <th className="py-3.5 px-5 font-label text-label-sm uppercase">Standart</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-surface-container-high">
                  {TECH_SPEC_ROWS.map((row) => (
                    <tr
                      key={row.system}
                      className="hover:bg-light-surface-container-low/60 transition-colors"
                    >
                      <td className="py-3.5 px-5 font-headline text-title-md text-light-on-surface">
                        {row.system}
                      </td>
                      <td className="py-3.5 px-5 font-body text-body-md text-light-on-surface-variant tabular-nums">
                        {row.outerDiameter}
                      </td>
                      <td className="py-3.5 px-5 font-body text-body-md text-light-on-surface-variant tabular-nums">
                        {row.wallThickness}
                      </td>
                      <td
                        className={`py-3.5 px-5 font-label text-label-sm tabular-nums ${
                          row.tone === 'tertiary' ? 'text-light-tertiary' : 'text-light-primary'
                        }`}
                      >
                        {row.pressureOrAcoustic}
                      </td>
                      <td className="py-3.5 px-5 font-body text-body-md text-light-on-surface-variant">
                        {row.standard}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Hairline Spec List */}
            <div className="divide-y divide-light-outline-variant/40 border-t border-b border-light-outline-variant/40 md:hidden">
              {TECH_SPEC_ROWS.map((row) => (
                <div key={row.system} className="py-4 flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-headline text-title-md text-light-on-surface">
                      {row.system}
                    </span>
                    <span
                      className={`font-label text-label-sm tabular-nums whitespace-nowrap ${
                        row.tone === 'tertiary' ? 'text-light-tertiary' : 'text-light-primary'
                      }`}
                    >
                      {row.pressureOrAcoustic}
                    </span>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                    Çap: {row.outerDiameter} · Et: {row.wallThickness} · {row.standard}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <B2BCtaBand ctaLabel="Yetkili Bayiler & Bayi Üyeliği" ctaHref="/bayi#bayilerimiz" />
      </main>

      <SiteFooter />
    </div>
  );
}
