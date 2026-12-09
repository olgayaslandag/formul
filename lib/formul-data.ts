import type { StaticImageData } from 'next/image';

import heroFactoryImg from '@/src/assets/images/hero_slide_factory_1796843333234.jpg';
import heroPipingImg from '@/src/assets/images/hero_slide_piping_1796843333723.jpg';
import heroHeatingImg from '@/src/assets/images/hero_slide_heating_1796843333170.jpg';
import productPprImg from '@/src/assets/images/product_ppr_1796843333475.jpg';
import productSilentImg from '@/src/assets/images/product_pvc_silent_1796843334971.jpg';
import productPertImg from '@/src/assets/images/product_pert_metal_1796843334926.jpg';
import newsMetalImg from '@/src/assets/images/news_metal_plant_1796850782215.jpg';
import newsExportImg from '@/src/assets/images/news_export_logistics_1796850782784.jpg';
import newsCampusImg from '@/src/assets/images/news_corporate_campus_1796850783197.jpg';

export type ProductCategory = 'water' | 'heating';

export interface HeroSlide {
  id: number;
  number: string;
  railCategory: string;
  railTitle: string;
  kicker: string;
  title: string;
  desc: string;
  image: StaticImageData;
  imageAlt: string;
}

export interface ProductSystem {
  id: string;
  slug: string;
  category: ProductCategory;
  name: string;
  shortDesc: string;
  detailedDesc: string;
  diameterSpec: string;
  standardTag: string;
  accentTone: 'primary' | 'tertiary' | 'secondary';
  image?: StaticImageData;
  iconName: 'droplets' | 'gauge' | 'wrench';
  specs: { label: string; value: string }[];
  applications: string[];
}

export interface TechTableRow {
  system: string;
  outerDiameter: string;
  wallThickness: string;
  pressureOrAcoustic: string;
  tone: 'primary' | 'tertiary';
  standard: string;
}

export interface CertificationItem {
  code: string;
  shortLabel: string;
  fullTitle: string;
  detail: string;
}

export interface TechnicalDocument {
  id: string;
  title: string;
  summary: string;
  fileInfo: string;
  iconName: 'book' | 'receipt' | 'hardhat' | 'shield';
  accentTone: 'primary' | 'tertiary' | 'secondary';
  sections: string[];
  updatedAt: string;
}

export interface NewsArticle {
  id: string;
  category: string;
  date: string;
  title: string;
  summary: string;
  image: StaticImageData;
  remoteImageUrl: string;
  sourceUrl: string;
  imageAlt: string;
  fullContent: string[];
}

export interface FactoryLocation {
  id: string;
  tag: string;
  name: string;
  address: string;
  phone: string;
  fax: string;
  email: string;
  description: string;
  iconName: 'building' | 'factory' | 'cog' | 'gauge';
  accentTone: 'primary' | 'tertiary';
}

export const FACTORY_CAMPUS_IMAGE = heroFactoryImg;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 0,
    number: '01',
    railCategory: 'OTOMASYON',
    railTitle: '3 Modern Üretim Tesisi',
    kicker: '01 / VELİKÖY & ÇERKEZKÖY OSB ÜRETİM GÜCÜ',
    title: 'Küresel Yapılar İçin Kusursuz Boru Mühendisliği',
    desc: "Tekirdağ'daki 3 entegre üretim tesisimizde PP-R, PVC, Aqua Silent ve PE-RT tesisat sistemlerini uluslararası standartlarda üretiyor, 90'dan fazla ülkeye ihraç ediyoruz.",
    image: heroFactoryImg,
    imageAlt: 'Formül Plastik Veliköy ve Çerkezköy Otomasyonlu Boru Üretim Tesisi',
  },
  {
    id: 1,
    number: '02',
    railCategory: 'TESİSAT',
    railTitle: 'PP-R & Aqua Silent Sessiz Boru',
    kicker: '02 / SIHHİ & AKUSTİK TESİSAT SİSTEMLERİ',
    title: 'Çok Katlı Yapılar İçin Sessiz ve Dayanıklı Çözümler',
    desc: 'AENOR ve TSE belgeli PP-R borularımız ile 14 dB(A) ses yalıtımına sahip 3 katmanlı Aqua Silent serimiz yüksek yapılarda maksimum konfor sağlar.',
    image: heroPipingImg,
    imageAlt: 'Formül PP-R ve Aqua Silent Akustik Tesisat Sistemleri',
  },
  {
    id: 2,
    number: '03',
    railCategory: 'ISITMA',
    railTitle: 'PE-RT Boru & Metal Kollektör',
    kicker: '03 / YERDEN ISITMA & METAL KOLLEKTÖRLER',
    title: 'Oksijen Bariyerli PE-RT ile Yüksek Isıl Verimlilik',
    desc: '16×2 mm 5 katmanlı EVOH oksijen bariyerli PE-RT borular ve kendi tesislerimizde işlenen pirinç kollektörlerle tam sızdırmaz ısıtma devreleri.',
    image: heroHeatingImg,
    imageAlt: 'Formül PE-RT Yerden Isıtma ve Metal Kollektör Sistemleri',
  },
];

