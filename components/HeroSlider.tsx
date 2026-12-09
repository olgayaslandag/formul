'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, PlayCircle, X } from 'lucide-react';
import { HERO_SLIDES } from '@/lib/formul-data';

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [isPlayingPreview, setIsPlayingPreview] = useState(false);

  const activeSlide = HERO_SLIDES[current];

  const handlePrev = () => {
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  useEffect(() => {
    if (!videoModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setVideoModalOpen(false);
        setIsPlayingPreview(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [videoModalOpen]);

  return (
    <>
      <section
        id="hero"
        className="relative min-h-[680px] lg:min-h-[780px] bg-light-inverse-surface text-light-inverse-on-surface overflow-hidden flex flex-col justify-between"
      >
        {/* Slide Backgrounds */}
        <div className="absolute inset-0 z-0">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === current;
            return (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                  isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                aria-hidden={!isActive}
              >
                <div className={`relative w-full h-full ${isActive ? 'slide-active-img' : ''}`}>
                  <Image
                    src={slide.image}
                    alt={slide.imageAlt}
                    fill
                    priority={idx === 0}
                    sizes="100vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-light-inverse-surface via-light-inverse-surface/75 to-light-inverse-surface/40 lg:bg-gradient-to-r lg:from-light-inverse-surface lg:via-light-inverse-surface/80 lg:to-light-inverse-surface/35" />
              </div>
            );
          })}
        </div>

        {/* Top Bar inside Hero */}
        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-4 lg:px-6 pt-6 lg:pt-10 flex items-center justify-between gap-4">
          <span className="font-label text-label-sm text-light-inverse-primary tracking-wider tabular-nums whitespace-nowrap">
            1992&apos;DEN BERİ · 90+ ÜLKEYE İHRACAT
          </span>

          <span className="lg:hidden font-label text-label-sm text-light-inverse-on-surface tabular-nums">
            {activeSlide.number} / 0{HERO_SLIDES.length}
          </span>

          <div className="hidden lg:flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Önceki slayt"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-light-inverse-surface/70 backdrop-blur-md text-light-inverse-on-surface hover:bg-light-primary-container transition-colors duration-150 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Sonraki slayt"
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-light-inverse-surface/70 backdrop-blur-md text-light-inverse-on-surface hover:bg-light-primary-container transition-colors duration-150 cursor-pointer"
            >
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Hero Main Copy & CTA */}
        <div className="relative z-10 max-w-[1360px] w-full mx-auto px-4 lg:px-6 py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 flex flex-col gap-5 lg:gap-6">
            <p className="font-label text-label-sm text-light-inverse-primary uppercase tabular-nums">
              {activeSlide.kicker}
            </p>
            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance">
              {activeSlide.title}
            </h1>
            <p className="font-body text-body-md lg:text-body-lg text-light-inverse-on-surface max-w-2xl text-pretty">
              {activeSlide.desc}
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 lg:gap-4 pt-2">
              <a
                href="#urunler"
                className="inline-flex items-center justify-center gap-2 bg-light-primary-container lg:bg-light-primary text-light-on-primary px-6 py-3.5 lg:py-3 rounded-lg hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">Ürün Kataloğunu İncele</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={() => setVideoModalOpen(true)}
                className="hidden sm:inline-flex items-center justify-center gap-2.5 bg-light-inverse-surface/75 backdrop-blur-md text-light-inverse-on-surface px-6 py-3 rounded-lg hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <PlayCircle className="w-5 h-5 text-light-inverse-primary" aria-hidden="true" />
                <span className="font-label text-label-lg">Tanıtım Filmini İzle</span>
              </button>

              <button
                type="button"
                onClick={handleNext}
                className="sm:hidden w-full inline-flex items-center justify-center gap-2 bg-light-inverse-surface/75 backdrop-blur-md text-light-inverse-on-surface px-5 py-3 rounded-lg font-label text-label-lg cursor-pointer"
              >
                <span>Sonraki Slayta Geç</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Mobile Slide Indicator Bars */}
            <div className="grid grid-cols-3 gap-2 pt-2 md:hidden">
              {HERO_SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrent(idx)}
                  aria-label={`Slayt ${idx + 1}: ${slide.railTitle}`}
                  className={`h-1.5 rounded-full transition-colors ${
                    idx === current ? 'bg-light-inverse-primary' : 'bg-light-outline'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 hidden lg:flex flex-col items-end justify-end">
            <div className="border-t border-light-inverse-primary/60 pt-4 w-full max-w-xs flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-inverse-primary tabular-nums">
                TİM İLK 1000 İHRACATÇI
              </span>
              <p className="font-headline text-title-lg text-light-on-primary">Türkiye İkincisi</p>
              <p className="font-body text-body-md text-light-inverse-on-surface">
                İSİB 2025 Plastik Boru ve Bağlantı Elemanları İhracat Ödülü
              </p>
            </div>
          </div>
        </div>

        {/* Bottom-Docked Slide Selector Rail (Desktop/Tablet) */}
        <div className="relative z-10 hidden md:block bg-light-inverse-surface/85 backdrop-blur-md">
          <div className="max-w-[1360px] mx-auto px-4 lg:px-6 grid grid-cols-3 gap-6">
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === current;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrent(idx)}
                  className={`text-left py-4 border-t-2 transition-colors duration-150 cursor-pointer ${
                    isActive
                      ? 'border-light-inverse-primary'
                      : 'border-transparent hover:bg-light-inverse-surface'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span
                      className={`font-label text-label-sm tabular-nums ${
                        isActive ? 'text-light-inverse-primary' : 'text-light-outline-variant'
                      }`}
                    >
                      {slide.number}
                    </span>
                    <span className="font-label text-label-sm text-light-inverse-on-surface">
                      {slide.railCategory}
                    </span>
                  </div>
                  <p
                    className={`font-headline text-title-md ${
                      isActive ? 'text-light-on-primary' : 'text-light-inverse-on-surface'
                    }`}
                  >
                    {slide.railTitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Video Showcase Modal */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-inverse-surface/90 flex items-center justify-center p-4 lg:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setVideoModalOpen(false);
              setIsPlayingPreview(false);
            }
          }}
        >
          <div className="bg-light-surface rounded-lg shadow-lg max-w-3xl w-full p-5 lg:p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between pb-2">
              <h3
                id="video-modal-title"
                className="font-headline text-title-lg text-light-on-surface"
              >
                Formül Plastik — Kurumsal Tanıtım Filmi
              </h3>
              <button
                type="button"
                onClick={() => {
                  setVideoModalOpen(false);
                  setIsPlayingPreview(false);
                }}
                aria-label="Videoyu kapat"
                className="w-10 h-10 rounded-lg bg-light-surface-container-low flex items-center justify-center text-light-on-surface hover:bg-light-surface-container cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="aspect-video rounded-lg bg-light-inverse-surface relative overflow-hidden flex items-center justify-center">
              <Image
                src={HERO_SLIDES[0].image}
                alt="Fabrika Tanıtım Filmi Ön İzleme"
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                referrerPolicy="no-referrer"
                className={`object-cover transition-transform duration-700 ${
                  isPlayingPreview ? 'scale-105 opacity-80' : 'opacity-60'
                }`}
              />
              <div className="relative z-10 flex flex-col items-center justify-center gap-3 text-center p-6 bg-light-inverse-surface/65 rounded-lg max-w-lg mx-4">
                <button
                  type="button"
                  onClick={() => setIsPlayingPreview((prev) => !prev)}
                  className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors cursor-pointer"
                  aria-label={isPlayingPreview ? 'Önizlemeyi duraklat' : 'Tanıtımı başlat'}
                >
                  <PlayCircle className="w-8 h-8" aria-hidden="true" />
                </button>
                <p className="font-headline text-title-lg text-light-on-primary">
                  Veliköy &amp; Çerkezköy OSB Otomasyonlu Üretim Hattı
                </p>
                <p className="font-body text-body-md text-light-inverse-on-surface">
                  {isPlayingPreview
                    ? 'Oynatılıyor: 3 entegre üretim tesisi, çok gözlü kalıphane ve AENOR / TSE hidrostatik test laboratuvarı turu (02:45).'
                    : 'Tekirdağ OSB kampüslerimizdeki tam otomasyonlu PP-R, Aqua Silent, PE-RT ve MS58 pirinç işleme hatlarımızı yakından keşfedin.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
