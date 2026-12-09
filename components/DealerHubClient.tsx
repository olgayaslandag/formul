'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2, Lock } from 'lucide-react';

interface RegionalDealer {
  id: string;
  region: 'Marmara' | 'İç Anadolu' | 'Ege' | 'Akdeniz' | 'Karadeniz & Doğu';
  city: string;
  company: string;
  specialty: string;
  phone: string;
  address: string;
}

const REGIONAL_DEALERS: RegionalDealer[] = [
  {
    id: 'dl-01',
    region: 'Marmara',
    city: 'İstanbul — Avrupa',
    company: 'Trakya Mekanik Tesisat Dağıtım A.Ş.',
    specialty: 'PP-R, Aqua Silent & Metal Kollektör Ana Bayi',
    phone: '+90 212 671 42 10',
    address: 'İkitelli OSB Metal İş Sanayi Sitesi 12. Blok, Başakşehir / İstanbul',
  },
  {
    id: 'dl-02',
    region: 'Marmara',
    city: 'Bursa & Güney Marmara',
    company: 'Uludağ Yapı ve Boru Sistemleri Ltd.',
    specialty: 'PE-RT Yerden Isıtma & PVC Atık Su Bölge Deposu',
    phone: '+90 224 441 88 30',
    address: 'Nilüfer Ticaret Merkezi 64. Sokak No:18, Nilüfer / Bursa',
  },
  {
    id: 'dl-03',
    region: 'İç Anadolu',
    city: 'Ankara',
    company: 'Başkent Endüstriyel Tesisat Tedarik A.Ş.',
    specialty: 'Kamu & Hastane Projeleri Yetkili Bayi',
    phone: '+90 312 395 24 50',
    address: 'Ostim OSB 100. Yıl Bulvarı No:74, Yenimahalle / Ankara',
  },
  {
    id: 'dl-04',
    region: 'İç Anadolu',
    city: 'Konya & Kayseri',
    company: 'Anadolu Isı Mekanik Sanayi Tic. Ltd.',
    specialty: 'PP-R Kompozit & Pirinç Vana Stok Merkezi',
    phone: '+90 332 239 14 20',
    address: 'Büsan Özel OSB Fevzi Çakmak Mah. No:22, Karatay / Konya',
  },
  {
    id: 'dl-05',
    region: 'Ege',
    city: 'İzmir',
    company: 'Ege Teknik Sıhhi Tesisat Pazarlama A.Ş.',
    specialty: 'Aqua Silent & Konut Projeleri Ana Dağıtıcı',
    phone: '+90 232 458 76 90',
    address: 'Işıkkent Ayakkabıcılar Çarşısı Yanı 6108 Sk. No:9, Bornova / İzmir',
  },
  {
    id: 'dl-06',
    region: 'Akdeniz',
    city: 'Antalya & Adana',
    company: 'Güney Turizm & Mekanik Sistemler Ltd.',
    specialty: 'Otel Tesisatları, PP-R & Sessiz Boru Bölge Bayisi',
    phone: '+90 242 221 53 40',
    address: 'Akdeniz Sanayi Sitesi 5012 Sokak No:31, Kepez / Antalya',
  },
  {
    id: 'dl-07',
    region: 'Karadeniz & Doğu',
    city: 'Samsun & Trabzon',
    company: 'Karadeniz Boru ve Yapı Malzemeleri A.Ş.',
    specialty: 'Donmaya Dayanıklı PE-RT & PVC Sistemleri',
    phone: '+90 362 266 49 15',
    address: 'Örnek Sanayi Sitesi B Blok No:14, Tekkeköy / Samsun',
  },
  {
    id: 'dl-08',
    region: 'Karadeniz & Doğu',
    city: 'Gaziantep',
    company: 'Güneydoğu Toptan Tesisat Dağıtım Ltd.',
    specialty: 'Bölge Toptan Sevkiyat & İhracat Bağlantı Bayisi',
    phone: '+90 342 235 61 80',
    address: 'Küçük Sanayi Sitesi 3. Cadde No:45, Şehitkamil / Gaziantep',
  },
];

const REGIONS: Array<'Tümü' | RegionalDealer['region']> = [
  'Tümü',
  'Marmara',
  'İç Anadolu',
  'Ege',
  'Akdeniz',
  'Karadeniz & Doğu',
];

