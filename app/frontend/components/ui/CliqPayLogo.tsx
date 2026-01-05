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
        <div className="leading-tight">
          <span className={`${sizeConfig.text} font-black font-heading`}>
            <span className="text-white">Cliq</span>
            <span className="text-neon-cyan">Pay</span>
          </span>
          <div className="text-[10px] font-bold uppercase tracking-widest text-white/40">Pure Social Trust</div>
        </div>
      )}
    </div>
  );
}

// White/Neon variant for dark backgrounds
export function CliqPayLogoWhite({ 
  size = 'md', 
  showText = true,
  className = '' 
}: Omit<CliqPayLogoProps, 'variant'>) {
  return <CliqPayLogo size={size} showText={showText} className={className} />;
}
