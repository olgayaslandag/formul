'use client';

import { useState } from 'react';

const FORMUL_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBQ7oY4TdgaJXknhdW6hkmw0Qp4WUiehBa19GbieYIM0G1XtVjIwoqwVRKldrWa_1_sCrFCwKur7ulUCaDiN9_I9-tKxiiyUcDXu1Edkz1VUhxYw_v_i6By96e326wDuUzVTaEDPokzvsceGIRtnAHNbTB9EtXcN_gODvlz4eJ6fwOKnOPg-yd9FQSS6Se_Nign_aXzYVtOc8Od17s29raeumvKVdW5tcoUqoVsdJySBfcNUw';

interface FormulLogoProps {
  className?: string;
}

export default function FormulLogo({
  className = 'h-9 w-auto object-contain',
}: FormulLogoProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
        <span
          aria-hidden="true"
          className="w-8 h-8 rounded bg-brand-green text-light-on-primary flex items-center justify-center font-display font-bold text-base tracking-tight"
        >
          F
        </span>
        <span className="font-display font-bold text-xl tracking-tight text-brand-green">
          FORMÜL
        </span>
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={FORMUL_LOGO_URL}
      alt="Formül Plastik Logosu"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
