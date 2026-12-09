'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronUp, ExternalLink, X } from 'lucide-react';
import { NEWS_ARTICLES, type NewsArticle } from '@/lib/formul-data';

function NewsArticleImage({
  article,
  sizes,
  className,
}: {
  article: NewsArticle;
  sizes: string;
  className?: string;
}) {
  const [remoteFailed, setRemoteFailed] = useState(false);

  if (remoteFailed) {
    return (
      <Image
        src={article.image}
        alt={article.imageAlt}
        fill
        sizes={sizes}
        referrerPolicy="no-referrer"
        className={className}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={article.remoteImageUrl}
      alt={article.imageAlt}
      referrerPolicy="no-referrer"
      onError={() => setRemoteFailed(true)}
      className={`absolute inset-0 w-full h-full ${className ?? 'object-cover'}`}
    />
  );
}

export default function NewsSection() {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(null);
  const [showAll, setShowAll] = useState(false);

  const visibleArticles = showAll ? NEWS_ARTICLES : NEWS_ARTICLES.slice(0, 3);

  useEffect(() => {
    if (!selectedArticle) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedArticle(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedArticle]);

  return (
    <>
      <section id="haberler" className="py-14 lg:py-20 bg-light-surface-container-low">
        <div className="max-w-[1360px] mx-auto px-4 lg:px-6 flex flex-col gap-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-light-outline-variant/40 pb-6">
            <div>
              <span className="font-label text-label-sm text-light-primary uppercase">
                BASIN &amp; YATIRIMCI İLİŞKİLERİ
              </span>
              <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-1">
                Haberler &amp; Kurumsal Gelişmeler
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4 self-start md:self-auto">
              <Link
                href="/yatirimci-iliskileri"
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline"
              >
                <span>Yatırımcı İlişkileri &amp; KAP Duyuruları</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Unboxed 3-Column Visual Editorial Press Layout */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-12 items-stretch">
            {visibleArticles.map((article) => (
              <article
                key={article.id}
                className="group flex flex-col justify-between gap-5 border-b border-light-outline-variant/30 pb-6 md:border-b-0 md:pb-0"
              >
                <div className="flex flex-col gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedArticle(article)}
                    className="relative aspect-[16/9] w-full overflow-hidden rounded bg-light-surface-container cursor-pointer block text-left"
                    aria-label={`${article.title} haber detayını aç`}
                  >
                    <NewsArticleImage
                      article={article}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>

                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-label text-label-sm text-light-primary uppercase">
                        {article.category}
                      </span>
                      <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        {article.date}
                      </span>
                    </div>
                    <h3 className="font-headline text-title-lg text-light-on-surface group-hover:text-light-primary transition-colors">
                      {article.title}
                    </h3>
                    <p className="font-body text-body-md text-light-on-surface-variant line-clamp-3">
                      {article.summary}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedArticle(article)}
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline self-start cursor-pointer"
                >
                  <span>Detayı Oku</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>

          {NEWS_ARTICLES.length > 3 && (
            <div className="flex justify-center pt-2 border-t border-light-outline-variant/30">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-light-surface border border-light-outline-variant/60 font-label text-label-lg text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors cursor-pointer"
              >
                {showAll ? (
                  <>
                    <span>İlk 3 Güncel Haberi Göster</span>
                    <ChevronUp className="w-4 h-4" aria-hidden="true" />
                  </>
                ) : (
                  <>
                    <span>Tüm Haber Arşivini Göster ({NEWS_ARTICLES.length})</span>
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </section>

      {selectedArticle && (
        <div
          className="fixed inset-0 z-50 bg-light-inverse-surface/85 flex items-center justify-center p-4 lg:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedArticle(null);
          }}
        >
          <div className="bg-light-surface rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 flex flex-col gap-5">
            <div className="flex items-start justify-between gap-4 pb-3 border-b border-light-surface-container">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-primary uppercase tabular-nums">
                  {selectedArticle.category} · {selectedArticle.date}
                </span>
                <h3
                  id="news-modal-title"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  {selectedArticle.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedArticle(null)}
                aria-label="Duyuruyu kapat"
                className="w-10 h-10 rounded-lg bg-light-surface-container-low flex items-center justify-center text-light-on-surface hover:bg-light-surface-container shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-light-surface-container">
              <NewsArticleImage
                key={selectedArticle.id}
                article={selectedArticle}
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover"
              />
            </div>

            <div className="flex flex-col gap-4">
              {selectedArticle.fullContent.map((paragraph, i) => (
                <p
                  key={i}
                  className="font-body text-body-md text-light-on-surface-variant leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="flex items-center justify-between pt-2">
              <a
                href={selectedArticle.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline"
              >
                <span>formul.com.tr&apos;de Görüntüle</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="pt-4 border-t border-light-surface-container flex flex-col gap-3">
              <span className="font-label text-label-sm text-light-on-surface-variant uppercase">
                Diğer Kurumsal Duyurular
              </span>
              <div className="flex flex-wrap gap-2">
                {NEWS_ARTICLES.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedArticle(item)}
                    className={`px-3 py-1.5 rounded-lg font-label text-label-sm transition-colors cursor-pointer ${
                      item.id === selectedArticle.id
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                    }`}
                  >
                    {item.category} · {item.date}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

