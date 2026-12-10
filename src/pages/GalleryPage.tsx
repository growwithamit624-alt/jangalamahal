import { useEffect, useState } from 'react';
import { Camera, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { galleryCategories, galleryItems, type GalleryCategory } from '../data/gallery';
import { SafeImage } from '../components/SafeImage';
import { PageHeroBanner } from '../components/PageHeroBanner';
import { FinalEnquiryCta } from '../components/FinalEnquiryCta';
import { Reveal } from '../components/MotionPrimitives';
import { usePageMeta } from '../hooks/usePageMeta';

export function GalleryPage() {
  usePageMeta({
    title: 'Student Projects & Gallery | Jangalmahal Digital Academy, Jhargram',
    description:
      'Explore academy classrooms, computer learning sessions, AI projects, digital marketing exercises, and events at Jangalmahal Digital Academy in Jhargram.',
  });

  const [activeCategory, setActiveCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const activeLightboxItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const handleCategorySelect = (category: 'All' | GalleryCategory) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  return (
    <div>
      <PageHeroBanner
        kicker="Student Projects & Gallery"
        title={
          <>
            Learning Beyond the <span className="text-[#FF8A00]">Classroom</span>
          </>
        }
        subtitle="A dedicated showcase for genuine classroom photography, hands-on computer education, AI explorations, digital marketing practice, and academy activities in Jhargram."
      />

      {/* Filter Bar + Editorial Gallery Grid */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-8 rounded-2xl bg-[#F5F6F8] border border-neutral-200 p-5">
            <p className="text-sm text-[#52525B] leading-relaxed">
              <strong className="text-[#111318]">Authenticity Policy:</strong> All slots below are
              clearly marked media placeholders until official academy photographs and verified
              student projects are uploaded in{' '}
              <code className="text-xs bg-white px-1.5 py-0.5 rounded border border-neutral-200 text-[#111318]">
                src/data/gallery.ts
              </code>
              .
            </p>
          </Reveal>

          {/* Interactive Category Filter Controls (Touch-Friendly >=44px) */}
          <div
            role="tablist"
            aria-label="Filter gallery by category"
            className="flex flex-wrap items-center gap-2 mb-10"
          >
            {galleryCategories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategorySelect(category)}
                  className={`min-h-[44px] px-4 py-2 text-sm font-medium rounded-xl transition-all duration-150 whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? 'bg-[#111318] text-white shadow-sm'
                      : 'bg-[#F5F6F8] text-[#52525B] hover:text-[#111318] hover:bg-neutral-200/70'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Asymmetrical Editorial Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-6">
            {filteredItems.map((item, idx) => {
              const spanClass =
                activeCategory === 'All' && idx === 0
                  ? 'lg:col-span-7'
                  : activeCategory === 'All' && idx === 1
                    ? 'lg:col-span-5'
                    : 'lg:col-span-4';

              const isDarkAccent = idx === 0;

              return (
                <article
                  key={item.id}
                  className={`${spanClass} group rounded-2xl border overflow-hidden transition-all duration-200 hover:-translate-y-0.5 flex flex-col ${
                    isDarkAccent
                      ? 'bg-[#111318] border-white/10 text-white hover:border-[#FF8A00]/45'
                      : 'bg-white border-neutral-200 text-[#111318] hover:border-[#111318]/40'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    aria-label={`Inspect ${item.title} in lightbox`}
                    className={`relative aspect-[4/3] w-full border-b flex flex-col items-center justify-center p-6 text-center overflow-hidden cursor-pointer ${
                      isDarkAccent
                        ? 'bg-[#08090C] border-white/10'
                        : 'bg-[#F5F6F8] border-neutral-200/80'
                    }`}
                  >
                    {item.imageUrl ? (
                      <SafeImage
                        src={item.imageUrl}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    ) : (
                      <>
                        <div
                          className={`w-12 h-12 rounded-xl border border-dashed flex items-center justify-center mb-3 transition-colors ${
                            isDarkAccent
                              ? 'border-[#FF8A00]/45 bg-white/[0.03] text-[#FF8A00]'
                              : 'border-[#111318]/25 bg-white text-[#52525B] group-hover:text-[#FF8A00] group-hover:border-[#FF8A00]'
                          }`}
                        >
                          <Camera className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <p
                          className={`text-xs font-semibold uppercase tracking-wider ${
                            isDarkAccent ? 'text-white/80' : 'text-[#111318]/75'
                          }`}
                        >
                          {item.slotType}
                        </p>
                        <p
                          className={`text-xs mt-1 max-w-[240px] ${
                            isDarkAccent ? 'text-[#A1A1AA]' : 'text-[#52525B]'
                          }`}
                        >
                          Tap to preview frame details
                        </p>
                      </>
                    )}
                    <span
                      className={`absolute top-3 right-3 w-9 h-9 rounded-lg border flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity ${
                        isDarkAccent
                          ? 'bg-[#111318]/90 border-white/15 text-white'
                          : 'bg-white/95 border-neutral-200 text-[#111318]'
                      }`}
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-semibold text-[#FF8A00] mb-1.5">
                        {item.category}
                      </p>
                      <h2
                        className={`text-base sm:text-lg font-bold ${
                          isDarkAccent ? 'text-white' : 'text-[#111318]'
                        }`}
                      >
                        {item.title}
                      </h2>
                      <p
                        className={`mt-2 text-sm leading-relaxed ${
                          isDarkAccent ? 'text-[#A1A1AA]' : 'text-[#52525B]'
                        }`}
                      >
                        {item.caption}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Obsidian Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-[#08090C]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="bg-[#111318] text-white rounded-2xl max-w-3xl w-full overflow-hidden border border-white/12 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-white/10">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#FF8A00]">
                  {activeLightboxItem.category} · {lightboxIndex + 1} / {filteredItems.length}
                </p>
                <h2 id="lightbox-title" className="text-base font-semibold text-white truncate">
                  {activeLightboxItem.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close lightbox"
                className="w-10 h-10 rounded-xl border border-white/15 flex items-center justify-center text-white hover:bg-white/10 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#08090C] aspect-[16/10] flex flex-col items-center justify-center p-8 text-center">
              {activeLightboxItem.imageUrl ? (
                <SafeImage
                  src={activeLightboxItem.imageUrl}
                  alt={activeLightboxItem.title}
                  loading="eager"
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="max-w-md mx-auto">
                  <div className="w-16 h-16 rounded-2xl border border-dashed border-[#FF8A00]/45 bg-white/[0.03] flex items-center justify-center mx-auto mb-4">
                    <Camera className="w-7 h-7 text-[#FF8A00]" aria-hidden="true" />
                  </div>
                  <p className="text-sm font-semibold text-white">
                    {activeLightboxItem.slotType}
                  </p>
                  <p className="text-sm text-[#A1A1AA] mt-2 leading-relaxed">
                    {activeLightboxItem.caption}
                  </p>
                  <p className="text-xs text-[#A1A1AA]/80 mt-4">
                    Add real photograph URL in{' '}
                    <code className="bg-white/8 px-1.5 py-0.5 rounded border border-white/12 text-white">
                      src/data/gallery.ts
                    </code>{' '}
                    (ID: {activeLightboxItem.id})
                  </p>
                </div>
              )}

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    aria-label="Previous item"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#111318]/90 border border-white/15 shadow-lg flex items-center justify-center text-white hover:border-[#FF8A00] hover:text-[#FF8A00] cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
                    aria-label="Next item"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-[#111318]/90 border border-white/15 shadow-lg flex items-center justify-center text-white hover:border-[#FF8A00] hover:text-[#FF8A00] cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 bg-[#111318] border-t border-white/10">
              <p className="text-sm text-[#A1A1AA]">{activeLightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}

      <FinalEnquiryCta />
    </div>
  );
}
