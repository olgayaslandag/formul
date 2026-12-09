import Link from 'next/link';
import { Facebook, Instagram, Linkedin, Mail, Phone, Printer, Youtube } from 'lucide-react';
import FormulLogo from './FormulLogo';
import { FACTORY_LOCATIONS } from '@/lib/formul-data';

const FOOTER_SOCIALS = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/formulplastik', icon: Linkedin },
  { name: 'Instagram', href: 'https://www.instagram.com/formulplastik', icon: Instagram },
  { name: 'YouTube', href: 'https://www.youtube.com/@formulplastik', icon: Youtube },
  { name: 'Facebook', href: 'https://www.facebook.com/formulplastik', icon: Facebook },
];

export default function SiteFooter() {
  return (
    <footer className="bg-light-surface border-t border-light-surface-container pt-14 pb-10">
      <div className="max-w-[1360px] mx-auto px-4 lg:px-6 flex flex-col gap-10">
        {/* Tier 1: 4 Corporate & Manufacturing Addresses (Top Row) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FACTORY_LOCATIONS.map((loc) => (
            <div key={loc.id} className="flex flex-col gap-2.5">
              <h3 className="font-label text-sm font-bold uppercase tracking-wider text-light-primary">
                {loc.name}
              </h3>
              <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                {loc.address}
              </p>
              <div className="flex flex-col gap-1.5 pt-0.5">
                <a
                  href={`tel:${loc.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 font-body text-sm text-light-on-surface hover:text-light-primary tabular-nums transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-light-primary shrink-0" aria-hidden="true" />
                  <span>{loc.phone}</span>
                </a>
                <span className="inline-flex items-center gap-2 font-body text-sm text-light-on-surface-variant tabular-nums">
                  <Printer
                    className="w-3.5 h-3.5 text-light-on-surface-variant shrink-0"
                    aria-hidden="true"
                  />
                  <span>{loc.fax}</span>
                </span>
                <a
                  href={`mailto:${loc.email}`}
                  className="inline-flex items-center gap-2 font-body text-sm text-light-primary hover:underline break-all"
                >
                  <Mail className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{loc.email}</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Tier 2: Brand + Kurumsal / Sistemler / Bayi Ağı Columns */}
        <div className="pt-8 border-t border-light-surface-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          <div className="sm:col-span-2 lg:col-span-4 flex flex-col gap-4">
            <Link href="/" className="self-start">
              <FormulLogo className="h-8 w-auto object-contain self-start" />
            </Link>
            <p className="font-body text-sm text-light-on-surface-variant leading-relaxed max-w-sm">
              Formül Plastik ve Metal Sanayi A.Ş. — 1992&apos;den bu yana Tekirdağ OSB
              tesislerinden 90&apos;dan fazla ülkeye plastik ve metal tesisat sistemleri üretmektedir.
            </p>
            <div className="flex items-center gap-2 pt-1" aria-label="Sosyal Medya Hesapları">
              {FOOTER_SOCIALS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Formül Plastik ${item.name}`}
                    className="w-8 h-8 rounded-lg bg-light-surface-container-low text-light-on-surface-variant hover:bg-light-primary hover:text-light-on-primary inline-flex items-center justify-center transition-colors"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-2">
            <h4 className="font-label text-sm font-bold uppercase tracking-wider text-light-on-surface mb-1">
              Kurumsal
            </h4>
            <Link
              href="/kurumsal#hakkimizda"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              Hakkımızda &amp; Tarihçe
            </Link>
            <Link
              href="/yatirimci-iliskileri"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              Yatırımcı İlişkileri (FRMPL)
            </Link>
            <Link
              href="/surdurulebilirlik"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              Sürdürülebilirlik
            </Link>
            <Link
              href="/kurumsal#kalite"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              Kalite Belgeleri
            </Link>
            <Link
              href="/kurumsal#kariyer"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              Kariyer &amp; İK
            </Link>
            <Link
              href="/#haberler"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              Haberler &amp; Duyurular
            </Link>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-2">
            <h4 className="font-label text-sm font-bold uppercase tracking-wider text-light-on-surface mb-1">
              Sistemler
            </h4>
            <Link
              href="/urun-sistemleri?cat=water#urun-katalog"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              PP-R Boru ve Ek Parçalar
            </Link>
            <Link
              href="/urun-sistemleri?cat=water#urun-katalog"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              Aqua Silent Sessiz Boru
            </Link>
            <Link
              href="/urun-sistemleri?cat=water#urun-katalog"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              PVC Atık Su Sistemleri
            </Link>
            <Link
              href="/urun-sistemleri?cat=heating#urun-katalog"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              PE-RT Yerden Isıtma
            </Link>
            <Link
              href="/urun-sistemleri?cat=heating#urun-katalog"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              Metal Kollektör ve Vanalar
            </Link>
            <Link
              href="/urun-sistemleri#teknik-tablo"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              Çap &amp; Basınç Tablosu
            </Link>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-2">
            <h4 className="font-label text-sm font-bold uppercase tracking-wider text-light-on-surface mb-1">
              Bayi Ağı &amp; B2B
            </h4>
            <Link
              href="/bayi#bayilerimiz"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              Yetkili Bayilerimiz
            </Link>
            <Link
              href="/bayi#bayimiz-olun"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              Bayi Üyeliği / Bayimiz Olun
            </Link>
            <Link
              href="/bayi#bayi-girisi"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              B2B Bayi Portalı Girişi
            </Link>
            <Link
              href="/#dokumanlar"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              2026 E-Katalog &amp; Fiyat Listesi
            </Link>
            <Link
              href="/kurumsal#ihracat"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              İhracat &amp; Küresel Pazarlar
            </Link>
            <Link
              href="/iletisim"
              className="font-body text-sm text-light-on-surface-variant hover:text-light-primary transition-colors"
            >
              İletişim &amp; Lokasyonlar
            </Link>
          </div>
        </div>

        {/* Tier 3: Copyright & Ticker Bar */}
        <div className="pt-6 border-t border-light-surface-container flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="font-body text-sm text-light-on-surface-variant">
            © 2026 Formül Plastik ve Metal Sanayi A.Ş. Tüm hakları saklıdır.
          </p>
          <div className="flex items-center gap-4 font-body text-sm text-light-on-surface-variant">
            <span>Borsa İstanbul: FRMPL</span>
            <Link href="/yatirimci-iliskileri" className="text-light-primary hover:underline">
              Yatırımcı İlişkileri
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
