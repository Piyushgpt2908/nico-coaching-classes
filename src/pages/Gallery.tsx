import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { DemoBanner } from '../components/DemoBanner';
import { CTASection } from '../components/CTASection';
import { galleryCategories, galleryData, type GalleryCategory } from '../data/gallery';
import { seoMetadata } from '../data/seoMetadata';
import { usePageMetadata } from '../hooks/usePageMetadata';

export function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  usePageMetadata({
    ...seoMetadata.gallery,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Gallery' },
    ],
  });

  const filteredItems =
    selectedCategory === 'All'
      ? galleryData
      : galleryData.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <>
      <PageHeader
        badge="Centre Photos"
        title="Classroom &amp; Activity Gallery"
        description="Photo slots marked with the exact real Thane classroom shots to upload before launch."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Gallery' }]}
      />

      <section className="py-12 sm:py-16">
        <div className="section-container space-y-8">
          <DemoBanner
            title="Illustrative Preview Photos"
            message="These images are generated educational stand-ins and do not depict actual premises or students. Swap them in src/assets/ with real phone photos of your Thane classrooms and notice board."
          />

          <div
            role="group"
            aria-label="Filter gallery by category"
            className="no-scrollbar -mx-4 flex flex-nowrap gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          >
            {galleryCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  aria-pressed={active}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors active:scale-95 ${active
                    ? 'bg-[#162660] text-white'
                    : 'border border-[#E6E2DA] bg-white text-[#162660] hover:bg-[#D0E6FD]/35'
                    }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item, idx) => (
              <figure
                key={item.id}
                className="group overflow-hidden rounded-xl border border-[#E6E2DA] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="relative block aspect-16/9 w-full overflow-hidden bg-[#FAF9F7] text-left"
                  aria-label={`Open larger view of ${item.title}`}
                >
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    width={800}
                    height={450}
                  />
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#162660] text-white">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>

                <figcaption className="p-5">
                  <span className="inline-flex rounded-md bg-[#D0E6FD]/45 px-2.5 py-0.5 text-[11px] font-bold text-[#162660]">
                    {item.category}
                  </span>
                  <h2 className="mt-2 font-heading text-base font-bold text-[#162660]">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#4E5B73]">{item.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#162660]/75 p-4 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E6E2DA] px-5 py-3.5">
              <div>
                <p className="text-xs font-bold text-[#4E5B73]">{activeItem.category}</p>
                <h3 className="font-heading text-base font-bold text-[#162660]">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close image preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E6E2DA] text-[#162660] hover:bg-[#FAF9F7]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-16/9 bg-[#FAF9F7]">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E2DA] px-5 py-3.5">
              <p className="text-xs text-[#4E5B73]">{activeItem.caption}</p>
              {filteredItems.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredItems.length) % filteredItems.length,
                      )
                    }
                    aria-label="Previous image"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E6E2DA] px-3 py-1.5 text-xs font-medium text-[#162660] hover:bg-[#FAF9F7]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredItems.length)}
                    aria-label="Next image"
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E6E2DA] px-3 py-1.5 text-xs font-medium text-[#162660] hover:bg-[#FAF9F7]"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <CTASection />
    </>
  );
}
