import { siteConfig } from '../data/siteConfig';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  condensed?: boolean;
}

/**
 * Displays the official JDA logo symbol with balanced academy typography.
 * Preserves the original transparent symbol artwork, proportions, and colors.
 */
export function BrandLogo({
  variant = 'dark',
  compact = false,
  condensed = false,
}: BrandLogoProps) {
  const isDarkSurface = variant === 'dark';

  const symbolSizeClass = compact
    ? condensed
      ? 'w-[68px] h-[31px] sm:w-[78px] sm:h-[36px] lg:w-[88px] lg:h-[40px]'
      : 'w-[74px] h-[34px] sm:w-[86px] sm:h-[40px] lg:w-[98px] lg:h-[45px]'
    : 'w-[96px] h-[44px] sm:w-[108px] sm:h-[50px]';

  return (
    <span className="inline-flex items-center gap-2 sm:gap-3 lg:gap-3.5 whitespace-nowrap shrink-0 min-w-0">
      {siteConfig.logoUrl ? (
        <span
          className={`relative inline-flex items-center justify-center overflow-hidden shrink-0 select-none transition-all duration-300 ease-out ${symbolSizeClass} ${
            isDarkSurface ? '' : 'rounded-lg bg-[#08090C]'
          }`}
        >
          <img
            src={siteConfig.logoUrl}
            alt={`${siteConfig.brandName} official logo`}
            width={2000}
            height={2000}
            className="w-full h-full object-cover object-center scale-125 pointer-events-none"
            referrerPolicy="no-referrer"
          />
        </span>
      ) : (
        <span
          aria-label="JDA Logo"
          className={`inline-flex flex-col items-center justify-center w-9 h-9 rounded-lg border border-dashed shrink-0 select-none ${
            isDarkSurface
              ? 'border-[#FF8A00]/60 bg-white/[0.04] text-white'
              : 'border-[#111318]/35 bg-[#F5F6F8] text-[#111318]'
          }`}
        >
          <span className="text-[11px] font-bold leading-none tracking-tight">JDA</span>
        </span>
      )}

      {compact && (
        <span
          aria-hidden="true"
          className={`hidden sm:block w-px transition-all duration-300 ${
            condensed ? 'h-4' : 'h-5'
          } ${isDarkSurface ? 'bg-white/15' : 'bg-[#111318]/15'}`}
        />
      )}

      <span
        className={`font-semibold tracking-[-0.015em] whitespace-nowrap transition-all duration-300 ${
          compact
            ? condensed
              ? 'text-[13px] min-[390px]:text-[14px] sm:text-[15px] lg:text-[15.5px]'
              : 'text-[13.5px] min-[390px]:text-[14.5px] sm:text-[15.5px] lg:text-[16.5px]'
            : 'text-[15px] sm:text-[17px]'
        } ${isDarkSurface ? 'text-white/95' : 'text-[#111318]'}`}
      >
        {siteConfig.brandName}
      </span>
    </span>
  );
}
