import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import HeroSlider from '@/components/HeroSlider';
import ProductShowcaseGrid from '@/components/ProductShowcaseGrid';
import DocumentCenter from '@/components/DocumentCenter';
import NewsSection from '@/components/NewsSection';
import QuoteRequestForm from '@/components/QuoteRequestForm';
import B2BCtaBand from '@/components/B2BCtaBand';
import { CERTIFICATIONS, FACTORY_CAMPUS_IMAGE } from '@/lib/formul-data';

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Next-Gen Fullscreen Hero Slider */}
        <HeroSlider />

        {/* Interactive Product Systems Showcase */}
        <section id="urunler" className="py-14 lg:py-20 bg-light-surface">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="flex flex-col gap-3 max-w-2xl">
                <span className="font-label text-label-sm text-light-primary uppercase">
                  ÜRÜN PORTFÖYÜ · 6 ANA SİSTEM
                </span>
                <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-surface text-balance">
                  Altyapı ve Üstyapı İçin Bütünleşik Tesisat Çözümleri
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
                Kendi kalıp ve metal işleme tesislerimizde ürettiğimiz ek parçalarla tam uyumlu,
                sıfır sızdırmazlık odaklı sistemler.
              </p>
            </div>

            <ProductShowcaseGrid variant="home" />
          </div>
        </section>

        {/* Full-Width Factory & Global Export Band */}
        <section id="uretim" className="bg-light-inverse-surface text-light-inverse-on-surface">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 flex flex-col gap-6">
              <span className="font-label text-label-sm text-light-inverse-primary uppercase">
                ÜRETİM &amp; KÜRESEL ÖLÇEK
              </span>
              <h2 className="font-headline text-display-md-mobile lg:text-display-md text-light-on-primary text-balance">
                Kendi Kalıbını Üreten Entegre Sanayi Gücü
              </h2>
              <p className="font-body text-body-md lg:text-body-lg text-light-inverse-on-surface text-pretty">
                Veliköy OSB ve Çerkezköy OSB&apos;deki 3 modern fabrikamızda otomasyon destekli
                hatlarla üretim yapıyoruz. Kendi çok gözlü enjeksiyon kalıplarımızı ve metal
                girdilerimizi bünyemizde üreterek tedarik sürekliliğini garanti altına alıyoruz.
              </p>

              {/* Hairline Typographic Stat Grid (No Boxes) */}
              <div className="grid grid-cols-2 gap-x-8 gap-y-6 pt-4">
                <div className="border-t border-white/15 pt-4">
                  <p className="font-display text-headline-lg text-light-inverse-primary tabular-nums">
                    1992
                  </p>
                  <p className="font-body text-body-md text-light-inverse-on-surface mt-1">
                    Kuruluş Yılı
                  </p>
                </div>
                <div className="border-t border-white/15 pt-4">
                  <p className="font-display text-headline-lg text-light-inverse-primary tabular-nums">
                    90+
                  </p>
                  <p className="font-body text-body-md text-light-inverse-on-surface mt-1">
                    İhracat Yapılan Ülke
                  </p>
                </div>
                <div className="border-t border-white/15 pt-4">
                  <p className="font-display text-headline-lg text-light-inverse-primary tabular-nums">
                    3
                  </p>
                  <p className="font-body text-body-md text-light-inverse-on-surface mt-1">
                    Entegre Üretim Tesisi
                  </p>
                </div>
                <div className="border-t border-white/15 pt-4">
                  <p className="font-display text-headline-lg text-light-inverse-primary tabular-nums">
                    %46
                  </p>
                  <p className="font-body text-body-md text-light-inverse-on-surface mt-1">
                    İhracat Gelir Payı
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded overflow-hidden aspect-[16/10] bg-dark-surface-container">
                <Image
                  src={FACTORY_CAMPUS_IMAGE}
                  alt="Formül Plastik Veliköy ve Çerkezköy Fabrika Kampüsü"
                  fill
                  sizes="(max-width: 1024px) 100vw, 640px"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Quality & International Certifications (Clean Hairline Index, No Boxes) */}
        <section id="kalite" className="py-14 lg:py-20 bg-light-surface-container-low">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="font-label text-label-sm text-light-primary uppercase">
                  AKREDİTASYON &amp; STANDARTLAR
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-1">
                  Uluslararası Kalite Belgelerimiz
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                Tüm ürünlerimiz akredite laboratuvarlarımızda hidrostatik basınç ve akustik
                testlerden geçerek küresel sertifikalarla belgelenir.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 lg:gap-4">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.code}
                  className="bg-light-surface rounded-lg p-4 lg:p-5 shadow-xs flex flex-col justify-center gap-1"
                >
                  <span className="font-headline text-title-md text-light-on-surface">
                    {cert.code}
                  </span>
                  <span className="font-label text-label-sm text-light-on-surface-variant">
                    {cert.shortLabel}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Documents & E-Catalog Center */}
        <DocumentCenter />

        {/* News & Corporate Milestones */}
        <NewsSection />

        {/* Sustainability Highlight Band (Editorial Typographic Split, No Boxes) */}
        <section id="surdurulebilirlik" className="py-14 lg:py-20 bg-light-background">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="font-label text-label-sm text-light-primary uppercase">
                SÜRDÜRÜLEBİLİRLİK &amp; DÖNGÜSEL ÜRETİM
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                Çevre Dostu Üretim ve 50+ Yıl Sistem Ömrü
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-xl">
                Tekirdağ OSB kampüslerimizde çatı GES temiz enerji entegrasyonu, %100 kapalı devre
                soğutma suyu devridaimi ve kurşunsuz, geri dönüştürülebilir polimer formülasyonları
                ile geleceğin yeşil yapılarına katkı sağlıyoruz.
              </p>
              <div className="pt-2">
                <Link
                  href="/surdurulebilirlik"
                  className="inline-flex items-center gap-2 text-light-primary font-label text-label-lg hover:underline whitespace-nowrap"
                >
                  <span>Sürdürülebilirlik Yaklaşımımız</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-x-8 gap-y-6">
              <div className="border-t border-light-outline-variant/50 pt-4 flex flex-col gap-1">
                <span className="font-display text-headline-lg text-light-primary tabular-nums">
                  %100
                </span>
                <span className="font-headline text-title-md text-light-on-surface">
                  Kapalı Devre Su
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Proses soğutma suyu devridaimi
                </span>
              </div>
              <div className="border-t border-light-outline-variant/50 pt-4 flex flex-col gap-1">
                <span className="font-display text-headline-lg text-light-primary tabular-nums">
                  %100
                </span>
                <span className="font-headline text-title-md text-light-on-surface">
                  Geri Dönüştürülebilir
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  PP-R ve PE-RT polimer yapısı
                </span>
              </div>
              <div className="border-t border-light-outline-variant/50 pt-4 flex flex-col gap-1">
                <span className="font-display text-headline-lg text-light-primary tabular-nums">
                  50+ Yıl
                </span>
                <span className="font-headline text-title-md text-light-on-surface">
                  Korozyonsuz Ömür
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Sıfır sızdırmazlık ve su tasarrufu
                </span>
              </div>
              <div className="border-t border-light-outline-variant/50 pt-4 flex flex-col gap-1">
                <span className="font-display text-headline-lg text-light-primary tabular-nums">
                  GES
                </span>
                <span className="font-headline text-title-md text-light-on-surface">
                  Temiz Enerji
                </span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  Çatı üstü güneş enerjisi yatırımları
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* B2B Dealer Membership & Onboarding Section */}
        <section id="teklif-formu" className="py-14 lg:py-20 bg-light-surface">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 flex flex-col gap-4">
              <span className="font-label text-label-sm text-light-primary uppercase">
                BAYİ ÜYELİĞİ &amp; B2B DAĞITIM AĞI
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">
                Formül Yetkili Bayisi Olmak İçin Başvurun
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                Ticari unvan, vergi dairesi ve faaliyet bölgesi bilgilerinizi paylaşın; bölge satış
                müdürlüğümüz yetkili bayilik ve B2B portal üyelik sürecinizi başlatsın.
              </p>
              <div className="border-t border-light-outline-variant/50 pt-5 flex flex-col gap-1.5 mt-2">
                <span className="font-label text-label-sm text-light-primary">
                  B2B BAYİ KOORDİNASYON HATTI
                </span>
                <p className="font-headline text-title-md text-light-on-surface tabular-nums">
                  +90 212 876 12 60
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  bayi@formul.com.tr · Pzt–Cmt 08:30–18:00
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <QuoteRequestForm variant="home" />
            </div>
          </div>
        </section>

        {/* B2B & Dealer CTA Band */}
        <B2BCtaBand />
      </main>

      <SiteFooter />
    </div>
  );
}
