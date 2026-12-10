import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../data/siteConfig';

export function FloatingUtilities() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const whatsappUrl = getWhatsAppUrl();

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 360);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div
      style={{ bottom: 'calc(1.25rem + env(safe-area-inset-bottom))' }}
      className="fixed right-4 sm:right-5 z-40 flex flex-col items-end gap-2.5"
    >
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="w-11 h-11 rounded-full bg-[#111318]/90 backdrop-blur-md text-white border border-white/15 shadow-lg hover:border-[#FF8A00] hover:text-[#FF8A00] flex items-center justify-center transition-colors duration-150 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" aria-hidden="true" />
        </button>
      )}

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Jangalmahal Digital Academy (+91 7001189925)"
        className="inline-flex items-center gap-2 h-12 px-4 rounded-full bg-[#111318] text-white border border-[#FF8A00]/55 shadow-[0_8px_24px_rgba(0,0,0,0.4)] hover:bg-[#FF8A00] hover:text-[#08090C] transition-all duration-200"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">
          WhatsApp Enquiry
        </span>
      </a>
    </div>
  );
}
