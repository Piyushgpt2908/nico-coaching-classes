import { useEffect, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Expand,
  ExternalLink,
  FileText,
  Images,
  Info,
  Layers,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { DemoBanner } from '../components/DemoBanner';
import { CTASection } from '../components/CTASection';
import {
  resourceCategories,
  resourcesData,
  resourceTypes,
  type ResourceCategory,
  type ResourceType,
  type StudyResource,
} from '../data/resources';
import { galleryCategories, galleryData, type GalleryCategory } from '../data/gallery';
import { seoMetadata } from '../data/seoMetadata';
import { usePageMetadata } from '../hooks/usePageMetadata';

function getResourceIcon(type: ResourceType) {
  switch (type) {
    case 'Textbooks':
      return BookOpen;
    case 'Notes':
      return FileText;
    case 'Question Papers':
      return ClipboardList;
  }
}

type ActiveSectionTab = 'materials' | 'gallery';

export function Resources() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { hash } = useLocation();
  const initialTab: ActiveSectionTab =
    searchParams.get('tab') === 'gallery' || hash === '#gallery' ? 'gallery' : 'materials';

  const [activeTab, setActiveTab] = useState<ActiveSectionTab>(initialTab);

  // Study material state
  const [selectedType, setSelectedType] = useState<'All' | ResourceType>('All');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ResourceCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDemoResource, setSelectedDemoResource] = useState<StudyResource | null>(null);

  // Gallery state
  const [selectedGalleryCategory, setSelectedGalleryCategory] = useState<GalleryCategory>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam === 'gallery' || hash === '#gallery') {
      setActiveTab('gallery');
    } else if (tabParam === 'materials') {
      setActiveTab('materials');
    }
  }, [searchParams, hash]);

  usePageMetadata({
    ...seoMetadata.resources,
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Resources' },
    ],
  });

  const handleSwitchTab = (tab: ActiveSectionTab) => {
    setActiveTab(tab);
    setLightboxIndex(null);
    if (tab === 'gallery') {
      setSearchParams({ tab: 'gallery' }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredResources = resourcesData.filter((item) => {
    const matchesType = selectedType === 'All' || item.resourceType === selectedType;
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesQuery =
      !normalizedQuery ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.subject.toLowerCase().includes(normalizedQuery) ||
      item.standardLabel.toLowerCase().includes(normalizedQuery) ||
      item.description.toLowerCase().includes(normalizedQuery);
    return matchesType && matchesCategory && matchesQuery;
  });

  const filteredGalleryItems =
    selectedGalleryCategory === 'All'
      ? galleryData
      : galleryData.filter((item) => item.category === selectedGalleryCategory);

  const hasActiveMaterialFilters =
    selectedType !== 'All' || selectedCategory !== 'All' || normalizedQuery !== '';

  const resetMaterialFilters = () => {
    setSelectedType('All');
    setSelectedCategory('All');
    setSearchQuery('');
  };

  const getTypeCount = (type: 'All' | ResourceType) =>
    resourcesData.filter((item) => {
      const matchesType = type === 'All' || item.resourceType === type;
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        !normalizedQuery ||
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.subject.toLowerCase().includes(normalizedQuery) ||
        item.standardLabel.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery);
      return matchesType && matchesCategory && matchesQuery;
    }).length;

  const getCategoryCount = (category: 'All' | ResourceCategory) =>
    resourcesData.filter((item) => {
      const matchesType = selectedType === 'All' || item.resourceType === selectedType;
      const matchesCategory = category === 'All' || item.category === category;
      const matchesQuery =
        !normalizedQuery ||
        item.title.toLowerCase().includes(normalizedQuery) ||
        item.subject.toLowerCase().includes(normalizedQuery) ||
        item.standardLabel.toLowerCase().includes(normalizedQuery) ||
        item.description.toLowerCase().includes(normalizedQuery);
      return matchesType && matchesCategory && matchesQuery;
    }).length;

  const getGalleryCount = (category: 'All' | GalleryCategory) =>
    category === 'All'
      ? galleryData.length
      : galleryData.filter((item) => item.category === category).length;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightboxIndex(null);
      } else if (event.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredGalleryItems.length,
        );
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredGalleryItems.length) % filteredGalleryItems.length,
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredGalleryItems.length]);

  const activeLightboxItem = lightboxIndex !== null ? filteredGalleryItems[lightboxIndex] : null;

  return (
    <>
      <PageHeader
        badge="Academic Hub"
        title="Resources &amp; Classroom Gallery"
        description="Textbooks, revision notes, question papers, and classroom photo highlights in one place."
        breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Resources' }]}
      />

      <section className="py-10 sm:py-14">
        <div className="section-container space-y-8">
          {/* Top Section Switcher: Study Material vs Classroom Gallery */}
          <div
            role="tablist"
            aria-label="Resources sections"
            className="inline-flex w-full rounded-xl border border-[#E6E2DA] bg-white p-1.5 sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'materials'}
              onClick={() => handleSwitchTab('materials')}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all active:scale-[0.98] sm:flex-initial ${
                activeTab === 'materials'
                  ? 'bg-[#162660] text-white shadow-xs'
                  : 'text-[#4E5B73] hover:bg-[#FAF9F7] hover:text-[#162660]'
              }`}
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Textbooks, Notes &amp; Papers
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'gallery'}
              onClick={() => handleSwitchTab('gallery')}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all active:scale-[0.98] sm:flex-initial ${
                activeTab === 'gallery'
                  ? 'bg-[#162660] text-white shadow-xs'
                  : 'text-[#4E5B73] hover:bg-[#FAF9F7] hover:text-[#162660]'
              }`}
            >
              <Images className="h-4 w-4" aria-hidden="true" />
              Classroom Gallery
            </button>
          </div>

          {activeTab === 'materials' ? (
            <>
              <DemoBanner
                title="PDF Links Pending Upload"
                message="Each card is ready for a verified PDF or Google Drive URL in src/data/resources.ts (fileUrl). Until a link is added, clicking a card shows instructions instead of a broken download."
              />

              <div className="space-y-4 rounded-2xl border border-[#E6E2DA] bg-white p-4 sm:p-5">
                <div className="flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
                  <div
                    role="group"
                    aria-label="Filter by resource type"
                    className="no-scrollbar flex flex-nowrap items-center gap-1 overflow-x-auto rounded-xl border border-[#E6E2DA] bg-[#FAF9F7] p-1 lg:w-auto"
                  >
                    {resourceTypes.map((type) => {
                      const active = selectedType === type;
                      const TypeIcon = type === 'All' ? Layers : getResourceIcon(type);
                      const count = getTypeCount(type);
                      return (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setSelectedType(type)}
                          aria-pressed={active}
                          className={`inline-flex shrink-0 items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-all active:scale-95 sm:text-sm ${
                            active
                              ? 'bg-[#162660] text-white shadow-xs'
                              : 'text-[#162660] hover:bg-white'
                          }`}
                        >
                          <TypeIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{type}</span>
                          <span
                            className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums leading-none ${
                              active
                                ? 'bg-white/20 text-white'
                                : 'bg-white text-[#4E5B73]'
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="relative w-full lg:w-80">
                    <Search
                      className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4E5B73]"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search subject, title, or class..."
                      aria-label="Search textbooks, notes, and question papers"
                      className="w-full rounded-xl border border-[#E6E2DA] bg-[#FAF9F7] py-2.5 pl-10 pr-9 text-base text-[#162660] placeholder:text-[#4E5B73] transition-colors focus:border-[#162660] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D0E6FD]/60 sm:text-sm"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Clear search query"
                        className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[#4E5B73] transition-colors hover:bg-[#D0E6FD]/50 hover:text-[#162660]"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="rounded-xl border border-[#E6E2DA] bg-[#FAF9F7] px-3.5 py-3">
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#4E5B73]">
                      <SlidersHorizontal className="h-3.5 w-3.5 text-[#162660]" aria-hidden="true" />
                      Class / Exam Category
                    </span>

                    <div className="flex items-center gap-3 text-xs">
                      <span className="font-medium text-[#4E5B73]">
                        Showing{' '}
                        <strong className="font-bold text-[#162660]">
                          {filteredResources.length}
                        </strong>{' '}
                        of {resourcesData.length}
                      </span>
                      {hasActiveMaterialFilters && (
                        <button
                          type="button"
                          onClick={resetMaterialFilters}
                          className="inline-flex items-center gap-1 rounded-full bg-[#D0E6FD]/50 px-2.5 py-0.5 text-[11px] font-bold text-[#162660] transition-colors hover:bg-[#162660] hover:text-white"
                        >
                          <RotateCcw className="h-3 w-3" aria-hidden="true" />
                          Reset
                        </button>
                      )}
                    </div>
                  </div>

                  <div
                    role="group"
                    aria-label="Filter resources by academic category"
                    className="no-scrollbar flex flex-nowrap gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0"
                  >
                    {resourceCategories.map((category) => {
                      const active = selectedCategory === category;
                      const count = getCategoryCount(category);
                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => setSelectedCategory(category)}
                          aria-pressed={active}
                          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all active:scale-95 ${
                            active
                              ? 'bg-[#162660] text-white shadow-xs'
                              : 'border border-[#E6E2DA] bg-white text-[#162660] hover:border-[#162660]/40 hover:bg-[#D0E6FD]/35'
                          }`}
                        >
                          <span>{category}</span>
                          <span
                            className={`text-[11px] tabular-nums ${
                              active ? 'text-[#D0E6FD]' : 'text-[#4E5B73]'
                            }`}
                          >
                            {count}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {filteredResources.length === 0 ? (
                <div className="rounded-xl border border-[#E6E2DA] bg-white p-10 text-center">
                  <p className="font-heading text-base font-bold text-[#162660]">
                    No matching resources found
                  </p>
                  <p className="mt-1 text-sm text-[#4E5B73]">
                    Clear your search text or switch back to &ldquo;All&rdquo;.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedType('All');
                      setSelectedCategory('All');
                      setSearchQuery('');
                    }}
                    className="mt-4 rounded-lg bg-[#162660] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F1B47]"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {filteredResources.map((item) => {
                    const Icon = getResourceIcon(item.resourceType);
                    return (
                      <article
                        key={item.id}
                        className="flex h-full flex-col rounded-xl border border-[#E6E2DA] bg-white p-6 transition-colors hover:border-[#162660]/45"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D0E6FD]/45 text-[#162660]">
                            <Icon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <div className="flex flex-wrap justify-end gap-1.5">
                            <span className="rounded-md bg-[#FAF9F7] px-2 py-0.5 text-[11px] font-semibold text-[#162660] ring-1 ring-[#E6E2DA]">
                              {item.category}
                            </span>
                            <span className="rounded-md bg-[#F1E4D1]/55 px-2 py-0.5 text-[11px] font-bold text-[#162660]">
                              {item.resourceType}
                            </span>
                          </div>
                        </div>

                        <h2 className="mt-4 font-heading text-base font-bold text-[#162660]">
                          {item.title}
                        </h2>

                        <p className="mt-1 text-xs font-semibold text-[#4E5B73]">
                          {item.standardLabel} · {item.subject}
                        </p>

                        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4E5B73]">
                          {item.description}
                        </p>

                        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E6E2DA] pt-4">
                          <span className="text-xs font-medium text-[#4E5B73]">
                            {item.formatLabel}
                          </span>

                          {item.fileUrl ? (
                            <a
                              href={item.fileUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#162660] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0F1B47]"
                            >
                              Open PDF
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setSelectedDemoResource(item)}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E2DA] bg-[#FAF9F7] px-3.5 py-2 text-xs font-semibold text-[#162660] transition-colors hover:bg-[#D0E6FD]/40"
                            >
                              <Info className="h-3.5 w-3.5 text-[#162660]" aria-hidden="true" />
                              Upload Slot Info
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            <div id="gallery" className="space-y-8">
              <DemoBanner
                title="Illustrative Preview Photos"
                message="These images are generated educational stand-ins and do not depict actual premises or students. Swap them in src/assets/ with real phone photos of your Thane classrooms and notice board."
              />

              <div className="flex flex-col gap-3 rounded-2xl border border-[#E6E2DA] bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <div
                  role="group"
                  aria-label="Filter gallery by category"
                  className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0"
                >
                  {galleryCategories.map((category) => {
                    const active = selectedGalleryCategory === category;
                    const count = getGalleryCount(category);
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => {
                          setSelectedGalleryCategory(category);
                          setLightboxIndex(null);
                        }}
                        aria-pressed={active}
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all active:scale-95 sm:text-sm ${
                          active
                            ? 'bg-[#162660] text-white shadow-xs'
                            : 'border border-[#E6E2DA] bg-[#FAF9F7] text-[#162660] hover:border-[#162660]/40 hover:bg-[#D0E6FD]/35'
                        }`}
                      >
                        <span>{category}</span>
                        <span
                          className={`text-[11px] tabular-nums ${
                            active ? 'text-[#D0E6FD]' : 'text-[#4E5B73]'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[#E6E2DA]/70 pt-2.5 text-xs sm:border-t-0 sm:pt-0">
                  <span className="font-medium text-[#4E5B73]">
                    Showing{' '}
                    <strong className="font-bold text-[#162660]">
                      {filteredGalleryItems.length}
                    </strong>{' '}
                    of {galleryData.length} photos
                  </span>
                  {selectedGalleryCategory !== 'All' && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedGalleryCategory('All');
                        setLightboxIndex(null);
                      }}
                      className="inline-flex items-center gap-1 rounded-full bg-[#D0E6FD]/45 px-2.5 py-0.5 text-[11px] font-bold text-[#162660] transition-colors hover:bg-[#162660] hover:text-white"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      Reset
                    </button>
                  )}
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredGalleryItems.map((item, idx) => (
                  <figure
                    key={item.id}
                    className="group overflow-hidden rounded-xl border border-[#E6E2DA] bg-white transition-colors hover:border-[#162660]/45"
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
          )}
        </div>
      </section>

      {/* Resource Demo Info Modal */}
      {selectedDemoResource && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Resource slot configuration information"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#162660]/65 p-4 backdrop-blur-xs"
          onClick={() => setSelectedDemoResource(null)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-[#E6E2DA] bg-white p-6 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-flex rounded-md bg-[#D0E6FD]/45 px-2.5 py-0.5 text-[11px] font-bold text-[#162660]">
                  {selectedDemoResource.category} · {selectedDemoResource.resourceType}
                </span>
                <h3 className="mt-2 font-heading text-lg font-bold text-[#162660]">
                  {selectedDemoResource.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDemoResource(null)}
                aria-label="Close modal"
                className="rounded-lg p-1 text-[#4E5B73] hover:bg-[#FAF9F7] hover:text-[#162660]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#4E5B73]">
              No PDF is attached to this slot yet. Add a verified PDF or Google Drive link to{' '}
              <code className="rounded bg-[#FAF9F7] px-1 py-0.5 text-xs text-[#162660]">fileUrl</code>{' '}
              for <code className="rounded bg-[#FAF9F7] px-1 py-0.5 text-xs text-[#162660]">{selectedDemoResource.id}</code>{' '}
              in <code className="rounded bg-[#FAF9F7] px-1 py-0.5 text-xs text-[#162660]">src/data/resources.ts</code>.
            </p>

            <div className="mt-5 flex flex-wrap justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setSelectedDemoResource(null)}
                className="rounded-lg border border-[#E6E2DA] px-4 py-2 text-xs font-semibold text-[#162660] hover:bg-[#FAF9F7]"
              >
                Close
              </button>
              <Link
                to="/admissions"
                onClick={() => setSelectedDemoResource(null)}
                className="rounded-lg bg-[#162660] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F1B47]"
              >
                Ask for Printed Copy
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Gallery Lightbox Modal */}
      {activeLightboxItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#162660]/75 p-4 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E6E2DA] px-5 py-3.5">
              <div>
                <p className="text-xs font-bold text-[#4E5B73]">{activeLightboxItem.category}</p>
                <h3 className="font-heading text-base font-bold text-[#162660]">
                  {activeLightboxItem.title}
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
                src={activeLightboxItem.image}
                alt={activeLightboxItem.alt}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6E2DA] px-5 py-3.5">
              <p className="text-xs text-[#4E5B73]">{activeLightboxItem.caption}</p>
              {filteredGalleryItems.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + filteredGalleryItems.length) %
                          filteredGalleryItems.length,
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
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % filteredGalleryItems.length)
                    }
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
