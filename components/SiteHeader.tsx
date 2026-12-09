'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  ChevronDown,
  Facebook,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  Menu,
  Phone,
  X,
  Youtube,
} from 'lucide-react';
import FormulLogo from './FormulLogo';

type MegaMenuKey = 'kurumsal' | 'sistemler' | 'bayi' | null;
type SiteLang = 'TR' | 'EN' | 'ES' | 'RU';

const LANG_LABELS: Record<
  SiteLang,
  {
    kurumsal: string;
    sistemler: string;
    uretim: string;
    ihracat: string;
    bayi: string;
    iletisim: string;
    bayiGirisi: string;
    investor: string;
    catalog: string;
    career: string;
  }
> = {
  TR: {
    kurumsal: 'Kurumsal',
    sistemler: 'Sistemler',
    uretim: 'Üretim',
    ihracat: 'İhracat',
    bayi: 'Bayi Ağı',
    iletisim: 'İletişim',
    bayiGirisi: 'Bayi Girişi',
    investor: 'Yatırımcı İlişkileri (FRMPL)',
    catalog: 'E-Katalog',
    career: 'Kariyer',
  },
  EN: {
    kurumsal: 'Corporate',
    sistemler: 'Systems',
    uretim: 'Production',
    ihracat: 'Export',
    bayi: 'Dealer Network',
    iletisim: 'Contact',
    bayiGirisi: 'Dealer Login',
    investor: 'Investor Relations (FRMPL)',
    catalog: 'E-Catalog',
    career: 'Careers',
  },
  ES: {
    kurumsal: 'Corporativo',
    sistemler: 'Sistemas',
    uretim: 'Producción',
    ihracat: 'Exportación',
    bayi: 'Red Comercial',
    iletisim: 'Contacto',
    bayiGirisi: 'Acceso Portal',
    investor: 'Inversores (FRMPL)',
    catalog: 'Catálogo',
    career: 'Empleo',
  },
  RU: {
    kurumsal: 'О компании',
    sistemler: 'Системы',
    uretim: 'Производство',
    ihracat: 'Экспорт',
    bayi: 'Дилерская сеть',
    iletisim: 'Контакты',
    bayiGirisi: 'Вход дилера',
    investor: 'Инвесторам (FRMPL)',
    catalog: 'Каталог',
    career: 'Карьера',
  },
};

const SOCIAL_LINKS = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/formulplastik',
    icon: Linkedin,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/formulplastik',
    icon: Instagram,
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@formulplastik',
    icon: Youtube,
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/formulplastik',
    icon: Facebook,
  },
];

const KURUMSAL_COMPANY_LINKS = [
  {
    href: '/kurumsal#hakkimizda',
    title: 'Hakkımızda & Tarihçe',
    desc: "1992'den bugüne kalıp atölyesinden entegre sanayi liderliğine",
  },
  {
    href: '/yatirimci-iliskileri',
    title: 'Yatırımcı İlişkileri (FRMPL)',
    desc: 'Borsa İstanbul Ana Pazar, finansal raporlar ve KAP açıklamaları',
  },
  {
    href: '/kurumsal#tesisler',
    title: 'Üretim Kampüsleri',
    desc: 'Veliköy ve Gaziosmanpaşa OSB’de 3 modern üretim tesisi',
  },
  {
    href: '/kurumsal#kariyer',
    title: 'Kariyer & İnsan Kaynakları',
    desc: 'Üretim, mühendislik ve satış kadrolarımıza açık pozisyonlar',
  },
];

const KURUMSAL_QUALITY_LINKS = [
  {
    href: '/surdurulebilirlik',
    title: 'Sürdürülebilirlik & Çevre',
    desc: 'Çatı GES, kapalı devre su ve %100 geri dönüştürülebilir polimer',
  },
  {
    href: '/kurumsal#kalite',
    title: 'Uluslararası Belgeler',
    desc: 'TSE, AENOR, DVGW, CSTB, ISO 9001, ISO 27001 ve GOST-R',
  },
  {
    href: '/#haberler',
    title: 'Haberler & Duyurular',
    desc: 'Yeni metal fabrikası yatırımı ve İSİB ihracat ödülleri',
  },
  {
    href: '/#dokumanlar',
    title: 'Teknik Döküman Merkezi',
    desc: '2026 ürün kataloğu, montaj kılavuzları ve akustik raporlar',
  },
];