export const PRODUCT_SYSTEMS: ProductSystem[] = [
  {
    id: 'ppr',
    slug: 'ppr-boru-ve-ek-parcalar',
    category: 'water',
    name: 'PP-R Boru ve Ek Parçalar',
    shortDesc:
      'Sıcak ve soğuk su tesisatları için cam elyaf takviyeli kompozit borular ve pirinç insertli bağlantı elemanları.',
    detailedDesc:
      'Düz PP-R, alüminyum folyolu ve cam elyaf takviyeli kompozit boru serileri; kendi çok gözlü enjeksiyon kalıplarımız ve MS58 pirinç insertli bağlantı elemanlarıyla tam uyumlu olarak üretilir.',
    diameterSpec: 'Ø 20 – 160 mm · PN10–PN25',
    standardTag: 'TS EN ISO 15874 · AENOR',
    accentTone: 'primary',
    image: productPprImg,
    iconName: 'droplets',
    specs: [
      { label: 'Çap Aralığı', value: 'Ø 20 – 160 mm' },
      { label: 'Basınç Sınıfı', value: 'PN10 / PN16 / PN20 / PN25' },
      { label: 'Çalışma Sıcaklığı', value: '-20°C ile +95°C arası' },
      { label: 'Standart', value: 'TS EN ISO 15874 · AENOR · DVGW' },
    ],
    applications: [
      'İçme ve kullanma suyu kolon hatları',
      'Merkezi ısıtma ve radyatör dağıtım devreleri',
      'Basınçlı hava ve endüstriyel akışkan hatları',
    ],
  },
  {
    id: 'aqua-silent',
    slug: 'aqua-silent-sessiz-boru',
    category: 'water',
    name: 'Aqua Silent Sessiz Boru',
    shortDesc:
      'Hastane, otel ve çok katlı konutlar için yüksek akustik yalıtım sağlayan mineral katkılı sessiz atık su sistemi.',
    detailedDesc:
      '3 katmanlı mineral katkılı özel polimer formülasyonu sayesinde akışkan sesini 14 dB(A) seviyesine indirir. Contalı geçme muflu yapısı şantiyede hızlı ve sıfır sızdırmaz montaj sunar.',
    diameterSpec: 'Ø 50 – 200 mm · 14 dB(A)',
    standardTag: 'EN 14366 · 3 Katmanlı',
    accentTone: 'primary',
    image: productSilentImg,
    iconName: 'droplets',
    specs: [
      { label: 'Çap Aralığı', value: 'Ø 50 – 200 mm' },
      { label: 'Akustik Performans', value: '14 dB(A) @ 2 l/s (EN 14366)' },
      { label: 'Katman Yapısı', value: '3 Katmanlı Mineral Takviyeli' },
      { label: 'Kimyasal Dayanım', value: 'pH 2 – pH 12 atık sular' },
    ],
    applications: [
      'Hastane, otel ve rezidans projeleri',
      'Yüksek katlı iş merkezleri ve AVM dikey şaftları',
      'Akustik konfor gerektiren konut yapıları',
    ],
  },
  {
    id: 'pert',
    slug: 'pert-yerden-isitma',
    category: 'heating',
    name: 'PE-RT Yerden Isıtma',
    shortDesc:
      'Korozyonu önleyen 5 katmanlı oksijen bariyerli PE-RT borular ve sıcak/soğuk hat için kılıflı kangal seçenekleri.',
    detailedDesc:
      'DIN 4726 standardında 5 katmanlı EVOH oksijen bariyerli PE-RT Type II borular, yüksek esneklik sayesinde şap altı serimde kolay büküm ve uzun ömürlü ısıl verim sağlar.',
    diameterSpec: '16×2 mm · 100m / 240m',
    standardTag: 'EVOH Bariyer · DIN 4726',
    accentTone: 'tertiary',
    image: productPertImg,
    iconName: 'gauge',
    specs: [
      { label: 'Ölçü & Kangal', value: '16 × 2.0 mm · 100m / 240m / 600m' },
      { label: 'Maks. Çalışma', value: '6 Bar @ 70°C (Pik 95°C)' },
      { label: 'Oksijen Geçirgenliği', value: '< 0.1 g/m³·gün (EVOH 5 Katman)' },
      { label: 'Standart', value: 'ISO 22391 · DIN 4726' },
    ],
    applications: [
      'Konut ve villa yerden ısıtma sistemleri',
      'Ticari bina ve stadyum saha ısıtmaları',
      'Kılıflı mobil sistem radyatör bağlantıları',
    ],
  },
  {
    id: 'pvc',
    slug: 'pvc-atik-su-sistemleri',
    category: 'water',
    name: 'PVC Atık Su Sistemleri',
    shortDesc:
      'Bina içi ve dışı tahliye hatlarında kimyasal dayanımlı, contalı geçme sistemli TSE onaylı PVC boru ve ek parçalar.',
    detailedDesc:
      'TS EN 1329-1 standardına tam uygun BD ve B sınıfı sert PVC atık su boruları ve dudaklı EPDM contalı ek parçaları ile pürüzsüz iç yüzey ve tıkanmasız akış sağlar.',
    diameterSpec: 'Ø 50 – 315 mm',
    standardTag: 'TS EN 1329-1 · BD / B Sınıfı',
    accentTone: 'primary',
    image: productPprImg,
    iconName: 'droplets',
    specs: [
      { label: 'Çap Aralığı', value: 'Ø 50 – 315 mm' },
      { label: 'Et Kalınlığı', value: '1.8 – 6.2 mm' },
      { label: 'Sınıf', value: 'BD / B Sınıfı (Alev Yaymaz)' },
      { label: 'Birleştirme', value: 'Fabrikasyon EPDM Contalı Geçme' },
    ],
    applications: [
      'Bina içi pis su ve yağmur iniş hatları',
      'Zemin altı yatay bina tahliye bağlantıları',
      'Endüstriyel tesis drenaj altyapıları',
    ],
  },
  {
    id: 'metal-kollektor',
    slug: 'metal-kollektor-ve-vanalar',
    category: 'heating',
    name: 'Metal Kollektör ve Vanalar',
    shortDesc:
      "Debimetreli yerden ısıtma kollektörleri, küresel vanalar, 8'li kombi bağlantı setleri ve entegre metal tesisat girdileri.",
    detailedDesc:
      'Çerkezköy entegre metal işleme tesisimizde MS58 sıcak dövme pirinç ve yüksek hassasiyetli CNC tezgahlarda üretilen 2–12 ağızlı debimetreli kollektörler ve tam geçişli vanalar.',
    diameterSpec: 'MS58 Pirinç · CNC İşleme',
    standardTag: 'EN 12165 · 2–12 Ağız',
    accentTone: 'tertiary',
    image: newsMetalImg,
    iconName: 'gauge',
    specs: [
      { label: 'Gövde Malzemesi', value: 'MS58 Dövme Pirinç / Paslanmaz Çelik' },
      { label: 'Bağlantı Ölçüsü', value: '1" Ana Gövde × 3/4" Eurocone' },
      { label: 'Ağız Seçenekleri', value: '2 – 12 Ağızlı Debimetreli Set' },
      { label: 'Test Basıncı', value: 'PN10 @ 95°C (%100 Sızdırmazlık Testi)' },
    ],
    applications: [
      'Yerden ısıtma zon kontrol istasyonları',
      'Kombi ve ısı pompası hidrolik bağlantıları',
      'Sıhhi tesisat ana kesme ve hat vanaları',
    ],
  },
  {
    id: 'aksesuar',
    slug: 'tesisat-aksesuar-grubu',
    category: 'heating',
    name: 'Tesisat Aksesuar Grubu',
    shortDesc:
      'Füzyon kaynak makineleri, boru kesme makasları, kelepçe sistemleri ve yerden ısıtma strafor/sabitleme elemanları.',
    detailedDesc:
      'Şantiyede hızlı ve güvenli uygulama için dijital termostatlı füzyon kaynak makineleri, teflon kaplı pafta setleri, cırcırlı boru kesiciler ve yüksek yoğunluklu strafor paneller.',
    diameterSpec: 'Saha Ekipmanları',
    standardTag: 'CE Belgeli · Profesyonel Seri',
    accentTone: 'secondary',
    image: heroHeatingImg,
    iconName: 'wrench',
    specs: [
      { label: 'Kaynak Makinesi', value: '20–63 mm ve 75–110 mm Dijital Termostatlı' },
      { label: 'Boru Kesiciler', value: '42 mm / 63 mm Cırcırlı Çelik Bıçak' },
      { label: 'Yerden Isıtma Paneli', value: '28–32 kg/m³ EPS Folyo/Mantarlı' },
      { label: 'Sabitleme', value: 'Kelepçe, Takoz ve Pex Tacker Klipsleri' },
    ],
    applications: [
      'Şantiye PP-R füzyon kaynak operasyonları',
      'Yerden ısıtma zemin izolasyonu ve boru sabitleme',
      'Dikey/yatay boru askı ve kelepçeleme işleri',
    ],
  },
];

