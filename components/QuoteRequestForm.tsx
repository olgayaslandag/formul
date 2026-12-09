'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface QuoteRequestFormProps {
  variant?: 'home' | 'contact';
  defaultProduct?: string;
}

const BUSINESS_TYPE_OPTIONS = [
  'Yetkili Toptan Tesisat Bayisi',
  'Mekanik Taahhüt & Proje Firması',
  'Yapı Market & Perakende Zinciri',
  'Yurt Dışı Distribütör / İhracat Partneri',
];

const REGION_OPTIONS = [
  'Marmara Bölgesi',
  'İç Anadolu Bölgesi',
  'Ege Bölgesi',
  'Akdeniz Bölgesi',
  'Karadeniz Bölgesi',
  'Doğu & Güneydoğu Anadolu',
  'Yurt Dışı (İhracat)',
];

const DEPARTMENT_OPTIONS = [
  'Bayi Üyeliği & B2B Satış',
  'Yatırımcı İlişkileri (FRMPL)',
  'İhracat Operasyonları (90+ Ülke)',
  'İnsan Kaynakları & Kariyer',
];

const PRODUCT_FOCUS_OPTIONS = [
  'Tüm Ürün Grupları (PP-R, PVC, PE-RT, Metal)',
  'PP-R Boru ve Ek Parçalar',
  'Aqua Silent & PVC Atık Su Sistemleri',
  'PE-RT Yerden Isıtma & Metal Kollektör',
];

