import type { Metadata } from 'next';
import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import B2BCtaBand from '@/components/B2BCtaBand';
import { FACTORY_CAMPUS_IMAGE, HERO_SLIDES, PRODUCT_SYSTEMS } from '@/lib/formul-data';

export const metadata: Metadata = {
  title: 'Sürdürülebilirlik ve Çevre Politikası — Formül Plastik A.Ş.',
  description:
    'Veliköy ve Çerkezköy OSB tesislerimizde çatı GES temiz enerji, kapalı devre soğutma suyu, %100 geri dönüştürülebilir polimerler ve kurşunsuz üretim yaklaşımımız.',
};

interface SustainabilityPillar {
  number: string;
  tag: string;
  title: string;
  description: string;
  metric: string;
  image: StaticImageData;
  imageAlt: string;
}

const SUSTAINABILITY_PILLARS: SustainabilityPillar[] = [
  {
    number: '01',
    tag: 'TEMİZ ENERJİ',
    title: 'Çatı GES & Enerji Verimli Hatlar',
    description:
      'Veliköy ve Çerkezköy OSB üretim kampüslerimizde çatı üstü güneş enerjisi santrali (GES) yatırımları ve yeni nesil servo enjeksiyon makineleri ile birim üretim başına elektrik tüketimini ve karbon ayak izini azaltıyoruz.',
    metric: 'Yenilenebilir Elektrik Entegrasyonu',
    image: FACTORY_CAMPUS_IMAGE,
    imageAlt: 'Formül Plastik Çatı GES ve Yenilenebilir Enerji Entegre Tesisleri',
  },
  {
    number: '02',
    tag: 'SU YÖNETİMİ',
    title: 'Kapalı Devre Soğutma Suyu Sistemi',
    description:
      'Boru ekstrüzyon hatlarımızdaki soğutma havuzları %100 kapalı devre devridaim ve ısı geri kazanım üniteleriyle çalışır; proses suyunu sürekli arıtarak şebeke suyu israfını önleriz.',
    metric: '%100 Kapalı Devre Devridaim',
    image: HERO_SLIDES[1].image,
    imageAlt: 'Formül PP-R ve Aqua Silent Kapalı Devre Su Soğutma Altyapısı',
  },
  {
    number: '03',
    tag: 'DÖNGÜSEL EKONOMİ',
    title: '%100 Geri Dönüştürülebilir Polimer',
    description:
      'PP-R, PE-RT ve PVC hatlarımızda oluşan üretim kenar firelerini tesis içi kırma ve granül hatlarımızda yeniden değerlendirerek sıfır plastik atık ilkesiyle ham madde verimliliği sağlıyoruz.',
    metric: 'Sıfır Atık Üretim Disiplini',
    image: PRODUCT_SYSTEMS[0].image || FACTORY_CAMPUS_IMAGE,
    imageAlt: 'Formül Polimer Geri Dönüşüm ve Sıfır Atık Prosesleri',
  },
  {
    number: '04',
    tag: 'SAĞLIK & HİJYEN',
    title: 'Kurşunsuz & Ağır Metalsiz Formülasyon',
    description:
      'İçme ve kullanma suyu sistemlerimizde kurşun ve ağır metal içermeyen, gıdaya uygun stabilizatörler kullanıyoruz. Ürünlerimiz DVGW ve TSE hijyen normlarını eksiksiz karşılar.',
    metric: '50+ Yıl Korozyonsuz Ömür',
    image: PRODUCT_SYSTEMS[2].image || FACTORY_CAMPUS_IMAGE,
    imageAlt: 'Formül Kurşunsuz Sağlıklı İçme Suyu ve Tesisat Sistemleri',
  },
];

const IMPACT_METRICS = [
  { value: '50+ Yıl', label: 'Tasarım İşletme Ömrü (ISO 15874)' },
  { value: '%100', label: 'Kapalı Devre Proses Soğutma Suyu' },
  { value: '%100', label: 'Geri Dönüştürülebilir PP-R & PE-RT' },
  { value: '0', label: 'Ağır Metal & Kurşun İçeriği' },
];

