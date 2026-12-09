import type { Metadata } from 'next';
import Image from 'next/image';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import B2BCtaBand from '@/components/B2BCtaBand';
import {
  CAREER_AREAS,
  CERTIFICATIONS,
  FACTORY_CAMPUS_IMAGE,
  FACTORY_LOCATIONS,
} from '@/lib/formul-data';

export const metadata: Metadata = {
  title: 'Kurumsal, Üretim, İhracat ve Kalite — Formül Plastik A.Ş.',
  description:
    '1992 yılından bugüne Veliköy ve Çerkezköy OSB tesislerinde 3 entegre fabrika ile 90+ ülkeye ihracat yapan Formül Plastik üretim, ihracat ve kalite belgeleri.',
};

export default function CorporatePage() {
  const factories = FACTORY_LOCATIONS.filter((loc) => loc.id !== 'istanbul-hq');

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Corporate Hero */}
        <section
          id="hakkimizda"
          className="relative bg-light-inverse-surface text-light-inverse-on-surface overflow-hidden"
        >
          <div className="absolute inset-0 z-0">
            <Image
              src={FACTORY_CAMPUS_IMAGE}
              alt="Formül Plastik Veliköy ve Çerkezköy Fabrika Kampüsü"
              fill
              priority
              sizes="100vw"
              referrerPolicy="no-referrer"
              className="object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-light-inverse-surface via-light-inverse-surface/90 to-light-inverse-surface/65" />
          </div>

          <div className="relative z-10 max-w-[1360px] mx-auto px-4 lg:px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 flex flex-col gap-4">
              <span className="font-label text-label-sm text-light-inverse-primary uppercase tabular-nums">
                1992&apos;DEN BUGÜNE · ENTEGRE SANAYİ
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance">
                Kalıp Atölyesinden Küresel İhracat Liderliğine
              </h1>
              <p className="font-body text-body-md lg:text-body-lg text-light-inverse-on-surface max-w-2xl text-pretty">
                1992 yılında kendi kalıp atölyemizle başladığımız yolculukta bugün Tekirdağ Veliköy
                ve Çerkezköy OSB&apos;de yer alan 3 entegre fabrikamızla 90&apos;dan fazla ülkeye
                üretim yapıyoruz.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="border-t border-light-inverse-primary/60 pt-4 w-full max-w-xs flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-inverse-primary">
                  AEO STATÜSÜ
                </span>
                <p className="font-headline text-title-lg text-light-on-primary">
                  Yetkilendirilmiş Yükümlü
                </p>
                <p className="font-body text-body-md text-light-inverse-on-surface">
                  Fabrikadan doğrudan gümrük sınırına hızlı ihracat ve ithalat sevkiyatı
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Integrated OSB Factories (Numbered Editorial Columns, No Boxes/Icons) */}
        <section id="tesisler" className="py-14 lg:py-20 bg-light-surface">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="font-label text-label-sm text-light-primary uppercase">
                  ÜRETİM KAMPÜSLERİ
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-1">
                  Tekirdağ OSB&apos;de 3 Entegre Fabrika
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                Plastik boru, PVC atık su ve metal kollektör/vana hatlarımız yüksek otomasyonla
                kesintisiz çalışır.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
              {factories.map((factory, idx) => {
                const isTertiary = factory.accentTone === 'tertiary';
                return (
                  <article
                    key={factory.id}
                    className="border-t border-light-outline-variant/50 pt-6 flex flex-col justify-between gap-5"
                  >
                    <div className="flex flex-col gap-2.5">
                      <span
                        className={`font-label text-label-sm tabular-nums ${
                          isTertiary ? 'text-light-tertiary' : 'text-light-primary'
                        }`}
                      >
                        0{idx + 1} · {factory.tag}
                      </span>
                      <h3 className="font-headline text-title-lg text-light-on-surface">
                        {factory.name}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {factory.description}
                      </p>
                    </div>
                    <p
                      className={`font-label text-label-sm ${
                        isTertiary ? 'text-light-tertiary' : 'text-light-primary'
                      }`}
                    >
                      {factory.address}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Global Export & AEO Section (Divided Editorial Metrics, No Boxes/Icons) */}
        <section
          id="ihracat"
          className="py-14 lg:py-20 bg-light-inverse-surface text-light-inverse-on-surface"
        >
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 flex flex-col gap-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/15 pb-6">
              <div>
                <span className="font-label text-label-sm text-light-inverse-primary uppercase">
                  KÜRESEL İHRACAT AĞI
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-primary mt-1">
                  90+ Ülkeye Kesintisiz Tesisat İhracatı
                </h2>
              </div>
              <p className="font-body text-body-md text-light-inverse-on-surface max-w-md">
                Avrupa, Orta Doğu, Afrika ve Avrasya pazarlarına AEO hızlı gümrükleme avantajıyla
                fabrikadan doğrudan sevkiyat gerçekleştiriyoruz.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 md:divide-x divide-white/15">
              <div className="md:pr-8 flex flex-col gap-2">
                <p className="font-display text-display-md text-light-inverse-primary tabular-nums">
                  %46
                </p>
                <h3 className="font-headline text-title-lg text-light-on-primary">
                  İhracat Gelir Payı
                </h3>
                <p className="font-body text-body-md text-light-inverse-on-surface">
                  Toplam ciromuzun %46&apos;sını 4 kıtada 90&apos;dan fazla ülkeye gerçekleştirdiğimiz
                  boru ve ek parça ihracatı oluşturur.
                </p>
              </div>

              <div className="md:px-8 border-t md:border-t-0 border-white/15 pt-6 md:pt-0 flex flex-col gap-2">
                <p className="font-display text-display-md text-light-inverse-primary">
                  Türkiye 2.si
                </p>
                <h3 className="font-headline text-title-lg text-light-on-primary">
                  İSİB 2025 İhracat Ödülü
                </h3>
                <p className="font-body text-body-md text-light-inverse-on-surface">
                  Plastik boru ve bağlantı elemanları ihracatı kategorisinde Türkiye ikincisi ve
                  TİM İlk 1000 İhracatçı listesi üyesi.
                </p>
              </div>

              <div className="md:pl-8 border-t md:border-t-0 border-white/15 pt-6 md:pt-0 flex flex-col gap-2">
                <p className="font-display text-display-md text-light-inverse-primary">
                  AEO
                </p>
                <h3 className="font-headline text-title-lg text-light-on-primary">
                  Yerinde Gümrükleme
                </h3>
                <p className="font-body text-body-md text-light-inverse-on-surface">
                  Yetkilendirilmiş Yükümlü Sertifikası ile Çerkezköy fabrikalarımızdan doğrudan
                  sınır kapılarına hızlı ihracat lojistiği.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Quality & Certifications Detail (Hairline Grid, No Boxes) */}
        <section id="kalite" className="py-14 lg:py-20 bg-light-surface-container-low">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="font-label text-label-sm text-light-primary uppercase">
                  AKREDİTASYON &amp; AR-GE
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-1">
                  Uluslararası Kalite &amp; Yönetim Belgeleri
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                AR-GE laboratuvarlarımızda hidrostatik basınç, darbe ve akustik testlerden geçen
                ürünlerimiz küresel onaylara sahiptir.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.code}
                  className="bg-light-surface rounded-lg p-5 shadow-xs flex flex-col gap-1.5"
                >
                  <span className="font-headline text-title-md text-light-on-surface">
                    {cert.fullTitle}
                  </span>
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    {cert.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Career & Human Resources Section */}
        <section id="kariyer" className="py-14 lg:py-20 bg-light-surface">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="font-label text-label-sm text-light-primary uppercase">
                  İNSAN KAYNAKLARI &amp; KARİYER
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-1">
                  Üretim ve Mühendislik Kadromuza Katılın
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                Veliköy OSB, Gaziosmanpaşa OSB ve İstanbul Merkez ofisimizde sürekli gelişen
                üretim teknolojilerine yön veren ekiplerle çalışın.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {CAREER_AREAS.map((area) => (
                <article
                  key={area.num}
                  className="border-t border-light-outline-variant/50 pt-5 flex flex-col gap-2"
                >
                  <span className="font-label text-label-sm text-light-primary tabular-nums">
                    {area.num}
                  </span>
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    {area.department}
                  </h3>
                  <p className="font-label text-label-sm text-light-on-surface-variant">
                    {area.location}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {area.roles}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Investor Relations Band */}
        <B2BCtaBand
          id="yatirimci"
          title="Yatırımcı İlişkileri (BIST: FRMPL) & Kurumsal Yönetim"
          description="160.000.000 TL ödenmiş sermaye, finansal raporlar, faaliyet raporları ve KAP açıklamaları için Yatırımcı İlişkileri merkezimizi inceleyin."
          ctaLabel="Yatırımcı İlişkileri Merkezi"
          ctaHref="/yatirimci-iliskileri"
        />
      </main>

      <SiteFooter />
    </div>
  );
}
