import { useState, useEffect } from "react";
import { GALLERY_DATA } from "../data";
import { GalleryItem, Page } from "../types";
import { Camera, X, Info, Image } from "lucide-react";
import { OptimizedImage } from "./OptimizedImage";
import SEOHead from "./SEOHead";
import Breadcrumbs, { generateBreadcrumbSchema } from "./Breadcrumbs";

interface GalleryViewProps {
  setCurrentPage?: (page: Page) => void;
}

type FilterValue =
  | "all"
  | "music-production"
  | "recording"
  | "live-sound"
  | "installations"
  | "live-recording"
  | "video-production"
  | "event-management"
  | "design-printing";

export default function GalleryView({ setCurrentPage }: GalleryViewProps) {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(GALLERY_DATA);

  useEffect(() => {
    fetch("/api/gallery")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch portfolio");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setGalleryItems(data);
        }
      })
      .catch((err) => console.warn("Using default portfolio data:", err));
  }, []);

  const breadcrumbSchema = generateBreadcrumbSchema([
    { label: "Portfolio", page: "portfolio" },
  ]);

  const filterButtons: { label: string; value: FilterValue }[] = [
    { label: "All Projects", value: "all" },
    { label: "Music Productions", value: "music-production" },
    { label: "Recording Projects", value: "recording" },
    { label: "Live Sound", value: "live-sound" },
    { label: "Installations", value: "installations" },
    { label: "Live Event Recordings", value: "live-recording" },
    { label: "Video Productions", value: "video-production" },
    { label: "Event Management", value: "event-management" },
    { label: "Design, Web & Print", value: "design-printing" },
  ];

  const getCategoryLabel = (cat: string) => {
    const match = filterButtons.find((b) => b.value === cat);
    return match ? match.label : cat.replace(/-/g, " ");
  };

  const filteredData =
    filter === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  return (
    <div className="w-full page-enter bg-[#111722]">
      <SEOHead
        title="Our Portfolio & Projects • SPLINT MEDIA"
        description="Explore SPLINT MEDIA's portfolio showcasing music and live recording projects, live sound setups, equipment installations, video productions, event management, and graphic, web & print publishing."
        canonicalPath="/portfolio"
        keywords="SPLINT MEDIA Portfolio, Music Production Projects, Live Sound Projects, Equipment Installations, Video Production, Event Management, Graphic and Web Design, Printing and Publishing"
        schema={breadcrumbSchema}
      />

      {setCurrentPage && (
        <Breadcrumbs
          items={[{ label: "Portfolio", page: "portfolio" }]}
          setCurrentPage={setCurrentPage}
        />
      )}

      {/* Page Header */}
      <section className="bg-[#080B10] border-b border-white/10 py-16 px-4 md:px-8 text-center relative overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-15"
          style={{
            backgroundImage: `url('./src/assets/images/splint_live_stage_1795982222716.jpg')`,
          }}
        />
        <div className="relative max-w-4xl mx-auto flex flex-col items-center gap-3 z-10">
          <span className="text-[#39A1FF] font-bold uppercase tracking-widest text-xs">
            Studio, Audio, IT, Events &amp; Creative Print
          </span>
          <h1 className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-none uppercase">
            OUR PORTFOLIO
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-[#7A1C2E] via-[#168BFF] to-[#39A1FF] rounded mt-1" />
          <p className="text-sm md:text-base text-[#E8EDF4]/80 max-w-2xl mt-2 font-light">
            Explore selected music productions, live recordings, sound
            deployments, equipment installations, video productions, turnkey
            event management, and graphic, web &amp; print publishing work.
          </p>
        </div>
      </section>

      {/* Portfolio Filters & Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {filterButtons.map((btn) => (
            <button
              key={btn.value}
              onClick={() => setFilter(btn.value)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full border transition-all duration-300 cursor-pointer ${
                filter === btn.value
                  ? "bg-[#168BFF] border-[#168BFF] text-white shadow-lg"
                  : "bg-[#080B10]/80 border-white/15 text-white/80 hover:border-[#39A1FF]"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredData.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveItem(item)}
              className="group bg-[#080B10]/80 border border-white/10 hover:border-[#168BFF] rounded-xl overflow-hidden shadow-md cursor-pointer transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative aspect-square overflow-hidden bg-[#111722]">
                <OptimizedImage
                  src={item.imageUrl}
                  alt={item.title}
                  category={
                    item.category.includes("music") || item.category.includes("recording")
                      ? "music"
                      : item.category.includes("sound") || item.category.includes("install")
                      ? "audio"
                      : item.category.includes("design")
                      ? "design"
                      : "video"
                  }
                  className="group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#080B10]/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-left">
                  <span className="text-[9px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1 block">
                    {getCategoryLabel(item.category)}
                  </span>
                  <h4 className="font-sans font-bold text-sm text-white leading-tight mb-2">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-[#E8EDF4]/75 leading-normal line-clamp-2 font-light">
                    {item.description}
                  </p>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#39A1FF] uppercase mt-4">
                    <span>View project</span>
                    <Camera size={10} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredData.length === 0 && (
          <div className="py-20 text-center flex flex-col items-center gap-3">
            <Image size={40} className="text-white/20" />
            <p className="text-sm text-white/50 font-light">
              No projects cataloged in this category yet.
            </p>
          </div>
        )}
      </section>

      {/* Lightbox Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-black/90 backdrop-blur-xs"
            onClick={() => setActiveItem(null)}
          />

          <div className="relative bg-[#111722] border border-[#168BFF]/50 rounded-xl overflow-hidden max-w-3xl w-full shadow-2xl z-10 flex flex-col md:flex-row">
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/70 hover:bg-black text-white hover:text-[#39A1FF] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X size={16} />
            </button>

            <div className="md:w-3/5 bg-[#080B10] flex items-center justify-center">
              <OptimizedImage
                src={activeItem.imageUrl}
                alt={activeItem.title}
                category="general"
                className="max-h-[400px] md:max-h-[500px]"
              />
            </div>

            <div className="md:w-2/5 p-6 flex flex-col justify-center text-left bg-[#111722]">
              <span className="text-[9px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1.5 block">
                {getCategoryLabel(activeItem.category)}
              </span>
              <h3 className="font-sans font-bold text-lg text-white mb-3 leading-tight uppercase">
                {activeItem.title}
              </h3>
              <div className="w-10 h-0.5 bg-[#168BFF] rounded mb-4" />
              <p className="text-xs text-[#E8EDF4]/80 leading-relaxed font-light mb-6">
                {activeItem.description}
              </p>

              <div className="flex gap-2.5 items-center border-t border-white/10 pt-4 text-white/55 text-[10px]">
                <Info size={12} className="text-[#39A1FF]" />
                <span>
                  {activeItem.clientOrVenue || "SPLINT MEDIA Production Archive"}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
