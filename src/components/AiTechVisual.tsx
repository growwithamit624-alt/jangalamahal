import { SafeImage } from './SafeImage';
import { siteConfig } from '../data/siteConfig';

export function AiTechVisual() {
  return (
    <div className="relative rounded-2xl p-[1px] bg-gradient-to-br from-[#FF8A00]/50 via-white/15 to-white/5 shadow-[0_24px_60px_rgba(0,0,0,0.55)]">
      <div className="relative rounded-[15px] overflow-hidden bg-[#08090C] aspect-[16/10]">
        <SafeImage
          src={siteConfig.visuals.aiTechnology}
          alt="Modern Artificial Intelligence architecture and digital technology interface visualization"
          fallbackTitle="AI & Modern Technology Education"
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
        />
        {/* Subtle Glass Rim & Contrast Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#08090C]/85 via-transparent to-[#08090C]/20 pointer-events-none"
        />
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase text-[#FF8A00]">
              Structured Digital Fluency
            </p>
            <p className="text-sm text-white/90 mt-1 max-w-md">
              Connecting foundational computer literacy with modern AI tools and digital systems.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
