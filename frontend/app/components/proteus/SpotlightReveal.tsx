'use client';

import React from 'react';

interface SpotlightRevealProps {
  image?: string;
  maskDataUrl: string;
  className?: string;
  children?: React.ReactNode;
}

export default function SpotlightReveal({
  image,
  maskDataUrl,
  className = '',
  children
}: SpotlightRevealProps) {
  return (
    <div
      className={`absolute inset-0 bg-center bg-cover bg-no-repeat z-30 pointer-events-none ${className}`}
      style={{
        backgroundImage: image ? `url(${image})` : undefined,
        maskImage: maskDataUrl ? `url(${maskDataUrl})` : 'none',
        WebkitMaskImage: maskDataUrl ? `url(${maskDataUrl})` : 'none',
        maskSize: '100% 100%',
        WebkitMaskSize: '100% 100%',
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        backgroundPosition: 'center'
      }}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}
