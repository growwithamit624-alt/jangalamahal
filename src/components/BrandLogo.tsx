import { siteConfig } from '../data/siteConfig';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Displays the user's supplied JDA logo when siteConfig.logoUrl is configured.
 * When unavailable, displays a clearly marked temporary logo placeholder
 * without inventing or fabricating a replacement brand emblem.
 */
export function BrandLogo({ variant = 'dark', compact = false }: BrandLogoProps) {
  const isDarkSurface = variant === 'dark';

  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5 lg:gap-3 whitespace-nowrap shrink-0 min-w-0">
      {siteConfig.logoUrl ? (
        <span
          className={`relative inline-flex items-center justify-center overflow-hidden shrink-0 select-none ${
            compact
              ? 'w-[66px] h-[30px] sm:w-[76px] sm:h-[36px] lg:w-[86px] lg:h-[40px]'
              : 'w-[96px] h-[44px] sm:w-[108px] sm:h-[50px]'
          } ${isDarkSurface ? '' : 'rounded-lg bg-[#08090C]'}`}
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
          title="Temporary JDA Logo Placeholder — set siteConfig.logoUrl in src/data/siteConfig.ts to display the original JDA logo"
          aria-label="JDA Temporary Logo Placeholder"
          className={`inline-flex flex-col items-center justify-center w-9 h-9 rounded-lg border border-dashed shrink-0 select-none ${
            isDarkSurface
              ? 'border-[#FF8A00]/60 bg-white/[0.04] text-white'
              : 'border-[#111318]/35 bg-[#F5F6F8] text-[#111318]'
          }`}
        >
          <span className="text-[11px] font-bold leading-none tracking-tight">JDA</span>
          <span
            className={`text-[7px] font-medium leading-none mt-0.5 uppercase tracking-wider ${
              isDarkSurface ? 'text-[#FF8A00]' : 'text-[#6B7280]'
            }`}
          >
            Logo
          </span>
        </span>
      )}
      <span
        className={`font-semibold tracking-tight whitespace-nowrap ${
          compact
            ? 'text-[13px] min-[390px]:text-[14px] sm:text-[15px] lg:text-base'
            : 'text-[15px] sm:text-[17px]'
        } ${isDarkSurface ? 'text-white' : 'text-[#111318]'}`}
      >
        {siteConfig.brandName}
      </span>
    </span>
  );
}