export default function SustainabilityPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />

      <main className="flex-1">
        {/* Sustainability Hero */}
        <section className="relative bg-light-inverse-surface text-light-inverse-on-surface overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src={FACTORY_CAMPUS_IMAGE}
              alt="Formül Plastik Çevre Dostu Üretim Tesisi"
              fill
              priority
              sizes="100vw"
              referrerPolicy="no-referrer"
              className="object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-light-inverse-surface via-light-inverse-surface/90 to-light-inverse-surface/65" />
          </div>

          <div className="relative z-10 max-w-[1360px] mx-auto px-4 lg:px-6 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 flex flex-col gap-4">
              <span className="font-label text-label-sm text-light-inverse-primary uppercase">
                SÜRDÜRÜLEBİLİRLİK · ÇEVRE &amp; DÖNGÜSEL ÜRETİM
              </span>
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance">
                Gelecek Nesiller İçin Çevre Dostu Boru Teknolojileri
              </h1>
              <p className="font-body text-body-md lg:text-body-lg text-light-inverse-on-surface max-w-2xl text-pretty">
                Tekirdağ OSB fabrikalarımızda enerji verimliliği, kapalı devre su soğutma,
                kurşunsuz hammadde formülasyonları ve geri dönüştürülebilir polimerlerle düşük
                karbonlu sanayi üretimi gerçekleştiriyoruz.
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <div className="border-t border-light-inverse-primary/60 pt-4 w-full max-w-xs flex flex-col gap-1.5">
                <span className="font-label text-label-sm text-light-inverse-primary">
                  UZUN ÖMÜRLÜ ALTYAPI
                </span>
                <p className="font-headline text-title-lg text-light-on-primary tabular-nums">
                  50+ Yıl Sistem Ömrü
                </p>
                <p className="font-body text-body-md text-light-inverse-on-surface">
                  Korozyona uğramayan, sızdırmaz ve su kayıplarını önleyen tesisat mühendisliği
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Sustainability Pillars with Visual Photos */}
        <section className="py-14 lg:py-20 bg-light-surface">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 flex flex-col gap-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="font-label text-label-sm text-light-primary uppercase">
                  ÇEVRE &amp; ÜRETİM İLKELERİMİZ
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-1">
                  Üretimden Şantiyeye 4 Sürdürülebilirlik Adımı
                </h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                Kaynak verimliliğini yalnızca fabrika içinde değil, yapıların tüm kullanım ömrü
                boyunca su ve enerji tasarrufu olarak ele alıyoruz.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {SUSTAINABILITY_PILLARS.map((pillar) => (
                <article
                  key={pillar.title}
                  className="bg-light-surface-container-low rounded-lg overflow-hidden flex flex-col justify-between border border-light-outline-variant/30"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
                    <Image
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 lg:p-8 flex flex-col gap-4">
                    <div className="flex flex-col gap-2">
                      <span className="font-label text-label-sm text-light-primary uppercase tabular-nums">
                        {pillar.number} · {pillar.tag}
                      </span>
                      <h3 className="font-headline text-title-lg text-light-on-surface">
                        {pillar.title}
                      </h3>
                      <p className="font-body text-body-md text-light-on-surface-variant">
                        {pillar.description}
                      </p>
                    </div>
                    <div className="pt-3 border-t border-light-outline-variant/30">
                      <span className="font-label text-label-sm text-light-on-surface tabular-nums">
                        {pillar.metric}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Impact KPIs */}
        <section className="py-14 lg:py-20 bg-light-surface-container-low">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 flex flex-col gap-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <span className="font-label text-label-sm text-light-primary uppercase">
                  ÖLÇÜLEBİLİR VERİMLİLİK
                </span>
                <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-1">
                  Çevresel Performans Göstergeleri
                </h2>
              </div>
              <Link
                href="/urun-sistemleri"
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline self-start md:self-auto"
              >
                <span>Ürün Sistemlerini İncele</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6">
              {IMPACT_METRICS.map((item) => (
                <div
                  key={item.label}
                  className="border-t border-light-outline-variant/50 pt-5 flex flex-col gap-1.5"
                >
                  <p className="font-display text-headline-lg text-light-primary tabular-nums">
                    {item.value}
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <B2BCtaBand
          title="Yeşil Bina & Sürdürülebilir Dağıtım Ağı"
          description="LEED ve BREEAM sertifikalı yapılar için uzun ömürlü, sessiz ve enerji verimli tesisat sistemlerini yetkili bayilerimiz üzerinden temin edin."
          ctaLabel="Yetkili Bayiler & Bayi Üyeliği"
          ctaHref="/bayi#bayilerimiz"
        />
      </main>

      <SiteFooter />
    </div>
  );
}