export const TECH_SPEC_ROWS: TechTableRow[] = [
  {
    system: 'PP-R Kompozit Cam Elyaflı',
    outerDiameter: '20 – 110 mm',
    wallThickness: '3.4 – 18.3 mm',
    pressureOrAcoustic: 'PN20 / PN25',
    tone: 'primary',
    standard: 'TS EN ISO 15874 · AENOR',
  },
  {
    system: 'Aqua Silent Sessiz Boru',
    outerDiameter: '50 – 200 mm',
    wallThickness: '2.0 – 4.9 mm',
    pressureOrAcoustic: '14 dB(A) @ 2 l/s',
    tone: 'primary',
    standard: 'EN 14366 · DIN 4109',
  },
  {
    system: 'PE-RT EVOH 5 Katmanlı',
    outerDiameter: '16 × 2.0 mm',
    wallThickness: '2.0 mm',
    pressureOrAcoustic: '6 Bar @ 70°C',
    tone: 'tertiary',
    standard: 'ISO 22391 · DIN 4726',
  },
  {
    system: 'PVC Contalı Atık Su',
    outerDiameter: '50 – 315 mm',
    wallThickness: '1.8 – 6.2 mm',
    pressureOrAcoustic: 'BD / B Sınıfı',
    tone: 'primary',
    standard: 'TS EN 1329-1',
  },
  {
    system: 'MS58 Pirinç Kollektör',
    outerDiameter: '1" × 3/4" Eurocone',
    wallThickness: '2 – 12 Ağız',
    pressureOrAcoustic: 'PN10 @ 95°C',
    tone: 'tertiary',
    standard: 'EN 12165 · CNC İşleme',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    code: 'TSE',
    shortLabel: 'TR Standart',
    fullTitle: 'TSE & TS EN',
    detail: 'Türkiye Standartları Enstitüsü Ürün Uygunluk',
  },
  {
    code: 'AENOR',
    shortLabel: 'İspanya',
    fullTitle: 'AENOR (İspanya)',
    detail: 'Avrupa PP-R ve PE-RT Sistem Sertifikasyonu',
  },
  {
    code: 'DVGW',
    shortLabel: 'Almanya',
    fullTitle: 'DVGW (Almanya)',
    detail: 'İçme Suyu ve Hijyen Uygunluk Onayı',
  },
  {
    code: 'CSTB',
    shortLabel: 'Fransa',
    fullTitle: 'CSTB (Fransa)',
    detail: 'Yapı Teknolojisi ve Akustik Performans Belgesi',
  },
  {
    code: 'ISO 9001',
    shortLabel: 'Kalite',
    fullTitle: 'ISO 9001:2015',
    detail: 'Hatasız Üretim Kalite Yönetim Sistemi',
  },
  {
    code: 'ISO 27001',
    shortLabel: 'Bilgi Güv.',
    fullTitle: 'ISO 27001',
    detail: 'Kurumsal Bilgi Güvenliği Yönetim Sistemi',
  },
  {
    code: 'GOST',
    shortLabel: 'Avrasya',
    fullTitle: 'GOST-R',
    detail: 'Avrasya Gümrük Birliği Uygunluk Belgesi',
  },
  {
    code: 'AEO',
    shortLabel: 'Yetkili Yükümlü',
    fullTitle: 'AEO Sertifikası',
    detail: 'Yetkilendirilmiş Yükümlü Gümrük Statüsü',
  },
];

