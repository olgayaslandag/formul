import { Suspense } from 'react';
import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import QuoteRequestForm from '@/components/QuoteRequestForm';
import { ContactFormWithParams } from '@/components/StaticQueryClients';
import { FACTORY_LOCATIONS } from '@/lib/formul-data';

export const metadata: Metadata = {
  title: 'İletişim & B2B Bayi Portalı — Formül Plastik A.Ş.',
  description:
    'İstanbul Genel Merkez ve Tekirdağ Veliköy / Gaziosmanpaşa OSB fabrikaları iletişim bilgileri, B2B bayi üyeliği ve kurumsal iletişim kanalları.',
};

export default function ContactPage() {

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Contact Hero */}
        <section className="bg-light-inverse-surface text-light-inverse-on-surface py-12 lg:py-16">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 flex flex-col gap-4">
              <span className="font-label text-label-sm text-light-inverse-primary uppercase">
                İSTANBUL GENEL MERKEZ &amp; TEKİRDAĞ OSB
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance">
                Satış, İhracat ve B2B Bayi İletişimi
              </h1>
              <p className="font-body text-body-md lg:text-body-lg text-light-inverse-on-surface max-w-2xl text-pretty">
                Yurt içi proje teklifleri, 90+ ülkeye ihracat operasyonları, numune talepleri ve
                bayilik başvuruları için İstanbul merkezimiz veya Çerkezköy fabrikalarımızla
                iletişime geçin.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="border-t border-light-inverse-primary/60 pt-4 w-full max-w-xs flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-inverse-primary">
                  MERKEZ &amp; FABRİKA HATTI
                </span>
                <p className="font-headline text-title-lg text-light-on-primary tabular-nums">
                  +90 212 876 12 60
                </p>
                <p className="font-body text-body-md text-light-inverse-on-surface tabular-nums">
                  +90 282 746 15 60 · satis@formul.com.tr
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Locations Directory (Hairline Columns, No Boxes) */}
        <section id="lokasyonlar" className="py-14 lg:py-20 bg-light-surface">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 flex flex-col gap-10">
            <div>
              <span className="font-label text-label-sm text-light-primary uppercase">
                MERKEZ &amp; ÜRETİM TESİSLERİ
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-1">
                Lokasyonlarımız
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">
              {FACTORY_LOCATIONS.map((loc) => {
                const isTertiary = loc.accentTone === 'tertiary';
                return (
                  <article
                    key={loc.id}
                    className="border-t border-light-outline-variant/50 pt-5 flex flex-col justify-between gap-5"
                  >
                    <div className="flex flex-col gap-2">
                      <span
                        className={`font-label text-label-sm uppercase ${
                          isTertiary ? 'text-light-tertiary' : 'text-light-primary'
                        }`}
                      >
                        {loc.tag}
                      </span>
                      <h3 className="font-headline text-title-md text-light-on-surface">
                        {loc.name}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {loc.address}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <a
                        href={`tel:${loc.phone.replace(/\s+/g, '')}`}
                        className="font-label text-label-sm text-light-on-surface hover:text-light-primary tabular-nums"
                      >
                        Tel: {loc.phone}
                      </a>
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        Faks: {loc.fax}
                      </span>
                      <a
                        href={`mailto:${loc.email}`}
                        className="font-label text-label-sm text-light-primary hover:underline break-all"
                      >
                        {loc.email}
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Corporate, Dealer & Export Contact Form */}
        <section id="teklif-formu" className="py-14 lg:py-20 bg-light-surface-container-low">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="font-label text-label-sm text-light-primary uppercase">
                BAYİLİK, YATIRIMCI &amp; İHRACAT
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                Doğrudan İlgili Birimimize Ulaşın
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Yurt içi bayilik başvuruları, ihracat bölge iş birlikleri, yatırımcı ilişkileri
                veya insan kaynakları talepleriniz için formu doldurabilirsiniz.
              </p>
            </div>

            <div className="lg:col-span-7">
              <Suspense fallback={<QuoteRequestForm variant="contact" />}>
                <ContactFormWithParams />
              </Suspense>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