const SISTEMLER_WATER_LINKS = [
  {
    href: '/urun-sistemleri?cat=water#urun-katalog',
    title: 'PP-R Boru ve Ek Parçalar',
    meta: 'Ø 20 – 160 mm · PN10–PN25 · AENOR / TSE',
  },
  {
    href: '/urun-sistemleri?cat=water#urun-katalog',
    title: 'Aqua Silent Sessiz Boru',
    meta: 'Ø 50 – 200 mm · 14 dB(A) · 3 Katmanlı',
  },
  {
    href: '/urun-sistemleri?cat=water#urun-katalog',
    title: 'PVC Atık Su Sistemleri',
    meta: 'Ø 50 – 315 mm · TS EN 1329-1 · BD / B Sınıfı',
  },
];

const SISTEMLER_HEATING_LINKS = [
  {
    href: '/urun-sistemleri?cat=heating#urun-katalog',
    title: 'PE-RT Yerden Isıtma',
    meta: '16×2 mm · 5 Katman EVOH Oksijen Bariyerli',
  },
  {
    href: '/urun-sistemleri?cat=heating#urun-katalog',
    title: 'Metal Kollektör ve Vanalar',
    meta: 'MS58 Pirinç · 2–12 Ağız Debimetreli CNC',
  },
  {
    href: '/urun-sistemleri?cat=heating#urun-katalog',
    title: 'Tesisat Aksesuar Grubu',
    meta: 'Füzyon Kaynak Makineleri & Saha Ekipmanları',
  },
];

const BAYI_NETWORK_LINKS = [
  {
    href: '/bayi#bayilerimiz',
    title: 'Bayilerimiz',
    desc: 'Türkiye geneli yetkili bölge bayileri ve dağıtım noktaları',
  },
  {
    href: '/bayi#bayimiz-olun',
    title: 'Bayi Üyeliği / Bayimiz Olun',
    desc: 'Yeni bayilik başvurusu, ticari şartlar ve bölge temsilciliği',
  },
  {
    href: '/bayi#sevkiyat',
    title: 'Bayilik Avantajları & Lojistik',
    desc: 'Veliköy ve Çerkezköy OSB depolarından 48 saatte planlı sevkiyat',
  },
];