export const TECHNICAL_DOCUMENTS: TechnicalDocument[] = [
  {
    id: 'katalog-2026',
    title: '2026 Genel Ürün Kataloğu',
    summary: 'Tüm PP-R, PVC, PE-RT ve metal kollektör ürün kodları.',
    fileInfo: 'PDF · 18.4 MB',
    iconName: 'book',
    accentTone: 'primary',
    updatedAt: 'Mart 2026 · Rev. 4.2',
    sections: [
      '01. PP-R Düz, Kompozit ve Alüminyum Folyolu Boru Ölçüleri',
      '02. Pirinç İnsertli Ek Parçalar ve Kaynaklı Bağlantı Kodları',
      '03. Aqua Silent 3 Katmanlı Akustik Boru ve Contalı Ek Parçalar',
      '04. PE-RT EVOH Yerden Isıtma ve MS58 Pirinç Kollektör Sistemleri',
    ],
  },
  {
    id: 'fiyat-listesi-2026',
    title: '2026 Güncel Fiyat Listesi',
    summary: 'Yurt içi bayi ve toptan satış liste fiyatları.',
    fileInfo: 'PDF · 4.2 MB',
    iconName: 'receipt',
    accentTone: 'primary',
    updatedAt: 'Nisan 2026 · Liste No: 2026/02',
    sections: [
      '01. PP-R Boru ve Ek Parça Koli/Paket Birim Fiyatları',
      '02. PVC Atık Su ve Aqua Silent Sistem Fiyat Tarifesi',
      '03. PE-RT Kangal Boru, Strafor ve Metal Kollektör Setleri',
      '04. Füzyon Kaynak Makineleri ve Saha Ekipmanları',
    ],
  },
  {
    id: 'montaj-kilavuzu',
    title: 'PE-RT & PP-R Montaj Kılavuzu',
    summary: 'Kaynak süreleri, basınç testleri ve şap altı uygulama kuralları.',
    fileInfo: 'PDF · 6.8 MB',
    iconName: 'hardhat',
    accentTone: 'tertiary',
    updatedAt: 'Şubat 2026 · Teknik Standart',
    sections: [
      '01. PP-R Füzyon Kaynak Sıcaklık (260°C) ve Isıtma/Soğuma Süreleri',
      '02. Hidrostatik İşletme Öncesi 1.5× Basınç Test Prosedürü',
      '03. Yerden Isıtma Loop Uzunlukları ve Şap Kalınlığı Tavsiyeleri',
      '04. Genleşme Kompanzasyonu ve Kelepçe Aralık Tabloları',
    ],
  },
  {
    id: 'akustik-rapor',
    title: 'Aqua Silent Akustik Raporları',
    summary: 'EN 14366 ses yalıtım test sonuçları ve teknik şartname.',
    fileInfo: 'PDF · 3.1 MB',
    iconName: 'shield',
    accentTone: 'secondary',
    updatedAt: 'Ocak 2026 · Akredite Test Raporu',
    sections: [
      '01. Fraunhofer IBP / EN 14366 Laboratuvar Ölçüm Metodolojisi',
      '02. 0.5 l/s, 1.0 l/s, 2.0 l/s ve 4.0 l/s Debilerde dB(A) Değerleri',
      '03. Çift Kelepçeli Akustik Sabitleme Detayları',
      '04. Hastane ve Otel İhale Teknik Şartname Metni',
    ],
  },
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: '29782-ihracatin-liderleri',
    category: 'İHRACAT',
    date: '04.11.2026',
    title: 'Formül Plastik, 2025 Yılı İhracatın Liderleri Arasında!',
    summary:
      'İhracat alanındaki istikrarlı başarısını sürdüren Formül Plastik, güçlü üretim altyapısı, geniş ürün yelpazesi ve uluslararası pazarlardaki etkinliğiyle sektörün önde gelen ihracatçı firmaları arasındaki konumunu bir kez daha pekiştirdi.',
    image: newsExportImg,
    remoteImageUrl:
      'https://www.formul.com.tr/images/uploads/ana_resim_3D642137-B020-1DB6-6F88-7FEAB6BEAB08.jpeg',
    sourceUrl:
      'https://www.formul.com.tr/tr/haber-detay/29782-formul-plastik-2025-yili-ihracatin-liderleri-arasinda',
    imageAlt: 'Formül Plastik 2025 Yılı İhracatın Liderleri ödülü',
    fullContent: [
      'İhracat alanındaki istikrarlı başarısını sürdüren Formül Plastik, güçlü üretim altyapısı, geniş ürün yelpazesi ve uluslararası pazarlardaki etkinliğiyle sektörün önde gelen ihracatçı firmaları arasındaki konumunu bir kez daha pekiştirdi.',
      '5 kıtada 90’dan fazla ülkeye PP-R, PVC, Aqua Silent sessiz boru, PE-RT yerden ısıtma ve pirinç kollektör sistemleri ihraç eden Formül Plastik; AEO (Yetkilendirilmiş Yükümlü) statüsü ile uluslararası lojistik süreçlerinde yüksek hız ve güvenilirlik sunmaktadır.',
    ],
  },
  {
    id: '29781-olagan-genel-kurul',
    category: 'YATIRIMCI İLİŞKİLERİ',
    date: '18.05.2026',
    title: '2025 Yılı Olağan Genel Kurul Toplantımızı Gerçekleştirdik',
    summary:
      'Formül Plastik ve Metal Sanayi A.Ş. olarak, 2025 Yılı Olağan Genel Kurul Toplantımızı Beylikdüzü Hilton Otel’de gerçekleştirdik. Toplantımıza Yönetim Kurulu Başkanımız Haydar Şahin, Yönetim Kurulu Üyelerimiz, Bakanlık Komiseri ve yatırımcılarımız katılım sağladı.',
    image: newsCampusImg,
    remoteImageUrl:
      'https://www.formul.com.tr/images/uploads/ana_resim_ADE5D821-7EAE-C9A0-2728-A5BA34A31860.jpg',
    sourceUrl:
      'https://www.formul.com.tr/tr/haber-detay/29781-2025-yili-olagan-genel-kurul-toplantimizi-gerceklestirdik',
    imageAlt: 'Formül Plastik 2025 Yılı Olağan Genel Kurul Toplantısı',
    fullContent: [
      'Formül Plastik ve Metal Sanayi A.Ş. olarak, 2025 Yılı Olağan Genel Kurul Toplantımızı Beylikdüzü Hilton Otel’de gerçekleştirdik. Toplantımıza Yönetim Kurulu Başkanımız Haydar Şahin, Yönetim Kurulu Üyelerimiz, Bakanlık Komiseri ve yatırımcılarımız katılım sağladı.',
      'Borsa İstanbul Ana Pazar’da FRMPL koduyla işlem gören şirketimizin 2025 yılı finansal sonuçları, faaliyet raporu ve yeni yatırım planları yatırımcılarımızın bilgisine sunularak oy çokluğuyla onaylandı.',
    ],
  },
  {
    id: '29778-metal-fabrikasi-temel-atma',
    category: 'YATIRIM',
    date: '29.04.2026',
    title: 'Formül Plastik Metal Fabrikası’nın Temeli Atıldı',
    summary:
      'Formül Plastik, üretim gücünü ve yatırım vizyonunu bir adım daha ileri taşıyacak olan Metal Fabrikası’nın temel atma törenini, yoğun katılımla gerçekleştirdi.',
    image: newsMetalImg,
    remoteImageUrl:
      'https://www.formul.com.tr/images/uploads/ana_resim_7A9D65B7-F1A3-C0E7-9908-F7475776B2C8.png',
    sourceUrl:
      'https://www.formul.com.tr/tr/haber-detay/29778-formul-plastik-metal-fabrikasinin-temeli-atildi',
    imageAlt: 'Formül Plastik Metal Fabrikası temel atma töreni',
    fullContent: [
      'Formül Plastik, üretim gücünü ve yatırım vizyonunu bir adım daha ileri taşıyacak olan Metal Fabrikası’nın temel atma törenini, yoğun katılımla gerçekleştirdi.',
      'Çerkezköy / Veliköy OSB bölgesinde hayata geçirilen yeni metal işleme tesisiyle MS58 pirinç insert, küresel vana ve debimetreli yerden ısıtma kollektörü üretim kapasitemiz önemli ölçüde artarak tüm bayilerimize ve ihracat pazarlarımıza kesintisiz tedarik sağlayacaktır.',
    ],
  },
  {
    id: '29772-2024-isib-odulu',
    category: 'İHRACAT',
    date: '08.05.2025',
    title: '2024 İSİB Ödülü',
    summary:
      'Formül Plastik ailesi olarak, 2024 yılında İklimlendirme Sanayi İhracatçıları Birliği (İSİB) tarafından "En Çok Plastik Boru ve Bağlantı Elemanları İhracatı Yapan Firma" ödülüne layık görülmenin haklı gururunu yaşıyoruz.',
    image: newsExportImg,
    remoteImageUrl:
      'https://www.formul.com.tr/images/uploads/ana_resim_4A9E3FF0-B566-5039-2587-FE40898673E6.JPG',
    sourceUrl:
      'https://www.formul.com.tr/tr/haber-detay/29772-2024-isib-odulu',
    imageAlt: 'Formül Plastik 2024 İSİB İhracat Ödülü',
    fullContent: [
      'Formül Plastik ailesi olarak, 2024 yılında İklimlendirme Sanayi İhracatçıları Birliği (İSİB) tarafından "En Çok Plastik Boru ve Bağlantı Elemanları İhracatı Yapan Firma" ödülüne layık görülmenin haklı gururunu yaşıyoruz.',
      'Uluslararası TSE, AENOR, DVGW, CSTB ve GOST-R kalite belgelerimizle küresel tesisat pazarlarında Türk mühendisliğini temsil etmeye devam ediyoruz.',
    ],
  },
  {
    id: '29771-2025-ish-frankfurt',
    category: 'FUAR',
    date: '28.03.2025',
    title: '2025 ISH Frankfurt Fuarı',
    summary:
      "Isıtma, havalandırma, klima ve su teknolojileri dünyasının kalbi, 17-21 Mart tarihleri arasında Frankfurt'ta attı!",
    image: heroPipingImg,
    remoteImageUrl:
      'https://www.formul.com.tr/images/uploads/ana_resim_E0BD12B8-33F5-33DD-6B92-ED8255ECE553.jpeg',
    sourceUrl:
      'https://www.formul.com.tr/tr/haber-detay/29771-2025-ish-frankfurt-fuari',
    imageAlt: '2025 ISH Frankfurt Fuarı Formül Plastik standı',
    fullContent: [
      "Isıtma, havalandırma, klima ve su teknolojileri dünyasının kalbi, 17-21 Mart tarihleri arasında Frankfurt'ta attı!",
      'Dünyanın önde gelen tesisat ve iklimlendirme profesyonelleriyle buluştuğumuz ISH Frankfurt’ta PP-R boru sistemlerimizi, Aqua Silent sessiz atık su serimizi ve yerden ısıtma çözümlerimizi tanıttık.',
    ],
  },
  {
    id: '29755-2024-dubai-big-5',
    category: 'FUAR',
    date: '27.12.2024',
    title: '2024 Dubai Big 5 Fuarı',
    summary:
      'Yapı ve inşaat sektörünün en önemli etkinliklerinden biri olan Big 5 Uluslararası Yapı ve İnşaat Fuarı bu yıl 26-29 Kasım tarihleri arasında Dubai Ticaret Merkezi’nde düzenlendi. 45. kez düzenlenen fuara dünyanın dört bir yanından ziyaretçiler katıldı.',
    image: heroFactoryImg,
    remoteImageUrl:
      'https://www.formul.com.tr/images/uploads/ana_resim_BD5CCB57-E818-C29C-3763-0015331710FC.jpg',
    sourceUrl:
      'https://www.formul.com.tr/tr/haber-detay/29755-2024-dubai-big-5-fuari',
    imageAlt: '2024 Dubai Big 5 Fuarı Formül Plastik',
    fullContent: [
      'Yapı ve inşaat sektörünün en önemli etkinliklerinden biri olan Big 5 Uluslararası Yapı ve İnşaat Fuarı bu yıl 26-29 Kasım tarihleri arasında Dubai Ticaret Merkezi’nde düzenlendi. 45. kez düzenlenen fuara dünyanın dört bir yanından ziyaretçiler katıldı.',
      'Orta Doğu ve Afrika pazarlarındaki iş ortaklarımızla bir araya gelerek yüksek sıcaklığa ve basınca dayanıklı yeni nesil boru çözümlerimizi sunduk.',
    ],
  },
  {
    id: '29735-2023-isib-odulu',
    category: 'İHRACAT',
    date: '19.04.2024',
    title: '2023 İSİB Ödülü',
    summary:
      'Formül Plastik, 2023 yılında “En Çok Plastik Boru ve Bağlantı Elemanları İhracatı Yapan Firma” olarak ödüllendirildi.',
    image: newsExportImg,
    remoteImageUrl:
      'https://www.formul.com.tr/images/uploads/ana_resim_565E3D65-349C-6514-8179-31FC22149C12.jpg',
    sourceUrl:
      'https://www.formul.com.tr/tr/haber-detay/29735-2023-isib-odulu',
    imageAlt: 'Formül Plastik 2023 İSİB İhracat Ödülü',
    fullContent: [
      'Formül Plastik, 2023 yılında “En Çok Plastik Boru ve Bağlantı Elemanları İhracatı Yapan Firma” olarak ödüllendirildi.',
      'Yıllardır aralıksız sürdürdüğümüz ihracat liderliği vizyonumuzla Türkiye ekonomisine ve sektörümüze katma değer üretmeye devam ediyoruz.',
    ],
  },
  {
    id: '29733-arel-universitesi',
    category: 'KURUMSAL',
    date: '29.03.2024',
    title: "İstanbul Arel Üniversitesi'ni Ağırladık",
    summary:
      'İstanbul Arel Üniversitesi Biyomedikal Mühendisliği öğrencilerini ve akademisyenlerini fabrikamızda ağırladık.',
    image: newsCampusImg,
    remoteImageUrl:
      'https://www.formul.com.tr/images/uploads/ana_resim_565F3970-16FA-B6D9-CCD4-F39514ED2094.jpg',
    sourceUrl:
      'https://www.formul.com.tr/tr/haber-detay/29733-istanbul-arel-universitesini-agirladik',
    imageAlt: "İstanbul Arel Üniversitesi öğrencilerinin Formül Plastik fabrika ziyareti",
    fullContent: [
      'İstanbul Arel Üniversitesi Biyomedikal Mühendisliği öğrencilerini ve akademisyenlerini fabrikamızda ağırladık.',
      'Üniversite-sanayi iş birliği kapsamında gerçekleşen teknik gezide öğrencilerimiz ekstrüzyon hatlarımızı, enjeksiyon kalıp teknolojilerimizi ve akredite kalite kontrol laboratuvarımızı yerinde inceledi.',
    ],
  },
  {
    id: '29732-2024-milano-mce',
    category: 'FUAR',
    date: '27.03.2024',
    title: '2024 Milano MCE Fuarı',
    summary:
      "12-15 Mart 2024 tarihleri arasında İtalya’nın Milano şehrinde Fiera Milano'da gerçekleşen MCE Mostra Convegno Expocomfort Fuarı'ndaydık.",
    image: heroHeatingImg,
    remoteImageUrl:
      'https://www.formul.com.tr/images/uploads/ana_resim_04BC6315-0CDA-BE80-4040-5825C8132E03.jpg',
    sourceUrl:
      'https://www.formul.com.tr/tr/haber-detay/29732-2024-milano-mce-fuari',
    imageAlt: '2024 Milano MCE Expocomfort Fuarı Formül Plastik',
    fullContent: [
      "12-15 Mart 2024 tarihleri arasında İtalya’nın Milano şehrinde Fiera Milano'da gerçekleşen MCE Mostra Convegno Expocomfort Fuarı'ndaydık.",
      'Avrupa sıhhi tesisat ve ısıtma sektörünün prestijli buluşmasında küresel bayilerimizle yeni dönem tedarik anlaşmalarımızı değerlendirdik.',
    ],
  },
  {
    id: '29730-2023-dubai-big-5',
    category: 'FUAR',
    date: '18.12.2023',
    title: '2023 Dubai Big 5 Fuarı',
    summary:
      "4-7 Aralık tarihleri arasında Dubai Ticaret Merkezi'nde gerçekleşen Big 5 Uluslararası Yapı ve İnşaat Fuarında sıcak ve soğuk su dağıtımında kullanılan PPR boru ve ek parçaları ile PVC boru ve ek parçaları ürünlerimizi sergiledik.",
    image: productPprImg,
    remoteImageUrl:
      'https://www.formul.com.tr/images/uploads/ana_resim_979AAA50-F17D-7172-B4F5-72D492829656.jpeg',
    sourceUrl:
      'https://www.formul.com.tr/tr/haber-detay/29730-2023-dubai-big-5-fuari',
    imageAlt: '2023 Dubai Big 5 Fuarı Formül Plastik standı',
    fullContent: [
      "4-7 Aralık tarihleri arasında Dubai Ticaret Merkezi'nde gerçekleşen Big 5 Uluslararası Yapı ve İnşaat Fuarında sıcak ve soğuk su dağıtımında kullanılan PPR boru ve ek parçaları ile PVC boru ve ek parçaları ürünlerimizi sergiledik.",
    ],
  },
  {
    id: '29729-2023-ustalar-ligi',
    category: 'ETKİNLİK',
    date: '10.11.2023',
    title: '2023 Ustalar Ligi',
    summary:
      "Formül Plastik ve diğer sponsorların desteğiyle gerçekleşen Ustalar Ligi ve Geleceğin Ustaları yarışmaları 25-26 Ekim 2023 tarihlerinde ISK-SODEX Arena'da düzenlendi.",
    image: newsCampusImg,
    remoteImageUrl:
      'https://www.formul.com.tr/images/uploads/ana_resim_2D1EA667-84F8-F534-009C-54B0BD3006FA.jpg',
    sourceUrl:
      'https://www.formul.com.tr/tr/haber-detay/29729-2023-ustalar-ligi',
    imageAlt: '2023 Ustalar Ligi ISK-SODEX Arena Formül Plastik',
    fullContent: [
      "Formül Plastik ve diğer sponsorların desteğiyle gerçekleşen Ustalar Ligi ve Geleceğin Ustaları yarışmaları 25-26 Ekim 2023 tarihlerinde ISK-SODEX Arena'da düzenlendi.",
      'Tesisat sektörünün sahadaki emektar ustalarına ve meslek lisesi öğrencilerine destek vermekten gurur duyuyoruz.',
    ],
  },
];