export default function QuoteRequestForm({
  variant = 'home',
  defaultProduct,
}: QuoteRequestFormProps) {
  const initialProduct =
    defaultProduct && PRODUCT_FOCUS_OPTIONS.includes(defaultProduct)
      ? defaultProduct
      : PRODUCT_FOCUS_OPTIONS[0];

  const [company, setCompany] = useState('');
  const [taxInfo, setTaxInfo] = useState('');
  const [contact, setContact] = useState('');
  const [businessType, setBusinessType] = useState(BUSINESS_TYPE_OPTIONS[0]);
  const [region, setRegion] = useState(REGION_OPTIONS[0]);
  const [department, setDepartment] = useState(DEPARTMENT_OPTIONS[0]);
  const [productFocus, setProductFocus] = useState(initialProduct);
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const isHome = variant === 'home';

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    const trimmedCompany = company.trim();
    const trimmedContact = contact.trim();

    if (trimmedCompany.length < 2) {
      setErrorMsg('Lütfen geçerli bir firma ticari unvanı veya ad soyad bilgisi giriniz.');
      return;
    }

    if (isHome && taxInfo.trim().length < 5) {
      setErrorMsg('Lütfen bayi ön başvurusu için Vergi Dairesi / Vergi Numaranızı giriniz.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneDigits = trimmedContact.replace(/\D/g, '');
    if (!emailRegex.test(trimmedContact) && phoneDigits.length < 10) {
      setErrorMsg('Lütfen geçerli bir e-posta adresi veya en az 10 haneli telefon numarası giriniz.');
      return;
    }

    const refCode = `FRM-BAYI-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refCode);
    setCompany('');
    setTaxInfo('');
    setContact('');
    setNotes('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-lg p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-4 ${
        isHome ? 'bg-light-surface-container-low' : 'bg-light-surface shadow-sm'
      }`}
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor="q-company" className="font-label text-label-sm text-light-on-surface">
          {isHome ? 'Firma Ticari Unvanı *' : 'Ad Soyad / Firma Unvanı *'}
        </label>
        <input
          id="q-company"
          type="text"
          required
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          placeholder={
            isHome
              ? 'Örn. Anadolu Yapı ve Tesisat Dağıtım A.Ş.'
              : 'Örn. Mehmet Yılmaz — Anadolu Mekanik'
          }
          className={`border-0 rounded-md px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary ${
            isHome ? 'bg-light-surface shadow-sm' : 'bg-light-surface-container-low'
          }`}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="q-contact" className="font-label text-label-sm text-light-on-surface">
          Yetkili E-posta veya Telefon *
        </label>
        <input
          id="q-contact"
          type="text"
          required
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="bayi@firma.com.tr / 0532..."
          className={`border-0 rounded-md px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary ${
            isHome ? 'bg-light-surface shadow-sm' : 'bg-light-surface-container-low'
          }`}
        />
      </div>

      {isHome ? (
        <>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="q-tax" className="font-label text-label-sm text-light-on-surface">
              Vergi Dairesi &amp; VKN *
            </label>
            <input
              id="q-tax"
              type="text"
              required
              value={taxInfo}
              onChange={(e) => setTaxInfo(e.target.value)}
              placeholder="Örn. İkitelli VD · 3880412901"
              className="bg-light-surface border-0 rounded-md shadow-sm px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary tabular-nums"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="q-region" className="font-label text-label-sm text-light-on-surface">
              Faaliyet Bölgesi / İl
            </label>
            <select
              id="q-region"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="bg-light-surface border-0 rounded-md shadow-sm px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
            >
              {REGION_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2 flex flex-col gap-1.5">
            <label htmlFor="q-type" className="font-label text-label-sm text-light-on-surface">
              Bayilik / İş Ortaklığı Türü
            </label>
            <select
              id="q-type"
              value={businessType}
              onChange={(e) => setBusinessType(e.target.value)}
              className="bg-light-surface border-0 rounded-md shadow-sm px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
            >
              {BUSINESS_TYPE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </>
      ) : (
        <>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="q-dept" className="font-label text-label-sm text-light-on-surface">
              İlgili Departman
            </label>
            <select
              id="q-dept"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="bg-light-surface-container-low border-0 rounded-md px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
            >
              {DEPARTMENT_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="q-product" className="font-label text-label-sm text-light-on-surface">
              İlgilenilen Ürün Grubu
            </label>
            <select
              id="q-product"
              value={productFocus}
              onChange={(e) => setProductFocus(e.target.value)}
              className="bg-light-surface-container-low border-0 rounded-md px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
            >
              {PRODUCT_FOCUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </>
      )}

      <div className="md:col-span-2 flex flex-col gap-1.5">
        <label htmlFor="q-note" className="font-label text-label-sm text-light-on-surface">
          {isHome
            ? 'Depo Alanı, Yıllık Ciro & Dağıtım Notunuz'
            : 'Mesajınız & Başvuru Detayları'}
        </label>
        <textarea
          id="q-note"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={
            isHome
              ? 'Mevcut kapalı depo m², dağıtım yaptığınız iller ve odaklandığınız ürün gruplarını belirtebilirsiniz...'
              : 'Bayilik, yatırımcı ilişkileri, ihracat veya kariyer talebinizi yazabilirsiniz...'
          }
          className={`border-0 rounded-md px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary ${
            isHome ? 'bg-light-surface shadow-sm' : 'bg-light-surface-container-low'
          }`}
        />
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="md:col-span-2 bg-light-error-container text-light-on-error-container rounded-md px-4 py-2.5 font-body text-body-md"
        >
          {errorMsg}
        </div>
      )}

      {submittedRef && (
        <div
          role="status"
          className="md:col-span-2 bg-light-surface-variant text-light-on-surface rounded-md px-4 py-3 flex items-start gap-2.5 font-body text-body-md"
        >
          <CheckCircle2 className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold text-light-primary">
              {isHome
                ? 'Bayi üyeliği ön başvurunuz bölge satış müdürlüğümüze iletildi.'
                : 'Mesajınız alındı. İlgili departmanımız en kısa sürede dönüş yapacaktır.'}
            </p>
            <p className="text-sm text-light-on-surface-variant tabular-nums">
              Başvuru Takip No: {submittedRef}
            </p>
          </div>
        </div>
      )}

      <div className="md:col-span-2 flex flex-wrap items-center justify-end gap-4 pt-2">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-6 py-3 rounded-lg hover:bg-light-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="font-label text-label-lg uppercase tracking-wide font-bold">
            {isHome ? 'Bayi Üyeliği Başvurusu Gönder' : 'Formu Gönder'}
          </span>
        </button>
      </div>
    </form>
  );
}