export function DealerLoginPanel() {
  const [dealerCode, setDealerCode] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setStatusMsg(null);

    if (!dealerCode.trim() || !email.trim() || !password.trim()) {
      setErrorMsg('Lütfen Bayi Kodu / VKN, kurumsal e-posta ve şifre alanlarını doldurun.');
      return;
    }

    if (password.trim().length < 6) {
      setErrorMsg('Portal şifresi en az 6 karakter olmalıdır.');
      return;
    }

    setStatusMsg(
      `${dealerCode.trim()} bayi kodu için kimlik doğrulama isteğiniz B2B merkeze iletildi. Canlı ERP oturum aktivasyonu için bölge yöneticinizden tanımlama onayı alabilirsiniz.`
    );
  };

  return (
    <form
      onSubmit={handleLogin}
      className="bg-light-surface p-6 md:p-8 rounded-lg shadow-sm flex flex-col gap-5"
      noValidate
    >
      <div className="flex items-center justify-between border-b border-light-surface-container pb-4">
        <div>
          <span className="font-label text-label-sm text-light-primary uppercase">
            FORMÜL B2B ERP PORTALI
          </span>
          <h3 className="font-headline text-title-lg text-light-on-surface mt-0.5">
            Yetkili Bayi Girişi
          </h3>
        </div>
        <Lock className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="b2b-code" className="font-label text-label-sm text-light-on-surface">
          Bayi Kodu veya Vergi Numarası *
        </label>
        <input
          id="b2b-code"
          type="text"
          value={dealerCode}
          onChange={(e) => setDealerCode(e.target.value)}
          placeholder="Örn: FRM-340182"
          className="bg-light-surface-container-low border-0 rounded-md px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary tabular-nums"
          required
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="b2b-email" className="font-label text-label-sm text-light-on-surface">
          Yetkili E-posta Adresi *
        </label>
        <input
          id="b2b-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="satinalma@bayifirma.com.tr"
          className="bg-light-surface-container-low border-0 rounded-md px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
          required
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="b2b-pass" className="font-label text-label-sm text-light-on-surface">
          Portal Şifresi *
        </label>
        <input
          id="b2b-pass"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="bg-light-surface-container-low border-0 rounded-md px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary"
          required
        />
      </div>

      <div className="flex items-center justify-between gap-4 text-sm">
        <label className="inline-flex items-center gap-2 font-body text-body-md text-light-on-surface-variant cursor-pointer">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="accent-light-primary w-4 h-4 rounded"
          />
          <span>Oturumu açık tut</span>
        </label>
        <a
          href="#bayimiz-olun"
          className="font-label text-label-sm text-light-primary hover:underline"
        >
          Henüz bayi değil misiniz?
        </a>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="bg-light-error-container text-light-on-error-container rounded-md px-4 py-2.5 font-body text-body-md"
        >
          {errorMsg}
        </div>
      )}

      {statusMsg && (
        <div
          role="status"
          className="bg-light-surface-variant text-light-on-surface rounded-md px-4 py-3 flex items-start gap-2.5 font-body text-body-md"
        >
          <CheckCircle2 className="w-5 h-5 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
          <span>{statusMsg}</span>
        </div>
      )}

      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 bg-light-primary text-light-on-primary px-6 py-3 rounded-lg hover:bg-light-primary-container transition-colors duration-150 font-label text-label-lg cursor-pointer"
      >
        <span>B2B Portalına Giriş Yap</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>
    </form>
  );
}

export function DealerDirectory() {
  const [selectedRegion, setSelectedRegion] = useState<'Tümü' | RegionalDealer['region']>('Tümü');

  const filtered =
    selectedRegion === 'Tümü'
      ? REGIONAL_DEALERS
      : REGIONAL_DEALERS.filter((item) => item.region === selectedRegion);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <span className="font-label text-label-sm text-light-primary uppercase">
            TÜRKİYE GENELİ YETKİLİ DAĞITIM AĞI
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface mt-1">
            Yetkili Bayilerimiz
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {REGIONS.map((region) => {
            const active = selectedRegion === region;
            return (
              <button
                key={region}
                type="button"
                onClick={() => setSelectedRegion(region)}
                className={`px-4 py-2 rounded-lg font-label text-label-sm uppercase tracking-wide whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container'
                }`}
              >
                {region}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filtered.map((dealer) => (
          <article
            key={dealer.id}
            className="border-t border-light-outline-variant/50 pt-5 flex flex-col justify-between gap-4"
          >
            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-sm text-light-primary uppercase">
                {dealer.region} · {dealer.city}
              </span>
              <h3 className="font-headline text-title-md text-light-on-surface">
                {dealer.company}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {dealer.specialty}
              </p>
            </div>
            <div className="flex flex-col gap-1 pt-2 border-t border-light-surface-container">
              <p className="font-body text-body-md text-light-on-surface-variant text-sm">
                {dealer.address}
              </p>
              <a
                href={`tel:${dealer.phone.replace(/\s+/g, '')}`}
                className="font-label text-label-sm text-light-primary hover:underline tabular-nums mt-1"
              >
                {dealer.phone}
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