export const FACTORY_LOCATIONS: FactoryLocation[] = [
  {
    id: 'istanbul-hq',
    tag: 'MERKEZ',
    name: 'MERKEZ OFİS',
    address:
      'Cumhuriyet Mah. Gürpınar Yolu Cad. Kaya Milenyum İş Merkezi K:8 N:5A/144 Büyükçekmece/İSTANBUL',
    phone: '+90 212 876 12 60',
    fax: '+90 212 876 12 59',
    email: 'info@formul.com.tr',
    description:
      'Yönetim kurulu, yurt içi bayi koordinasyonu, ihracat operasyonları ve yatırımcı ilişkileri merkezi.',
    iconName: 'building',
    accentTone: 'primary',
  },
  {
    id: 'plant-1',
    tag: '1. TESİS',
    name: 'PLASTİK FABRİKASI',
    address: 'Veliköy OSB Sanayi Bulvarı N:19/4A Çerkezköy/TEKİRDAĞ',
    phone: '+90 282 746 15 60',
    fax: '+90 282 746 15 59',
    email: 'info@formul.com.tr',
    description:
      'PP-R kompozit borular, enjeksiyon ek parçalar, PE-RT yerden ısıtma boruları ve kendi bünyemizdeki çok gözlü kalıphane.',
    iconName: 'factory',
    accentTone: 'primary',
  },
  {
    id: 'plant-2',
    tag: '2. TESİS',
    name: 'PVC FABRİKASI',
    address: 'Veliköy OSB Sanayi Bulvarı 2. Cad. N:19/1 Çerkezköy/TEKİRDAĞ',
    phone: '+90 282 746 15 54',
    fax: '+90 282 746 15 59',
    email: 'pvc-sube@formul.com.tr',
    description:
      'Aqua Silent 3 katmanlı sessiz atık su sistemleri ve TS EN 1329 standardında yüksek dayanımlı PVC tahliye hatları.',
    iconName: 'cog',
    accentTone: 'primary',
  },
  {
    id: 'plant-3',
    tag: '3. TESİS',
    name: 'METAL FABRİKASI',
    address: 'Gazi Osmanpaşa OSB 1. Cad. N:135 Çerkezköy/TEKİRDAĞ',
    phone: '+90 282 758 25 06',
    fax: '+90 282 758 25 05',
    email: 'metal-sube@formul.com.tr',
    description:
      'MS58 pirinç insertler, küresel vanalar, debimetreli yerden ısıtma kollektörleri ve kombi bağlantı setleri üretimi.',
    iconName: 'gauge',
    accentTone: 'tertiary',
  },
];

