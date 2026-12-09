'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Download, X } from 'lucide-react';
import { TECHNICAL_DOCUMENTS, type TechnicalDocument } from '@/lib/formul-data';

export default function DocumentCenter() {
  const [activeDoc, setActiveDoc] = useState<TechnicalDocument | null>(null);
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  useEffect(() => {
    if (!activeDoc) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveDoc(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDoc]);

  const handleDownloadSummary = (doc: TechnicalDocument) => {
    const content = [
      'FORMÜL PLASTİK VE METAL SANAYİ A.Ş.',
      'Veliköy OSB Sanayi Bulvarı No:19/4A, Çerkezköy / Tekirdağ',
      'Tel: +90 282 746 15 60 | E-posta: satis@formul.com.tr',
      '------------------------------------------------------------',
      `DÖKÜMAN: ${doc.title}`,
      `SÜRÜM: ${doc.updatedAt}`,
      `DOSYA BİLGİSİ: ${doc.fileInfo}`,
      '',
      'ÖZET:',
      doc.summary,
      '',
      'İÇERİK BAŞLIKLARI:',
      ...doc.sections,
      '',
      'Tam PDF dosyası ve güncel proje fiyatlandırması için satış ekibimizle iletişime geçiniz.',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.id}-teknik-ozet.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setDownloadedId(doc.id);
  };

  return (
    <>
      <section id="dokumanlar" className="py-14 lg:py-16 bg-light-surface">
        <div className="max-w-[1360px] mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="font-label text-label-sm text-light-primary uppercase">
                MÜHENDİSLİK &amp; DÖKÜMANTASYON
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-1">
                Teknik Döküman &amp; E-Katalog Merkezi
              </h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
              Projeleriniz ve şartname hazırlıklarınız için güncel ürün kataloglarına, çap/basınç
              tablolarına ve fiyat listelerine buradan ulaşabilirsiniz.
            </p>
          </div>

          {/* Clean Hairline-Separated Document Index (No Boxes, No Decorative Icons) */}
          <div className="border-t border-b border-light-outline-variant/40 divide-y divide-light-outline-variant/40">
            {TECHNICAL_DOCUMENTS.map((doc, idx) => {
              const ctaText =
                idx === 0
                  ? 'Kataloğu Aç'
                  : idx === 1
                  ? 'Listeyi İncele'
                  : idx === 2
                  ? 'Kılavuzu Aç'
                  : 'Raporu İncele';

              return (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => {
                    setDownloadedId(null);
                    setActiveDoc(doc);
                  }}
                  className="group w-full text-left py-5 px-2 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center hover:bg-light-surface-container-low/60 transition-colors duration-150 cursor-pointer"
                >
                  <div className="md:col-span-2 flex items-center gap-3">
                    <span className="font-label text-label-sm text-light-primary tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                      {doc.fileInfo}
                    </span>
                  </div>
                  <div className="md:col-span-4">
                    <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                      {doc.title}
                    </h3>
                  </div>
                  <div className="md:col-span-4">
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {doc.summary}
                    </p>
                  </div>
                  <div className="md:col-span-2 flex md:justify-end">
                    <span className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary">
                      <span>{ctaText}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {activeDoc && (
        <div
          className="fixed inset-0 z-50 bg-light-inverse-surface/85 flex items-center justify-center p-4 lg:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="doc-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveDoc(null);
          }}
        >
          <div className="bg-light-surface rounded-lg shadow-lg max-w-xl w-full p-6 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-light-surface-container">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-primary tabular-nums">
                  {activeDoc.fileInfo} · {activeDoc.updatedAt}
                </span>
                <h3
                  id="doc-modal-title"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  {activeDoc.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                aria-label="Dökümanı kapat"
                className="w-10 h-10 rounded-lg bg-light-surface-container-low flex items-center justify-center text-light-on-surface hover:bg-light-surface-container shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant">
              {activeDoc.summary}
            </p>

            <div className="flex flex-col gap-2">
              <h4 className="font-label text-label-sm text-light-on-surface uppercase">
                Döküman İçeriği
              </h4>
              <ul className="divide-y divide-light-surface-container border-t border-b border-light-surface-container">
                {activeDoc.sections.map((sec) => (
                  <li
                    key={sec}
                    className="font-body text-body-md text-light-on-surface-variant py-2.5"
                  >
                    {sec}
                  </li>
                ))}
              </ul>
            </div>

            {downloadedId === activeDoc.id && (
              <p className="font-body text-body-md text-light-primary">
                Teknik döküman özeti cihazınıza indirildi.
              </p>
            )}

            <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => handleDownloadSummary(activeDoc)}
                className="inline-flex items-center justify-center gap-2 bg-light-surface-container-low text-light-on-surface px-4 py-2.5 rounded-lg hover:bg-light-surface-container font-label text-label-lg whitespace-nowrap cursor-pointer"
              >
                <Download className="w-4 h-4 text-light-primary" aria-hidden="true" />
                <span>Teknik Özeti İndir</span>
              </button>
              <Link
                href="/bayi#bayi-girisi"
                onClick={() => setActiveDoc(null)}
                className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-5 py-2.5 rounded-lg hover:bg-light-primary-container font-label text-label-lg whitespace-nowrap"
              >
                <span>Bayi Girişi &amp; İskonto Listesi</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
