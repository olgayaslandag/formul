import type { Metadata } from 'next';
import { Barlow } from 'next/font/google';
import './globals.css';

const barlow = Barlow({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-barlow',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Formül Plastik ve Metal Sanayi A.Ş. — Yeni Nesil Tesisat Sistemleri',
  description:
    'Tekirdağ Veliköy ve Çerkezköy OSB tesislerinde PP-R, Aqua Silent, PE-RT, PVC ve pirinç kollektör sistemleri üreten, 90+ ülkeye ihracat yapan entegre tesisat çözümleri platformu.',
  openGraph: {
    title: 'Formül Plastik ve Metal Sanayi A.Ş. — Yeni Nesil Tesisat Sistemleri',
    description:
      'Tekirdağ Veliköy ve Çerkezköy OSB tesislerinde PP-R, Aqua Silent, PE-RT, PVC ve pirinç kollektör sistemleri üreten, 90+ ülkeye ihracat yapan entegre tesisat çözümleri platformu.',
    type: 'website',
    locale: 'tr_TR',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Formül Plastik ve Metal Sanayi A.Ş. — Yeni Nesil Tesisat Sistemleri',
    description:
      'Tekirdağ Veliköy ve Çerkezköy OSB tesislerinde PP-R, Aqua Silent, PE-RT, PVC ve pirinç kollektör sistemleri üreten, 90+ ülkeye ihracat yapan entegre tesisat çözümleri platformu.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={`scroll-smooth ${barlow.variable}`}>
      <body
        suppressHydrationWarning
        className={`${barlow.className} bg-light-surface text-light-on-surface font-body antialiased selection:bg-light-primary selection:text-light-on-primary`}
      >
        {children}
      </body>
    </html>
  );
}
