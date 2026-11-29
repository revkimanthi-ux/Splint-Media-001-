import { useState, useEffect } from "react";
import { NEWS_DATA } from "../data";
import { NewsPost, Page } from "../types";
import {
  Search,
  Calendar,
  Tag,
  ChevronRight,
  X,
  Clock,
  HelpCircle,
} from "lucide-react";
import { OptimizedImage } from "./OptimizedImage";
import SEOHead from "./SEOHead";
import Breadcrumbs, { generateBreadcrumbSchema } from "./Breadcrumbs";

interface NewsViewProps {
  setCurrentPage?: (page: Page) => void;
}

export default function NewsView({ setCurrentPage }: NewsViewProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | "News" | "Event" | "Announcement"
  >("all");
  const [activePost, setActivePost] = useState<NewsPost | null>(null);
  const [newsPosts, setNewsPosts] = useState<NewsPost[]>(NEWS_DATA);

  useEffect(() => {
    fetch("/api/news")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch news");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setNewsPosts(data);
        }
      })
      .catch((err) => console.warn("Using default static news data:", err));
  }, []);

  const breadcrumbSchema = generateBreadcrumbSchema([
    { label: "News & Updates", page: "news" },
  ]);

  const articleSchemas = newsPosts.map((post) => ({
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: post.title,
    description: post.summary,
    image: post.imageUrl,
    datePublished: post.date,
    publisher: {
      "@type": "Organization",
      name: "SPLINT MEDIA",
    },
  }));

  const filteredPosts = newsPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.summary.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full page-enter bg-[#111722]">
      <SEOHead
        title="News, Production Updates & Releases • SPLINT MEDIA"
        description="Stay informed with SPLINT MEDIA news, studio updates, pro audio equipment expansions, live production showcases, and IT insights."
        canonicalPath="/news"
        keywords="SPLINT MEDIA News, Production Updates, Pro Audio Releases, Live Event Showcases"
        schema={[breadcrumbSchema, ...articleSchemas]}
      />

      {setCurrentPage && (
        <Breadcrumbs
          items={[{ label: "News & Updates", page: "news" }]}
          setCurrentPage={setCurrentPage}
        />
      )}

      {/* Page Header */}
      <section
        aria-labelledby="news-page-heading"
        className="bg-[#080B10] border-b border-white/10 py-16 px-4 md:px-8 text-center relative overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-15"
          style={{
            backgroundImage: `url('./src/assets/images/splint_studio_console_1795982222700.jpg')`,
          }}
        />
        <div className="relative max-w-4xl mx-auto flex flex-col items-center gap-3 z-10">
          <span className="text-[#39A1FF] font-bold uppercase tracking-widest text-xs">
            Studio & Production Feed
          </span>
          <h1
            id="news-page-heading"
            className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-none uppercase"
          >
            News, Showcases & Announcements
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-[#7A1C2E] via-[#168BFF] to-[#39A1FF] rounded mt-1" />
          <p className="text-sm md:text-base text-[#E8EDF4]/80 max-w-2xl mt-2 font-light leading-relaxed">
            Updates from our music recording studio, IT engineering lab, pro
            audio sales and hire inventory, and live event production teams.
          </p>
        </div>
      </section>

      {/* Main Content: Filters + Cards */}
      <section
        aria-label="SPLINT MEDIA News Feed"
        className="max-w-7xl mx-auto px-4 md:px-8 py-16"
      >
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 bg-[#080B10]/80 border border-white/10 p-5 rounded-xl mb-12">
          <div className="relative w-full md:w-80">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search news and updates..."
              aria-label="Search news articles"
              className="w-full bg-[#111722] border border-white/15 focus:border-[#168BFF] text-white placeholder-white/40 text-xs pl-9 pr-4 py-2.5 rounded-lg focus:outline-none"
            />
            <Search size={14} className="absolute left-3 top-3.5 text-white/40" />
          </div>

          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {["all", "News", "Event", "Announcement"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat as any)}
                className={`px-3.5 py-1.5 rounded-md text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#168BFF] text-white border border-[#168BFF]"
                    : "text-white/75 hover:text-[#39A1FF] hover:bg-white/5 border border-transparent"
                }`}
              >
                {cat === "all" ? "All Updates" : cat + "s"}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Post List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <div
              key={post.id}
              className="bg-[#080B10]/80 border border-white/10 hover:border-[#168BFF] rounded-xl overflow-hidden shadow-lg flex flex-col group transition-all duration-300 hover:-translate-y-1"
            >
              <div className="h-48 w-full relative overflow-hidden bg-[#111722]">
                <OptimizedImage
                  src={post.imageUrl}
                  alt={post.title}
                  category="general"
                  className="group-hover:scale-105 transition-transform duration-500 filter brightness-95"
                />
                <div className="absolute top-3 left-3 bg-[#080B10] border border-[#168BFF]/40 text-[#39A1FF] font-bold text-[9px] uppercase tracking-wider px-2 py-0.5 rounded">
                  {post.category}
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col text-left items-start">
                <div className="flex items-center gap-1.5 text-xs text-white/45 mb-2">
                  <Calendar size={12} className="text-[#39A1FF]" />
                  <span>{post.date}</span>
                </div>

                <h3 className="font-sans font-bold text-base text-white line-clamp-2 leading-snug group-hover:text-[#39A1FF] transition-colors mb-3">
                  {post.title}
                </h3>

                <p className="text-xs text-[#E8EDF4]/75 line-clamp-3 leading-relaxed mb-5 font-light">
                  {post.summary}
                </p>

                <button
                  onClick={() => setActivePost(post)}
                  className="mt-auto inline-flex items-center gap-1 text-xs font-bold text-[#39A1FF] hover:text-white group/btn cursor-pointer"
                >
                  <span>Read Full Article</span>
                  <ChevronRight
                    size={14}
                    className="group-hover/btn:translate-x-0.5 transition-transform"
                  />
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <div className="py-24 text-center flex flex-col items-center justify-center gap-3">
            <HelpCircle size={36} className="text-white/20" />
            <p className="text-sm text-white/50 font-light">
              No updates match your current search filters.
            </p>
          </div>
        )}
      </section>

      {/* Detailed Reading Modal */}
      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div
            className="fixed inset-0 bg-black/85 backdrop-blur-xs"
            onClick={() => setActivePost(null)}
          />

          <div className="relative bg-[#111722] border border-[#168BFF]/40 rounded-xl overflow-hidden max-w-2xl w-full shadow-2xl z-10 flex flex-col max-h-[90vh] text-left">
            <div className="h-56 md:h-64 w-full relative overflow-hidden bg-[#080B10] flex-shrink-0">
              <OptimizedImage
                src={activePost.imageUrl}
                alt={activePost.title}
                category="general"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111722] to-black/35" />
              <div className="absolute bottom-4 left-6 right-6">
                <span className="bg-[#168BFF] text-white font-bold text-[9px] uppercase tracking-wider px-2 py-0.5 rounded inline-block mb-2">
                  {activePost.category}
                </span>
                <h2 className="font-sans font-bold text-lg md:text-xl text-white leading-tight">
                  {activePost.title}
                </h2>
              </div>
              <button
                onClick={() => setActivePost(null)}
                className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/60 hover:bg-black text-white hover:text-[#39A1FF] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close article"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex flex-col gap-4 bg-[#111722]">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/55 border-b border-white/10 pb-3">
                <div className="flex items-center gap-1.5">
                  <Clock size={12} className="text-[#39A1FF]" />
                  <span>
                    Published on:{" "}
                    <strong className="text-white">{activePost.date}</strong>
                  </span>
                </div>
                {activePost.tags && (
                  <div className="flex flex-wrap gap-1.5 items-center">
                    <Tag size={12} className="text-[#39A1FF]" />
                    {activePost.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="bg-[#080B10] text-[10px] text-[#39A1FF] px-2 py-0.5 rounded-full border border-[#168BFF]/30 font-semibold"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="text-xs md:text-sm text-[#E8EDF4]/90 leading-relaxed font-light space-y-4">
                {activePost.content.split("\n\n").map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              <div className="border-t border-white/10 pt-5 mt-4 text-center flex flex-col items-center gap-1">
                <span className="text-[10px] text-white/45">
                  SPLINT MEDIA | Media, IT & Entertainment Solutions
                </span>
                <span className="text-[9px] text-[#39A1FF] uppercase tracking-wider font-semibold">
                  WE CREATE. WE CONNECT. WE DELIVER.
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
