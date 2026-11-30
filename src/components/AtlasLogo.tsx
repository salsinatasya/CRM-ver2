import React from 'react';
import brandLogoImg from '../assets/brand-logo.png';
import authMascotImg from '../assets/auth-mascot.png';

interface AtlasLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
}

export const AtlasLogo: React.FC<AtlasLogoProps> = ({
  className = '',
  size = 'md',
  showWordmark = true,
}) => {
  if (!showWordmark) {
    return (
      <div className={`flex items-center justify-center select-none ${className}`}>
        <img
          src={authMascotImg}
          alt="Atlas Capture"
          className="size-[35px] object-contain rounded-[8px]"
        />
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center select-none w-full ${className}`}>
      {/* Exact Original Atlas Capture Brand Logo & Wordmark from Figma (157:8914 - 196x59px) */}
      <img
        src={brandLogoImg}
        alt="Atlas Capture"
        className={
          size === 'sm'
            ? 'w-[140px] h-auto object-contain'
            : size === 'lg'
            ? 'w-[210px] h-auto object-contain'
            : 'w-[185px] h-auto object-contain'
        }
      />
    </div>
  );
};

export const AtlasMascotBig: React.FC<{ size?: number; className?: string; roundedBg?: boolean }> = ({
  size = 190,
  className = '',
  roundedBg = false,
}) => {
  if (roundedBg) {
    return (
      <div
        className={`w-[201px] h-[192px] bg-[#f6f0ee] rounded-[41px] flex items-center justify-center p-6 select-none ${className}`}
      >
        <img
          src={authMascotImg}
          alt="Atlas Capture Mascot"
          className="w-full h-full object-contain filter drop-shadow-sm transition-transform hover:scale-105 duration-300"
        />
      </div>
    );
  }

  return (
    <div
      style={{ width: size, height: size * 0.95 }}
      className={`relative flex items-center justify-center select-none ${className}`}
    >
      {/* Exact Original Mascot Logo from Figma (157:9737 - 201x192px) */}
      <img
        src={authMascotImg}
        alt="Atlas Capture Mascot"
        className="w-full h-full object-contain filter drop-shadow-sm transition-transform hover:scale-105 duration-300"
      />
    </div>
  );
};
