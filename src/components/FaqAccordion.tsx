import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Plus } from 'lucide-react';
import type { FaqItem } from '../data/faq';

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);
  const prefersReduced = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`rounded-xl border transition-colors duration-200 ${
              isOpen
                ? 'border-[#111318]/25 bg-white shadow-[0_10px_30px_rgba(17,19,24,0.06)]'
                : 'border-neutral-200 bg-white hover:border-neutral-300'
            }`}
          >
            <button
              type="button"
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${item.id}`}
              id={`faq-trigger-${item.id}`}
              className="w-full flex items-center justify-between gap-4 sm:gap-6 text-left px-5 py-4 sm:px-6 sm:py-5 group cursor-pointer"
            >
              <span className="flex items-start gap-3.5 min-w-0">
                <span className="text-xs font-semibold text-[#FF8A00] tabular-nums mt-1 shrink-0">
                  0{idx + 1}
                </span>
                <span className="text-[15px] sm:text-base font-semibold text-[#111318] group-hover:text-[#D97706] transition-colors leading-snug">
                  {item.question}
                </span>
              </span>

              <span
                className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border transition-all duration-200 ${
                  isOpen
                    ? 'border-[#FF8A00] bg-[#FF8A00] text-[#08090C]'
                    : 'border-neutral-200 bg-[#F5F6F8] text-[#111318] group-hover:border-[#111318]/30'
                }`}
              >
                <Plus
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                  aria-hidden="true"
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${item.id}`}
                  initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={prefersReduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 pl-12 sm:pl-[52px]">
                    <p className="text-[15px] text-[#52525B] leading-relaxed">{item.answer}</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
