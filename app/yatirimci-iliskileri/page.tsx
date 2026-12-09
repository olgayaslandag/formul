import type { Metadata } from 'next';
import Link from 'next/link';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import B2BCtaBand from '@/components/B2BCtaBand';
import { INVESTOR_REPORTS, KAP_DISCLOSURES } from '@/lib/formul-data';

export const metadata: Metadata = {
  title: 'Yatırımcı İlişkileri (BIST: FRMPL) — Formül Plastik ve Metal Sanayi A.Ş.',
  description:
    'Formül Plastik (FRMPL) yatırımcı ilişkileri merkezi: sermaye yapısı, finansal tablolar, faaliyet raporları, esas sözleşme ve KAP özel durum açıklamaları.',
};

const SHAREHOLDER_METRICS = [
  {
    label: 'BORSA KODU & PAZAR',
    value: 'FRMPL',
    note: 'Borsa İstanbul (BİST) Ana Pazar',
  },
  {
    label: 'ÖDENMİŞ SERMAYE',
    value: '160.000.000 TL',
    note: 'Tescilli Tam Ödenmiş Ana Sermaye',
  },
  {
    label: 'İHRACAT GELİR PAYI',
    value: '%46',
    note: '90+ Ülke · TİM İlk 1000 İhracatçı',
  },
  {
    label: 'ÜRETİM ALTYAPISI',
    value: '3 OSB Tesisi',
    note: 'Veliköy & Gaziosmanpaşa OSB · Tekirdağ',
  },
];

const GOVERNANCE_PILLARS = [
  {
    num: '01',
    title: 'Kurumsal Yönetim İlkeleri & Komiteler',
    desc: 'Denetimden Sorumlu Komite, Kurumsal Yönetim Komitesi ve Riskin Erken Saptanması Komitesi SPK mevzuatı çerçevesinde faaliyet gösterir.',
  },
  {
    num: '02',
    title: 'Şeffaf Bilgilendirme Politikası',
    desc: 'Tüm finansal sonuçlar, yatırım kararları ve stratejik kapasite artışları eşzamanlı olarak Kamuyu Aydınlatma Platformu (KAP) üzerinden paylaşılır.',
  },
  {
    num: '03',
    title: 'Dikey Entegrasyon & Sürdürülebilir Kârlılık',
    desc: 'Kendi kalıphanesine ve metal işleme tesisine sahip entegre yapı, tedarik maliyetlerini kontrol altında tutarak uzun vadeli paydaş değeri üretir.',
  },
];