const BAYI_SUPPORT_LINKS = [
  {
    href: '/bayi#bayi-girisi',
    title: 'B2B Bayi Portalı Girişi',
    desc: 'Online sipariş, anlık stok sorgulama ve cari hesap ekranı',
  },
  {
    href: '/#dokumanlar',
    title: '2026 Bayi Fiyat Listeleri',
    desc: 'PP-R, PVC, PE-RT ve pirinç grup güncel iskonto katalogları',
  },
  {
    href: '/#teklif-formu',
    title: 'Bayi Üyeliği Ön Başvurusu',
    desc: 'Yetkili bayi ağımıza katılmak için hızlı ticari ön kayıt formu',
  },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<MegaMenuKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState<MegaMenuKey>(null);
  const [activeLang, setActiveLang] = useState<SiteLang>('TR');
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  const t = LANG_LABELS[activeLang];

  const handleLangSelect = (lang: SiteLang) => {
    setActiveLang(lang);
  };

  useEffect(() => {
    document.documentElement.lang = activeLang.toLowerCase();
  }, [activeLang]);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const handleMenuEnter = (menu: Exclude<MegaMenuKey, null>) => {
    clearCloseTimer();
    setOpenMenu(menu);
  };

  const handleMenuLeave = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenMenu(null);
    }, 140);
  };

  const closeAllMenus = () => {
    clearCloseTimer();
    setOpenMenu(null);
    setMobileMenuOpen(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileMenuOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onClickOutside);
      clearCloseTimer();
    };
  }, []);

  return (
    <header
      ref={headerRef}
      onMouseLeave={handleMenuLeave}
      className="sticky top-0 z-50 bg-light-surface/95 backdrop-blur-md border-b border-light-surface-container"
    >
      {/* Green Utility Topbar */}
      <div className="bg-light-primary text-light-on-primary border-b border-white/10">
        <div className="max-w-[1360px] mx-auto px-4 lg:px-6 h-9 lg:h-10 flex items-center justify-between gap-3">
          {/* Left: Direct Contact + Utility Links */}
          <div className="flex items-center gap-4 min-w-0">
            <a
              href="tel:+902128761260"
              className="hidden sm:inline-flex items-center gap-1.5 font-label text-xs font-semibold text-white/95 hover:text-white transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-white/85" aria-hidden="true" />
              <span>+90 212 876 12 60</span>
            </a>

            <a
              href="mailto:satis@formul.com.tr"
              className="hidden md:inline-flex items-center gap-1.5 font-label text-xs font-semibold text-white/95 hover:text-white transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-white/85" aria-hidden="true" />
              <span>satis@formul.com.tr</span>
            </a>

            <div className="hidden xl:flex items-center gap-4 pl-4 border-l border-white/20">
              <Link
                href="/yatirimci-iliskileri"
                onClick={closeAllMenus}
                className="font-label text-xs font-semibold text-white/90 hover:text-white hover:underline whitespace-nowrap transition-colors"
              >
                {t.investor}
              </Link>
              <Link
                href="/#dokumanlar"
                onClick={closeAllMenus}
                className="font-label text-xs font-semibold text-white/90 hover:text-white hover:underline whitespace-nowrap transition-colors"
              >
                {t.catalog}
              </Link>
              <Link
                href="/kurumsal#kariyer"
                onClick={closeAllMenus}
                className="font-label text-xs font-semibold text-white/90 hover:text-white hover:underline whitespace-nowrap transition-colors"
              >
                {t.career}
              </Link>
            </div>
          </div>

          {/* Right: Social Media + Multi-Language Switcher */}
          <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto">
            <div className="flex items-center gap-1" aria-label="Sosyal Medya Hesapları">
              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Formül Plastik ${item.name}`}
                    className="w-7 h-7 rounded inline-flex items-center justify-center text-white/90 hover:text-white hover:bg-white/15 transition-colors"
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <span className="hidden sm:block h-4 w-px bg-white/25" aria-hidden="true" />

            <div
              className="inline-flex items-center gap-1"
              role="group"
              aria-label="Dil Seçimi"
            >
              <Globe className="w-3.5 h-3.5 text-white/85 mr-0.5 hidden sm:block" aria-hidden="true" />
              {(['TR', 'EN', 'ES', 'RU'] as SiteLang[]).map((lang) => {
                const isActive = activeLang === lang;
                return (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => handleLangSelect(lang)}
                    aria-pressed={isActive}
                    className={`px-2 py-0.5 rounded font-label text-[11px] uppercase tracking-wider transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-white text-light-primary font-bold'
                        : 'text-white/90 hover:text-white hover:bg-white/15 font-semibold'
                    }`}
                  >
                    {lang}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-[1360px] mx-auto px-4 lg:px-6 h-16 lg:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Logo */}
        <Link
          href="/"
          onClick={closeAllMenus}
          className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-light-primary rounded"
          aria-label="Formül Plastik Ana Sayfa"
        >
          <FormulLogo className="h-7 lg:h-9 w-auto object-contain" />
        </Link>

        {/* Zone 2: 6-Item Extra-Heavy Uppercase Navigation with Mega Menu Triggers */}
        <nav aria-label="Ana Navigasyon" className="hidden lg:flex items-center gap-5 xl:gap-7">
          <button
            type="button"
            onMouseEnter={() => handleMenuEnter('kurumsal')}
            onClick={() =>
              setOpenMenu((prev) => (prev === 'kurumsal' ? null : 'kurumsal'))
            }
            aria-expanded={openMenu === 'kurumsal'}
            aria-haspopup="true"
            className={`inline-flex items-center gap-1 font-label text-[15px] font-extrabold uppercase tracking-wider whitespace-nowrap shrink-0 py-2 transition-colors duration-150 cursor-pointer ${
              openMenu === 'kurumsal' ||
              pathname === '/kurumsal' ||
              pathname === '/surdurulebilirlik' ||
              pathname === '/yatirimci-iliskileri'
                ? 'text-light-primary'
                : 'text-light-on-surface hover:text-light-primary'
            }`}
          >
            <span>{t.kurumsal}</span>
            <ChevronDown
              strokeWidth={2.5}
              className={`w-4 h-4 transition-transform duration-150 ${
                openMenu === 'kurumsal' ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            onMouseEnter={() => handleMenuEnter('sistemler')}
            onClick={() =>
              setOpenMenu((prev) => (prev === 'sistemler' ? null : 'sistemler'))
            }
            aria-expanded={openMenu === 'sistemler'}
            aria-haspopup="true"
            className={`inline-flex items-center gap-1 font-label text-[15px] font-extrabold uppercase tracking-wider whitespace-nowrap shrink-0 py-2 transition-colors duration-150 cursor-pointer ${
              openMenu === 'sistemler' || pathname === '/urun-sistemleri'
                ? 'text-light-primary'
                : 'text-light-on-surface hover:text-light-primary'
            }`}
          >
            <span>{t.sistemler}</span>
            <ChevronDown
              strokeWidth={2.5}
              className={`w-4 h-4 transition-transform duration-150 ${
                openMenu === 'sistemler' ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          <Link
            href="/kurumsal#tesisler"
            onMouseEnter={() => setOpenMenu(null)}
            onClick={closeAllMenus}
            className="font-label text-[15px] font-extrabold uppercase tracking-wider text-light-on-surface hover:text-light-primary whitespace-nowrap shrink-0 py-2 transition-colors duration-150"
          >
            {t.uretim}
          </Link>

          <Link
            href="/kurumsal#ihracat"
            onMouseEnter={() => setOpenMenu(null)}
            onClick={closeAllMenus}
            className="font-label text-[15px] font-extrabold uppercase tracking-wider text-light-on-surface hover:text-light-primary whitespace-nowrap shrink-0 py-2 transition-colors duration-150"
          >
            {t.ihracat}
          </Link>

          <button
            type="button"
            onMouseEnter={() => handleMenuEnter('bayi')}
            onClick={() => setOpenMenu((prev) => (prev === 'bayi' ? null : 'bayi'))}
            aria-expanded={openMenu === 'bayi'}
            aria-haspopup="true"
            className={`inline-flex items-center gap-1 font-label text-[15px] font-extrabold uppercase tracking-wider whitespace-nowrap shrink-0 py-2 transition-colors duration-150 cursor-pointer ${
              openMenu === 'bayi' || pathname === '/bayi'
                ? 'text-light-primary'
                : 'text-light-on-surface hover:text-light-primary'
            }`}
          >
            <span>{t.bayi}</span>
            <ChevronDown
              strokeWidth={2.5}
              className={`w-4 h-4 transition-transform duration-150 ${
                openMenu === 'bayi' ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          <Link
            href="/iletisim"
            onMouseEnter={() => setOpenMenu(null)}
            onClick={closeAllMenus}
            aria-current={pathname === '/iletisim' ? 'page' : undefined}
            className={`font-label text-[15px] font-extrabold uppercase tracking-wider whitespace-nowrap shrink-0 py-2 transition-colors duration-150 ${
              pathname === '/iletisim'
                ? 'text-light-primary'
                : 'text-light-on-surface hover:text-light-primary'
            }`}
          >
            {t.iletisim}
          </Link>
        </nav>

        {/* Zone 3: Primary Action (Bayi Girişi) + Mobile Trigger */}
        <div className="flex items-center gap-2 lg:gap-3 shrink-0">
          <Link
            href="/bayi#bayi-girisi"
            onClick={closeAllMenus}
            className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-4 py-2 lg:px-6 lg:py-2.5 rounded-lg hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-light-primary"
          >
            <span className="font-label text-xs lg:text-[15px] font-extrabold uppercase tracking-wider">
              {t.bayiGirisi}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Menüyü kapat' : 'Menüyü aç'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-light-on-surface hover:bg-light-surface-container-low transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu Panel */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            key={openMenu}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={clearCloseTimer}
            onMouseLeave={handleMenuLeave}
            className="hidden lg:block absolute left-0 right-0 top-full bg-light-surface border-t border-b border-light-surface-container-high shadow-lg"
          >
            <div className="max-w-[1360px] mx-auto px-6 py-8">
              {openMenu === 'kurumsal' && (
                <div className="grid grid-cols-12 gap-6">
                  <div className="col-span-4 flex flex-col gap-2.5">
                    <span className="font-label text-label-sm text-light-primary uppercase px-1 pb-1">
                      Şirket &amp; Yönetim
                    </span>
                    <div className="flex flex-col gap-2">
                      {KURUMSAL_COMPANY_LINKS.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={closeAllMenus}
                          className="group p-3.5 rounded-lg bg-light-surface-container-low hover:bg-light-surface-container transition-colors flex flex-col gap-0.5"
                        >
                          <span className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                            {item.title}
                          </span>
                          <span className="font-body text-body-md text-light-on-surface-variant text-sm">
                            {item.desc}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-4 flex flex-col gap-2.5">
                    <span className="font-label text-label-sm text-light-primary uppercase px-1 pb-1">
                      Sürdürülebilirlik &amp; Kalite
                    </span>
                    <div className="flex flex-col gap-2">
                      {KURUMSAL_QUALITY_LINKS.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={closeAllMenus}
                          className="group p-3.5 rounded-lg bg-light-surface-container-low hover:bg-light-surface-container transition-colors flex flex-col gap-0.5"
                        >
                          <span className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                            {item.title}
                          </span>
                          <span className="font-body text-body-md text-light-on-surface-variant text-sm">
                            {item.desc}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-4 bg-light-inverse-surface text-light-inverse-on-surface rounded-lg p-6 flex flex-col justify-between gap-5">
                    <div className="flex flex-col gap-2">
                      <span className="font-label text-label-sm text-light-inverse-primary uppercase tabular-nums">
                        BORSA İSTANBUL ANA PAZAR · FRMPL
                      </span>
                      <h3 className="font-headline text-title-lg text-light-inverse-on-surface">
                        Yatırımcı İlişkileri Merkezi
                      </h3>
                      <p className="font-body text-body-md text-light-inverse-on-surface/80">
                        160.000.000 TL ödenmiş sermaye, TFRS finansal tablolar, faaliyet
                        raporları ve KAP özel durum açıklamaları.
                      </p>
                    </div>
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between text-xs font-label text-light-inverse-on-surface/75 border-t border-light-inverse-on-surface/15 pt-3">
                        <span>Yatırımcı E-Posta</span>
                        <span className="text-light-inverse-on-surface font-semibold">
                          yatirimciiliskileri@formul.com.tr
                        </span>
                      </div>
                      <Link
                        href="/yatirimci-iliskileri"
                        onClick={closeAllMenus}
                        className="inline-flex items-center justify-between gap-2 bg-light-primary-container text-light-on-primary px-5 py-3 rounded-lg hover:bg-light-primary transition-colors font-label text-label-lg uppercase tracking-wide"
                      >
                        <span>Yatırımcı Sayfasına Git</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {openMenu === 'sistemler' && (
                <div className="grid grid-cols-12 gap-6">
                  <div className="col-span-4 flex flex-col gap-2.5">
                    <span className="font-label text-label-sm text-light-primary uppercase px-1 pb-1">
                      Temiz &amp; Atık Su Sistemleri
                    </span>
                    <div className="flex flex-col gap-2">
                      {SISTEMLER_WATER_LINKS.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={closeAllMenus}
                          className="group p-3.5 rounded-lg bg-light-surface-container-low hover:bg-light-surface-container transition-colors flex flex-col gap-1"
                        >
                          <span className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                            {item.title}
                          </span>
                          <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                            {item.meta}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-4 flex flex-col gap-2.5">
                    <span className="font-label text-label-sm text-light-tertiary uppercase px-1 pb-1">
                      Isıtma &amp; Metal Kollektörler
                    </span>
                    <div className="flex flex-col gap-2">
                      {SISTEMLER_HEATING_LINKS.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={closeAllMenus}
                          className="group p-3.5 rounded-lg bg-light-surface-container-low hover:bg-light-surface-container transition-colors flex flex-col gap-1"
                        >
                          <span className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                            {item.title}
                          </span>
                          <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                            {item.meta}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-4 bg-light-surface-container-low rounded-lg p-6 flex flex-col justify-between gap-4">
                    <div className="flex flex-col gap-2.5">
                      <span className="font-label text-label-sm text-light-primary uppercase">
                        Mühendislik &amp; Şartname
                      </span>
                      <Link
                        href="/urun-sistemleri#teknik-tablo"
                        onClick={closeAllMenus}
                        className="flex items-center justify-between gap-2 p-3.5 rounded-lg bg-light-surface hover:bg-light-surface-container transition-colors text-light-on-surface"
                      >
                        <span className="font-label text-label-lg">Çap &amp; Basınç Tablosu</span>
                        <ArrowRight className="w-4 h-4 text-light-primary" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/#dokumanlar"
                        onClick={closeAllMenus}
                        className="flex items-center justify-between gap-2 p-3.5 rounded-lg bg-light-surface hover:bg-light-surface-container transition-colors text-light-on-surface"
                      >
                        <span className="font-label text-label-lg">
                          2026 E-Katalog &amp; Fiyat Listesi
                        </span>
                        <ArrowRight className="w-4 h-4 text-light-primary" aria-hidden="true" />
                      </Link>
                    </div>

                    <Link
                      href="/urun-sistemleri"
                      onClick={closeAllMenus}
                      className="inline-flex items-center justify-between gap-2 bg-light-primary text-light-on-primary px-5 py-3 rounded-lg hover:bg-light-primary-container transition-colors font-label text-label-lg"
                    >
                      <span>Tüm Ürün Sistemlerini Gör (6)</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              )}

              {openMenu === 'bayi' && (
                <div className="grid grid-cols-12 gap-6">
                  <div className="col-span-4 flex flex-col gap-2.5">
                    <span className="font-label text-label-sm text-light-primary uppercase px-1 pb-1">
                      Bayi Ağı &amp; İş Ortaklığı
                    </span>
                    <div className="flex flex-col gap-2">
                      {BAYI_NETWORK_LINKS.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={closeAllMenus}
                          className="group p-3.5 rounded-lg bg-light-surface-container-low hover:bg-light-surface-container transition-colors flex flex-col gap-0.5"
                        >
                          <span className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                            {item.title}
                          </span>
                          <span className="font-body text-body-md text-light-on-surface-variant text-sm">
                            {item.desc}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-4 flex flex-col gap-2.5">
                    <span className="font-label text-label-sm text-light-primary uppercase px-1 pb-1">
                      B2B Sipariş &amp; Destek
                    </span>
                    <div className="flex flex-col gap-2">
                      {BAYI_SUPPORT_LINKS.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={closeAllMenus}
                          className="group p-3.5 rounded-lg bg-light-surface-container-low hover:bg-light-surface-container transition-colors flex flex-col gap-0.5"
                        >
                          <span className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                            {item.title}
                          </span>
                          <span className="font-body text-body-md text-light-on-surface-variant text-sm">
                            {item.desc}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-4 bg-light-inverse-surface text-light-inverse-on-surface rounded-lg p-6 flex flex-col justify-between gap-5">
                    <div className="flex flex-col gap-2">
                      <span className="font-label text-label-sm text-light-inverse-primary uppercase tabular-nums">
                        B2B SİPARİŞ &amp; CARİ HESAP
                      </span>
                      <h3 className="font-headline text-title-lg text-light-inverse-on-surface">
                        Yetkili Bayi Girişi
                      </h3>
                      <p className="font-body text-body-md text-light-inverse-on-surface/80">
                        Bayi kodunuzla giriş yaparak canlı stok durumunu görebilir, online sipariş
                        oluşturabilir ve cari ekstrenize ulaşabilirsiniz.
                      </p>
                    </div>
                    <div className="flex flex-col gap-3">
                      <div className="flex items-center justify-between text-xs font-label text-light-inverse-on-surface/75 tabular-nums border-t border-light-inverse-on-surface/15 pt-3">
                        <span>Bayi Destek Hattı</span>
                        <span className="text-light-inverse-on-surface font-semibold">
                          +90 212 876 12 60
                        </span>
                      </div>
                      <Link
                        href="/bayi#bayi-girisi"
                        onClick={closeAllMenus}
                        className="inline-flex items-center justify-between gap-2 bg-light-primary-container text-light-on-primary px-5 py-3 rounded-lg hover:bg-light-primary transition-colors font-label text-label-lg uppercase tracking-wide"
                      >
                        <span>Bayi Girişi Yap</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer Menu with Uppercase Triggers & Accordions */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobil Menü"
          className="lg:hidden bg-light-surface border-t border-light-surface-container px-4 py-4 flex flex-col gap-1 max-h-[80vh] overflow-y-auto"
        >
          <div className="border-b border-light-surface-container pb-1">
            <button
              type="button"
              onClick={() =>
                setMobileAccordion((prev) => (prev === 'kurumsal' ? null : 'kurumsal'))
              }
              aria-expanded={mobileAccordion === 'kurumsal'}
              className="w-full flex items-center justify-between py-2.5 px-2 font-label text-[15px] font-extrabold uppercase tracking-wider text-light-on-surface"
            >
              <span>{t.kurumsal}</span>
              <ChevronDown
                strokeWidth={2.5}
                className={`w-4 h-4 transition-transform ${
                  mobileAccordion === 'kurumsal' ? 'rotate-180 text-light-primary' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {mobileAccordion === 'kurumsal' && (
              <div className="pl-3 pb-2 flex flex-col gap-1">
                {[...KURUMSAL_COMPANY_LINKS, ...KURUMSAL_QUALITY_LINKS].map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={closeAllMenus}
                    className="py-2 px-2 rounded font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="border-b border-light-surface-container pb-1">
            <button
              type="button"
              onClick={() =>
                setMobileAccordion((prev) => (prev === 'sistemler' ? null : 'sistemler'))
              }
              aria-expanded={mobileAccordion === 'sistemler'}
              className="w-full flex items-center justify-between py-2.5 px-2 font-label text-[15px] font-extrabold uppercase tracking-wider text-light-on-surface"
            >
              <span>{t.sistemler}</span>
              <ChevronDown
                strokeWidth={2.5}
                className={`w-4 h-4 transition-transform ${
                  mobileAccordion === 'sistemler' ? 'rotate-180 text-light-primary' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {mobileAccordion === 'sistemler' && (
              <div className="pl-3 pb-2 flex flex-col gap-1">
                <Link
                  href="/urun-sistemleri"
                  onClick={closeAllMenus}
                  className="py-2 px-2 rounded font-label text-label-lg text-light-primary"
                >
                  Tüm Ürün Sistemleri (6)
                </Link>
                {[...SISTEMLER_WATER_LINKS, ...SISTEMLER_HEATING_LINKS].map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={closeAllMenus}
                    className="py-2 px-2 rounded font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
                  >
                    {item.title}
                  </Link>
                ))}
                <Link
                  href="/urun-sistemleri#teknik-tablo"
                  onClick={closeAllMenus}
                  className="py-2 px-2 rounded font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
                >
                  Çap &amp; Basınç Tablosu
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/kurumsal#tesisler"
            onClick={closeAllMenus}
            className="font-label text-[15px] font-extrabold uppercase tracking-wider text-light-on-surface hover:text-light-primary py-2.5 px-2 border-b border-light-surface-container"
          >
            {t.uretim}
          </Link>
          <Link
            href="/kurumsal#ihracat"
            onClick={closeAllMenus}
            className="font-label text-[15px] font-extrabold uppercase tracking-wider text-light-on-surface hover:text-light-primary py-2.5 px-2 border-b border-light-surface-container"
          >
            {t.ihracat}
          </Link>

          <div className="border-b border-light-surface-container pb-1">
            <button
              type="button"
              onClick={() => setMobileAccordion((prev) => (prev === 'bayi' ? null : 'bayi'))}
              aria-expanded={mobileAccordion === 'bayi'}
              className="w-full flex items-center justify-between py-2.5 px-2 font-label text-[15px] font-extrabold uppercase tracking-wider text-light-on-surface"
            >
              <span>{t.bayi}</span>
              <ChevronDown
                strokeWidth={2.5}
                className={`w-4 h-4 transition-transform ${
                  mobileAccordion === 'bayi' ? 'rotate-180 text-light-primary' : ''
                }`}
                aria-hidden="true"
              />
            </button>
            {mobileAccordion === 'bayi' && (
              <div className="pl-3 pb-2 flex flex-col gap-1">
                {[...BAYI_NETWORK_LINKS, ...BAYI_SUPPORT_LINKS].map((item) => (
                  <Link
                    key={item.title}
                    href={item.href}
                    onClick={closeAllMenus}
                    className="py-2 px-2 rounded font-body text-body-md text-light-on-surface-variant hover:text-light-primary"
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/iletisim"
            onClick={closeAllMenus}
            className="font-label text-[15px] font-extrabold uppercase tracking-wider text-light-on-surface hover:text-light-primary py-2.5 px-2 border-b border-light-surface-container"
          >
            {t.iletisim}
          </Link>
          <Link
            href="/bayi#bayi-girisi"
            onClick={closeAllMenus}
            className="font-label text-[15px] font-extrabold uppercase tracking-wider text-light-primary py-2.5 px-2"
          >
            {t.bayiGirisi}
          </Link>
        </nav>
      )}
    </header>
  );
}
