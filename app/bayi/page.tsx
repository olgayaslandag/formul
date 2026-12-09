import type { Metadata } from 'next';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import QuoteRequestForm from '@/components/QuoteRequestForm';
import { DealerDirectory, DealerLoginPanel } from '@/components/DealerHubClient';

export const metadata: Metadata = {
  title: 'Bayi Ağı, Bayilik Başvurusu & B2B Bayi Girişi — Formül Plastik A.Ş.',
  description:
    'Formül Plastik yetkili bayileri, B2B bayi portalı girişi, toptan sevkiyat ağı ve yeni bayilik başvuru ekranı.',
};

const DEALER_BENEFITS = [
  {
    num: '01',
    title: 'Anlık Stok & Online Sipariş',
    desc: 'Veliköy ve Çerkezköy OSB ana depolarındaki PP-R, PVC, PE-RT ve pirinç kollektör stoklarını B2B portal üzerinden canlı takip edin.',
  },
  {
    num: '02',
    title: '48 Saatte Bölgesel Sevkiyat',
    desc: 'Türkiye geneli planlı tır rotaları ve tam palet / parsiyel sevkiyat organizasyonu ile şantiye ve depo teslimat sürekliliği.',
  },
  {
    num: '03',
    title: 'Proje & İhale Koruma Desteği',
    desc: 'Büyük ölçekli MEP taahhüt projelerinde bölge bayilerimize özel fiyatlandırma, teknik şartname ve mühendislik saha desteği.',
  },
  {
    num: '04',
    title: 'Cari Hesap & Esnek Ödeme',
    desc: 'Online ekstre takibi, DBS / teminatlı kredi limitleri ve dönemlik iskonto kampanyalarına tek ekrandan erişim.',
  },
];

export default function BayiPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-light-inverse-surface text-light-inverse-on-surface py-12 lg:py-16">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 flex flex-col gap-4">
              <span className="font-label text-label-sm text-light-inverse-primary uppercase">
                B2B DAĞITIM AĞI &amp; İŞ ORTAKLIĞI
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance">
                Bayilerimiz, Bayilik Başvurusu ve B2B Portal Girişi
              </h1>
              <p className="font-body text-body-md lg:text-body-lg text-light-inverse-on-surface max-w-2xl text-pretty">
                Türkiye&apos;nin 81 ilinde ve 90+ ülkede güçlü stok, hızlı sevkiyat ve mühendislik
                desteğiyle büyüyen Formül Plastik yetkili bayi ekosistemine katılın.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="border-t border-light-inverse-primary/60 pt-4 w-full max-w-xs flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-inverse-primary">
                  B2B BAYİ DESTEK HATTI
                </span>
                <p className="font-headline text-title-lg text-light-on-primary tabular-nums">
                  +90 212 876 12 60
                </p>
                <p className="font-body text-body-md text-light-inverse-on-surface">
                  bayi@formul.com.tr · Hafta içi 08:30 – 18:00
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* B2B Bayi Girişi Section */}
        <section id="bayi-girisi" className="py-14 lg:py-20 bg-light-surface-container-low">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <span className="font-label text-label-sm text-light-primary uppercase">
                  YETKİLİ İŞ ORTAKLARI
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                  Formül B2B Bayi Portalı Girişi
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  Yetkili bayilerimiz tanımlı bayi kodları ile sisteme giriş yaparak online sipariş
                  geçebilir, güncel 2026 fiyat listelerini indirebilir ve sevkiyat durumunu
                  takip edebilirler.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                {DEALER_BENEFITS.slice(0, 2).map((item) => (
                  <div
                    key={item.num}
                    className="border-t border-light-outline-variant/60 pt-4 flex flex-col gap-1.5"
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
            </div>

            <div className="lg:col-span-6">
              <DealerLoginPanel />
            </div>
          </div>
        </section>

        {/* Bayilerimiz (Regional Directory) */}
        <section id="bayilerimiz" className="py-14 lg:py-20 bg-light-surface">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6">
            <DealerDirectory />
          </div>
        </section>

        {/* Sevkiyat & Ticari Avantajlar (Hairline Editorial Grid) */}
        <section id="sevkiyat" className="py-14 lg:py-20 bg-light-surface-container-low">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 flex flex-col gap-10">
            <div className="max-w-2xl">
              <span className="font-label text-label-sm text-light-primary uppercase">
                BAYİLİK AVANTAJLARI &amp; LOJİSTİK
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-1">
                Neden Formül Plastik Bayisi Olmalısınız?
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {DEALER_BENEFITS.map((item) => (
                <article
                  key={item.num}
                  className="border-t border-light-outline-variant/60 pt-5 flex flex-col gap-2.5"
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
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Bayimiz Olun Başvuru Formu */}
        <section id="bayimiz-olun" className="py-14 lg:py-20 bg-light-surface">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="font-label text-label-sm text-light-primary uppercase">
                YENİ BAYİLİK BAŞVURUSU
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                Bayimiz Olun
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Bölgenizde Formül Plastik ve Metal Sanayi ürün gruplarının yetkili satış ve
                dağıtımını üstlenmek için firma bilgilerinizi paylaşın. Bölge satış müdürlüğümüz
                en kısa sürede sizinle iletişime geçecektir.
              </p>
              <div className="border-t border-light-surface-container pt-4 mt-2 flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
                <p>
                  <strong className="text-light-on-surface">Depo &amp; Teşhir Alanı:</strong> En
                  az 250 m² kapalı stok alanı
                </p>
                <p>
                  <strong className="text-light-on-surface">Dağıtım Kapasitesi:</strong> Aktif
                  toptan &amp; taahhüt satış ağı
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <QuoteRequestForm variant="home" />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
