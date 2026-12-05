import React from 'react';

export const AGROVYA_LOGO_SRC = '/agrovya-logo.webp';

export type BrandLogoSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'header';

interface BrandLogoProps {
  size?: BrandLogoSize;
  alt?: string;
  className?: string;
  framed?: boolean;
}

const SIZE_CLASSES: Record<BrandLogoSize, string> = {
  xs: 'w-5 h-5',
  sm: 'w-7 h-7',
  md: 'w-9 h-9 sm:w-10 sm:h-10',
  lg: 'w-12 h-12',
  xl: 'w-14 h-14 sm:w-16 sm:h-16',
  header: 'w-[46px] h-[46px] sm:w-12 sm:h-12 xl:w-[52px] xl:h-[52px]'
};

const PIXEL_SIZES: Record<BrandLogoSize, number> = {
  xs: 20,
  sm: 28,
  md: 40,
  lg: 48,
  xl: 64,
  header: 52
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  alt = 'AgroVya official brand logo',
  className = '',
  framed = true
}) => {
  const px = PIXEL_SIZES[size];

  return (
    <span
      className={`inline-flex items-center justify-center aspect-square rounded-full overflow-hidden shrink-0 bg-[#0E4325] ${
        framed ? 'border border-agro-gold/55' : ''
      } ${SIZE_CLASSES[size]} ${className}`}
    >
      <img
        src={AGROVYA_LOGO_SRC}
        alt={alt}
        width={px}
        height={px}
        decoding="async"
        className="w-full h-full object-cover select-none"
      />
    </span>
  );
};
