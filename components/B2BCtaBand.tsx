import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface B2BCtaBandProps {
  id?: string;
  title?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export default function B2BCtaBand({
  id = 'b2b',
  title = 'Formül Yetkili Bayi Ağımıza Katılın',
  description = 'Türkiye geneli yetkili dağıtım ağımızda yer almak, B2B bayi portalına erişmek ve bölge temsilciliği başvurusu yapmak için ekibimizle iletişime geçin.',
  ctaLabel = 'Bayi Üyeliği Başvurusu',
  ctaHref = '/bayi#bayimiz-olun',
}: B2BCtaBandProps) {
  return (
    <section id={id} className="py-14 bg-light-primary-container text-light-on-primary-container">
      <div className="max-w-[1360px] mx-auto px-4 lg:px-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="flex flex-col gap-2 max-w-2xl">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-primary text-balance">
            {title}
          </h2>
          <p className="font-body text-body-lg text-light-on-primary-container/95 text-pretty">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-2 bg-light-surface text-light-on-surface px-6 py-3.5 rounded-lg hover:bg-light-surface-container-low transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span className="font-label text-label-lg">{ctaLabel}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
