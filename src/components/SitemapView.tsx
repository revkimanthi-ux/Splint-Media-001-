import { Map, Layers, Info, Image as ImageIcon, FileText } from "lucide-react";
import SEOHead from "./SEOHead";
import Breadcrumbs, { generateBreadcrumbSchema } from "./Breadcrumbs";
import { Page } from "../types";

interface SitemapViewProps {
  setCurrentPage: (page: Page) => void;
  setSelectedCourseId: (id: string) => void;
}

export default function SitemapView({ setCurrentPage, setSelectedCourseId }: SitemapViewProps) {
  const breadcrumbSchema = generateBreadcrumbSchema([{ label: "HTML Sitemap", page: "sitemap" }]);

  const handleNavigate = (page: Page, divisionId?: string) => {
    if (divisionId) {
      setSelectedCourseId(divisionId);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full bg-[#111722] min-h-screen text-white">
      <SEOHead
        title="HTML Sitemap • SPLINT MEDIA"
        description="Complete directory of SPLINT MEDIA pages, business divisions, equipment sales and sound system hire catalogue, portfolio showcases, and enquiry channels."
        canonicalPath="/sitemap"
        keywords="SPLINT MEDIA Sitemap, Media IT Entertainment Directory, Sound System Hire, Music Recording Services"
        schema={breadcrumbSchema}
      />

      <Breadcrumbs items={[{ label: "HTML Sitemap", page: "sitemap" }]} setCurrentPage={setCurrentPage} />

      <section aria-labelledby="sitemap-heading" className="py-12 md:py-16 px-4 md:px-12 bg-gradient-to-b from-[#080B10] to-[#111722] border-b border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#168BFF]/15 border border-[#168BFF]/40 text-[#39A1FF] text-xs font-bold uppercase tracking-wider mb-4">
            <Map size={14} />
            <span>Crawler & Navigation Index</span>
          </div>
          <h1 id="sitemap-heading" className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase">
            HTML Website Sitemap
          </h1>
          <div className="w-24 h-1 bg-[#168BFF] rounded mx-auto mt-3" />
          <p className="text-sm md:text-base text-[#E8EDF4]/80 max-w-2xl mx-auto mt-4 font-light leading-relaxed">
            Quickly navigate to any division, product catalogue, portfolio category, or enquiry channel across SPLINT MEDIA.
          </p>
        </div>
      </section>

      <section aria-label="Sitemap Content Sections" className="py-12 px-4 md:px-12 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Main Company Pages */}
          <div className="bg-[#080B10] border border-white/10 rounded-xl p-6">
            <div className="flex items-center gap-3 pb-3 mb-4 border-b border-white/10 text-[#39A1FF]">
              <Info size={20} />
              <h2 className="text-lg font-bold text-white uppercase tracking-wider">Main Company Pages</h2>
            </div>
            <ul className="space-y-3 text-sm text-[#E8EDF4]/80">
              <li>
                <a
                  href="/"
                  onClick={(e) => { e.preventDefault(); handleNavigate("home"); }}
                  className="hover:text-[#39A1FF] hover:underline transition-colors flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#168BFF]" />
                  Home (SPLINT MEDIA Overview)
                </a>
              </li>
              <li>
                <a
                  href="/about"
                  onClick={(e) => { e.preventDefault(); handleNavigate("about"); }}
                  className="hover:text-[#39A1FF] hover:underline transition-colors flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#168BFF]" />
                  About Us (Mission, Vision, Values & Divisions)
                </a>
              </li>
              <li>
                <a
                  href="/products"
                  onClick={(e) => { e.preventDefault(); handleNavigate("products"); }}
                  className="hover:text-[#39A1FF] hover:underline transition-colors flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#168BFF]" />
                  Products, Equipment Sales & Sound System Hire
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => { e.preventDefault(); handleNavigate("contact"); }}
                  className="hover:text-[#39A1FF] hover:underline transition-colors flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#168BFF]" />
                  Contact Us & Get a Quote
                </a>
              </li>
              <li>
                <a
                  href="/faq"
                  onClick={(e) => { e.preventDefault(); handleNavigate("faq"); }}
                  className="hover:text-[#39A1FF] hover:underline transition-colors flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#168BFF]" />
                  Frequently Asked Questions (FAQ)
                </a>
              </li>
            </ul>
          </div>

          {/* Business Divisions */}
          <div className="bg-[#080B10] border border-white/10 rounded-xl p-6">
            <div className="flex items-center gap-3 pb-3 mb-4 border-b border-white/10 text-[#39A1FF]">
              <Layers size={20} />
              <h2 className="text-lg font-bold text-white uppercase tracking-wider">Five Business Divisions</h2>
            </div>
            <ul className="space-y-3 text-sm text-[#E8EDF4]/80">
              <li>
                <a
                  href="/services"
                  onClick={(e) => { e.preventDefault(); handleNavigate("services"); }}
                  className="hover:text-[#39A1FF] hover:underline transition-colors flex items-center gap-2 font-semibold text-white"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#168BFF]" />
                  Explore All Services Overview
                </a>
              </li>
              <li>
                <a
                  href="/services/music-production"
                  onClick={(e) => { e.preventDefault(); handleNavigate("services", "music-production"); }}
                  className="hover:text-[#39A1FF] hover:underline transition-colors flex items-center gap-2 pl-4 text-xs"
                >
                  • Music Recording & Production
                </a>
              </li>
              <li>
                <a
                  href="/services/computer-it"
                  onClick={(e) => { e.preventDefault(); handleNavigate("services", "computer-it"); }}
                  className="hover:text-[#39A1FF] hover:underline transition-colors flex items-center gap-2 pl-4 text-xs"
                >
                  • Computer Solutions & IT
                </a>
              </li>
              <li>
                <a
                  href="/services/sound-audio"
                  onClick={(e) => { e.preventDefault(); handleNavigate("services", "sound-audio"); }}
                  className="hover:text-[#39A1FF] hover:underline transition-colors flex items-center gap-2 pl-4 text-xs"
                >
                  • Sound Systems & Professional Audio
                </a>
              </li>
              <li>
                <a
                  href="/services/live-media"
                  onClick={(e) => { e.preventDefault(); handleNavigate("services", "live-media"); }}
                  className="hover:text-[#39A1FF] hover:underline transition-colors flex items-center gap-2 pl-4 text-xs"
                >
                  • Live Recording & Media Production
                </a>
              </li>
              <li>
                <a
                  href="/services/event-production"
                  onClick={(e) => { e.preventDefault(); handleNavigate("services", "event-production"); }}
                  className="hover:text-[#39A1FF] hover:underline transition-colors flex items-center gap-2 pl-4 text-xs"
                >
                  • Event Management & Production
                </a>
              </li>
            </ul>
          </div>

          {/* Portfolio, News & Technical Files */}
          <div className="bg-[#080B10] border border-white/10 rounded-xl p-6">
            <div className="flex items-center gap-3 pb-3 mb-4 border-b border-white/10 text-[#39A1FF]">
              <ImageIcon size={20} />
              <h2 className="text-lg font-bold text-white uppercase tracking-wider">Portfolio & Updates</h2>
            </div>
            <ul className="space-y-3 text-sm text-[#E8EDF4]/80">
              <li>
                <a
                  href="/portfolio"
                  onClick={(e) => { e.preventDefault(); handleNavigate("portfolio"); }}
                  className="hover:text-[#39A1FF] hover:underline transition-colors flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#168BFF]" />
                  Our Portfolio (Studio, Live Sound & Events)
                </a>
              </li>
              <li>
                <a
                  href="/news"
                  onClick={(e) => { e.preventDefault(); handleNavigate("news"); }}
                  className="hover:text-[#39A1FF] hover:underline transition-colors flex items-center gap-2"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#168BFF]" />
                  Latest News, Launches & Showcases
                </a>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#39A1FF] hover:underline transition-colors flex items-center gap-2 text-xs text-[#39A1FF]"
                >
                  <FileText size={14} />
                  XML Sitemap (sitemap.xml)
                </a>
              </li>
              <li>
                <a
                  href="/robots.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#39A1FF] hover:underline transition-colors flex items-center gap-2 text-xs text-[#39A1FF]"
                >
                  <FileText size={14} />
                  Robots Directive File (robots.txt)
                </a>
              </li>
            </ul>
          </div>

        </div>
      </section>
    </div>
  );
}
