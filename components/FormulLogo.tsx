'use client';

import Image from 'next/image';
import logoImg from '@/public/assets/aistudio/formul_logo_bb106b3b.png';

interface FormulLogoProps {
  className?: string;
}

export default function FormulLogo({
  className = 'h-10 lg:h-12 w-auto object-contain',
}: FormulLogoProps) {
  return (
    <Image
      src={logoImg}
      alt="Formül Plastik Logosu"
      priority
      referrerPolicy="no-referrer"
      className={className}
    />
  );
}
