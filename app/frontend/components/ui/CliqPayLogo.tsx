'use client';

import Image from 'next/image';

interface CliqPayLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  variant?: 'full' | 'icon';
  className?: string;
}

const sizes = {
  sm: { icon: 32, text: 'text-lg' },
  md: { icon: 48, text: 'text-2xl' },
  lg: { icon: 56, text: 'text-3xl' },
  xl: { icon: 72, text: 'text-4xl' },
};

export function CliqPayLogo({ 
  size = 'md', 
  showText = true, 
  variant = 'full',
  className = '' 
}: CliqPayLogoProps) {
  const sizeConfig = sizes[size];

  if (variant === 'icon') {
    return (
      <div className={`relative ${className}`} style={{ width: sizeConfig.icon, height: sizeConfig.icon }}>
        <Image
          src="/logo.svg"
          alt="CliqPay"
          width={sizeConfig.icon}
          height={sizeConfig.icon}
          className="drop-shadow-lg"
          priority
        />
      </div>
    );
  }

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <div className="relative" style={{ width: sizeConfig.icon, height: sizeConfig.icon }}>
        <Image
          src="/logo.svg"
          alt="CliqPay"
          width={sizeConfig.icon}
          height={sizeConfig.icon}
          className="drop-shadow-lg"
          priority
        />
      </div>
      {showText && (
        <div>
          <span className={`${sizeConfig.text} font-black`}>
            <span className="text-slate-800">Cliq</span>
            <span className="text-[#33A9E0]">Pay</span>
          </span>
          <div className="text-xs text-slate-500 font-medium">Instant. Trusted.</div>
        </div>
      )}
    </div>
  );
}

// White variant for dark backgrounds
export function CliqPayLogoWhite({ 
  size = 'md', 
  showText = true,
  className = '' 
}: Omit<CliqPayLogoProps, 'variant'>) {
  const sizeConfig = sizes[size];

  return (
    <div className={`flex items-center space-x-3 ${className}`}>
      <div className="relative" style={{ width: sizeConfig.icon, height: sizeConfig.icon }}>
        <Image
          src="/logo.svg"
          alt="CliqPay"
          width={sizeConfig.icon}
          height={sizeConfig.icon}
          className="drop-shadow-lg brightness-0 invert"
          priority
        />
      </div>
      {showText && (
        <div>
          <span className={`${sizeConfig.text} font-black bg-gradient-to-r from-white via-blue-100 to-cyan-100 bg-clip-text text-transparent`}>
            CliqPay
          </span>
          <div className="text-xs text-white/70 font-medium">Instant. Trusted.</div>
        </div>
      )}
    </div>
  );
}