export interface InvestorReport {
  id: string;
  category: string;
  period: string;
  title: string;
  fileInfo: string;
  summary: string;
}

export const INVESTOR_REPORTS: InvestorReport[] = [
  {
    id: 'faaliyet-2025',
    category: 'FAALİYET RAPORU',
    period: '2025 Yıllık',
    title: '2025 Yılı Yönetim Kurulu Faaliyet Raporu',
    fileInfo: 'PDF · 6.4 MB · KAP Onaylı',
    summary:
      'Üretim kapasitesi, 90+ ülkeye ihracat performansı, Ar-Ge projeleri ve yatırım gerçekleşmeleri.',
  },
  {
    id: 'finansal-2025',
    category: 'FİNANSAL TABLO',
    period: '2025 / Q4',
    title: 'Bağımsız Denetimden Geçmiş Finansal Tablolar ve Dipnotlar',
    fileInfo: 'PDF · 4.8 MB · TFRS Uyumlu',
    summary:
      'Konsolide finansal durum tablosu, gelir tablosu, nakit akışları ve sermaye yapısı analizi.',
  },
  {
    id: 'fon-kullanimi',
    category: 'İZAHNAME & FON',
    period: '2026 / Q1',
    title: 'Halka Arz Fon Kullanım Yeri Değerlendirme Raporu',
    fileInfo: 'PDF · 2.1 MB · Denetim Komitesi',
    summary:
      'Yeni metal fabrikası yatırımı, ekstrüzyon hat modernizasyonu ve işletme sermayesi dağılımı.',
  },
  {
    id: 'esas-sozlesme',
    category: 'KURUMSAL YÖNETİM',
    period: 'Güncel 2026',
    title: 'Şirket Esas Sözleşmesi ve Kurumsal Yönetim İlkeleri',
    fileInfo: 'PDF · 1.9 MB · Sicil Onaylı',
    summary:
      'Pay grupları, yönetim kurulu yetkileri, genel kurul işleyişi ve kâr dağıtım politikası.',
  },
];