export default function InvestorRelationsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-light-inverse-surface text-light-inverse-on-surface py-12 lg:py-16">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 flex flex-col gap-4">
              <span className="font-label text-label-sm text-light-inverse-primary uppercase tabular-nums">
                BORSA İSTANBUL ANA PAZAR · FRMPL
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance">
                Yatırımcı İlişkileri &amp; Kurumsal Şeffaflık
              </h1>
              <p className="font-body text-body-md lg:text-body-lg text-light-inverse-on-surface max-w-2xl text-pretty">
                1992 yılından bu yana sanayide istikrarlı büyüme sergileyen Formül Plastik ve Metal
                Sanayi A.Ş.&apos;nin finansal raporları, KAP bildirimleri ve kurumsal yönetim
                dokümanlarına tek merkezden ulaşın.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="border-t border-light-inverse-primary/60 pt-4 w-full max-w-xs flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-inverse-primary">
                  YATIRIMCI İLİŞKİLERİ BİRİMİ
                </span>
                <p className="font-headline text-title-lg text-light-on-primary tabular-nums">
                  +90 212 876 12 60
                </p>
                <a
                  href="mailto:yatirimciiliskileri@formul.com.tr"
                  className="font-body text-body-md text-light-inverse-on-surface hover:text-light-inverse-primary underline break-all"
                >
                  yatirimciiliskileri@formul.com.tr
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Key Capital & Market Data */}
        <section className="py-12 lg:py-16 bg-light-surface border-b border-light-surface-container">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {SHAREHOLDER_METRICS.map((item) => (
              <div
                key={item.label}
                className="border-t border-light-outline-variant/60 pt-4 flex flex-col gap-1"
              >
                <span className="font-label text-label-sm text-light-primary uppercase">
                  {item.label}
                </span>
                <p className="font-display text-headline-lg text-light-on-surface tabular-nums mt-1">
                  {item.value}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">{item.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Financial & Governance Reports */}
        <section id="raporlar" className="py-14 lg:py-20 bg-light-surface-container-low">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-light-outline-variant/40 pb-6">
              <div>
                <span className="font-label text-label-sm text-light-primary uppercase">
                  FİNANSAL RAPORLAR &amp; DOKÜMANTASYON
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-1">
                  Faaliyet Raporları, Finansal Tablolar &amp; Esas Sözleşme
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                TFRS uyumlu bağımsız denetim raporları, halka arz fon kullanım değerlendirmeleri ve
                kurumsal yönetim belgeleri.
              </p>
            </div>

            <div className="divide-y divide-light-outline-variant/40 border-b border-light-outline-variant/40">
              {INVESTOR_REPORTS.map((rep, idx) => (
                <article
                  key={rep.id}
                  className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="flex flex-col gap-1 max-w-2xl">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-label text-label-sm text-light-primary tabular-nums">
                        0{idx + 1} · {rep.category}
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        {rep.period}
                      </span>
                    </div>
                    <h3 className="font-headline text-title-lg text-light-on-surface">
                      {rep.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {rep.summary}
                    </p>
                  </div>
                  <div className="flex flex-col md:items-end gap-1 shrink-0">
                    <span className="font-label text-label-sm text-light-on-surface tabular-nums">
                      {rep.fileInfo}
                    </span>
                    <Link
                      href="/#dokumanlar"
                      className="font-label text-label-lg text-light-primary hover:underline"
                    >
                      Döküman Merkezinde İncele →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* KAP Disclosures */}
        <section id="kap" className="py-14 lg:py-20 bg-light-surface">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 flex flex-col gap-10">
            <div className="max-w-2xl">
              <span className="font-label text-label-sm text-light-primary uppercase">
                KAMUYU AYDINLATMA PLATFORMU
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-1">
                Son Özel Durum Açıklamaları (KAP)
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {KAP_DISCLOSURES.map((item) => (
                <article
                  key={item.title}
                  className="border-t border-light-outline-variant/60 pt-5 flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-light-primary uppercase">
                      {item.code}
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      {item.date}
                    </span>
                  </div>
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {item.detail}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Corporate Governance, Policies & BIST Indices */}
        <section className="py-14 lg:py-20 bg-light-surface-container-low">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 flex flex-col gap-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-light-outline-variant/40 pb-6">
              <div>
                <span className="font-label text-label-sm text-light-primary uppercase">
                  KURUMSAL YÖNETİM &amp; POLİTİKALAR
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-1">
                  Yönetim Komiteleri, Politikalar &amp; BIST Endeksleri
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                BIST Ana, BIST Sınai, BIST Kimya Petrol Plastik, BIST Katılım Tüm, BIST Halka Arz ve
                BIST Tekirdağ endekslerinde yer alan kurumsal yapımız.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {GOVERNANCE_PILLARS.map((item) => (
                <div
                  key={item.num}
                  className="border-t border-light-outline-variant/60 pt-5 flex flex-col gap-2"
                >
                  <span className="font-label text-label-sm text-light-primary tabular-nums">
                    {item.num}
                  </span>
                  <h3 className="font-headline text-title-md text-light-on-surface">
                    {item.title}
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t border-light-outline-variant/40 pt-8 grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-primary uppercase">
                  POLİTİKA 01
                </span>
                <span className="font-headline text-title-md text-light-on-surface">
                  Bilgilendirme Politikası
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-primary uppercase">
                  POLİTİKA 02
                </span>
                <span className="font-headline text-title-md text-light-on-surface">
                  Kâr Dağıtım Politikası
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-primary uppercase">
                  POLİTİKA 03
                </span>
                <span className="font-headline text-title-md text-light-on-surface">
                  Ücretlendirme Politikası
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-primary uppercase">
                  POLİTİKA 04
                </span>
                <span className="font-headline text-title-md text-light-on-surface">
                  Etik &amp; Sürdürülebilirlik İlkeleri
                </span>
              </div>
            </div>
          </div>
        </section>

        <B2BCtaBand
          title="Yatırımcı İlişkileri Ekibimizle İletişime Geçin"
          description="Pay sahipleri, analistler ve kurumsal yatırımcılar tüm bilgi talepleri için İstanbul Genel Merkezimizdeki Yatırımcı İlişkileri departmanına ulaşabilir."
          ctaLabel="İletişim Sayfasına Git"
          ctaHref="/iletisim"
        />
      </main>

      <SiteFooter />
    </div>
  );
}