export interface KapDisclosure {
  date: string;
  code: string;
  title: string;
  detail: string;
}

export const KAP_DISCLOSURES: KapDisclosure[] = [
  {
    date: '07.05.2026',
    code: 'ÖDA · Yatırım',
    title: 'Çerkezköy OSB Yeni Metal İşleme Tesisi İnşaat Başlangıcı',
    detail:
      'MS58 pirinç kollektör ve vana üretim kapasitesini %65 artıracak yeni metal fabrikasının temel atma süreci tamamlanmıştır.',
  },
  {
    date: '14.03.2026',
    code: 'FR · Genel Kurul',
    title: '2025 Yılı Olağan Genel Kurul Toplantı Sonuçları Tescili',
    detail:
      'Finansal tabloların onayı, bağımsız denetim kuruluşu seçimi ve yönetim kurulu kararları tescil edilerek KAP’ta yayımlanmıştır.',
  },
  {
    date: '02.01.2026',
    code: 'ÖDA · Pay Piyasası',
    title: 'Borsa İstanbul Ana Pazar (FRMPL) İşlem Başlangıcı',
    detail:
      '160.000.000 TL ödenmiş sermayeli Formül Plastik ve Metal Sanayi A.Ş. payları FRMPL koduyla Borsa İstanbul’da işlem görmeye başlamıştır.',
  },
];

export const CAREER_AREAS = [
  {
    num: '01',
    department: 'Üretim & Kalıp Teknolojileri',
    location: 'Veliköy & Gaziosmanpaşa OSB · Tekirdağ',
    roles: 'Ekstrüzyon Operatörü, Enjeksiyon Kalıp Ustası, CNC Metal İşleme Operatörü',
  },
  {
    num: '02',
    department: 'Kalite Güvence & Ar-Ge Laboratuvarı',
    location: 'Çerkezköy OSB · Tekirdağ',
    roles: 'Polimer Kalite Mühendisi, Hidrostatik Test Uzmanı, TSE/AENOR Uyum Uzmanı',
  },
  {
    num: '03',
    department: 'Yurt İçi Bayi Ağı & İhracat Satış',
    location: 'Büyükçekmece Merkez · İstanbul',
    roles: 'Bölge Bayi Yöneticisi, İhracat Bölge Müdürü (EMEA / BDT), B2B Satış Destek',
  },
  {
    num: '04',
    department: 'Lojistik, Planlama & Finans',
    location: 'İstanbul & Tekirdağ Kampüsleri',
    roles: 'Üretim Planlama Mühendisi, AEO Dış Ticaret Uzmanı, Finansal Raporlama Uzmanı',
  },
];

