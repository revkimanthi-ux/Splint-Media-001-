import { Page } from "../types";
import { DIVISIONS_DATA } from "../data";
import { Layers, ShieldCheck, Briefcase, CheckCircle } from "lucide-react";
import { OptimizedImage } from "./OptimizedImage";
import SEOHead from "./SEOHead";
import Breadcrumbs, { generateBreadcrumbSchema } from "./Breadcrumbs";

interface CoursesViewProps {
  setCurrentPage: (page: Page) => void;
  selectedCourseId: string;
  setSelectedCourseId: (id: string) => void;
}

export default function CoursesView({
  setCurrentPage,
  selectedCourseId,
  setSelectedCourseId,
}: CoursesViewProps) {
  // Support legacy course IDs gracefully by falling back to first division
  const currentDivision =
    DIVISIONS_DATA.find((d) => d.id === selectedCourseId) || DIVISIONS_DATA[0];

  const handleQuoteClick = () => {
    setCurrentPage("contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleProductsClick = () => {
    setCurrentPage("products");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const breadcrumbSchema = generateBreadcrumbSchema([
    { label: "Our Services", page: "services" },
    { label: currentDivision.name, page: "services" },
  ]);

  const serviceSchemas = DIVISIONS_DATA.map((div) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: div.name,
    description: div.overview,
    provider: {
      "@type": "Organization",
      name: "SPLINT MEDIA",
    },
  }));

  return (
    <div className="w-full page-enter bg-[#111722]">
      <SEOHead
        title={`${currentDivision.name} • Services | SPLINT MEDIA`}
        description={currentDivision.overview}
        canonicalPath="/services"
        keywords={`${currentDivision.name}, SPLINT MEDIA Services, Media Production, IT Solutions, Sound System Hire, Event Production`}
        schema={[breadcrumbSchema, ...serviceSchemas]}
      />

      <Breadcrumbs
        items={[
          { label: "Services", page: "services" },
          { label: currentDivision.name, page: "services" },
        ]}
        setCurrentPage={setCurrentPage}
      />

      {/* Page Header */}
      <section
        aria-labelledby="services-page-heading"
        className="bg-white border-b-4 border-[#168BFF] py-20 px-6 md:px-12 text-center relative overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-5"
          style={{ backgroundImage: `url('${currentDivision.imageUrl.replace(/^\/src\/assets\//, "./src/assets/")}')` }}
        />
        <div className="relative max-w-4xl mx-auto flex flex-col items-center gap-3 z-10">
          <span className="text-[#168BFF] font-bold uppercase tracking-[0.35em] text-xs">
            Five Integrated Divisions
          </span>
          <h1
            id="services-page-heading"
            className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#080B10] tracking-tight leading-none uppercase"
          >
            SPLINT MEDIA Services & Solutions
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-[#7A1C2E] via-[#168BFF] to-[#39A1FF] rounded mt-2" />
          <p className="text-xs md:text-sm text-[#111722]/80 max-w-2xl mt-4 font-medium leading-relaxed">
            Explore our five core business divisions spanning music, live
            recording and media production, computer and IT solutions, sound
            system sales and hire, event production, and graphic &amp; web
            design, printing and publishing.
          </p>
        </div>
      </section>

      {/* Main Layout: Side Tabs + Division Content */}
      <section
        aria-label="Service Division Explorer"
        className="max-w-7xl mx-auto px-6 md:px-12 py-20 bg-[#111722]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Side Tabs Column */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <h2 className="text-[#39A1FF] font-bold text-xs uppercase tracking-widest border-b border-white/10 pb-4 text-left">
              Select Business Division
            </h2>
            <div className="flex flex-col gap-2" role="tablist">
              {DIVISIONS_DATA.map((div) => (
                <button
                  key={div.id}
                  onClick={() => setSelectedCourseId(div.id)}
                  role="tab"
                  aria-selected={currentDivision.id === div.id}
                  className={`w-full text-left p-4 rounded-none border transition-all duration-300 flex flex-col gap-1 cursor-pointer ${
                    currentDivision.id === div.id
                      ? "bg-[#168BFF]/15 border-[#168BFF] text-white shadow-lg"
                      : "bg-white/5 border-white/10 text-white/80 hover:border-[#39A1FF]/50"
                  }`}
                >
                  <span className="text-[9px] font-bold uppercase tracking-widest text-[#39A1FF] block">
                    {div.code}
                  </span>
                  <span className="font-bold text-xs md:text-sm tracking-wider uppercase">
                    {div.name}
                  </span>
                </button>
              ))}
            </div>

            {/* Support Callout Box */}
            <div className="mt-4 bg-[#080B10]/80 border border-white/10 p-6 rounded-none text-left flex flex-col gap-3">
              <h3 className="font-bold text-xs text-[#39A1FF] uppercase tracking-widest">
                Equipment Sales & Hire Available
              </h3>
              <p className="text-xs text-[#E8EDF4]/75 leading-relaxed font-light">
                Looking to purchase IT hardware, studio gear, or hire sound and
                event production equipment? Browse our catalogue or request a
                tailored quotation.
              </p>
              <button
                onClick={handleProductsClick}
                className="font-bold text-xs text-white hover:text-[#39A1FF] flex items-center gap-2 mt-1 transition-colors uppercase tracking-widest cursor-pointer text-left"
              >
                <span>VIEW OUR PRODUCTS & HIRE →</span>
              </button>
            </div>
          </div>

          {/* Active Division Content Details Column */}
          <article
            className="lg:col-span-8 flex flex-col gap-10 text-left"
            role="tabpanel"
          >
            {/* Image Banner */}
            <div className="relative h-64 md:h-80 w-full rounded-none border border-white/10 overflow-hidden bg-[#080B10]">
              <OptimizedImage
                src={currentDivision.imageUrl}
                alt={`${currentDivision.name} at SPLINT MEDIA`}
                category={
                  currentDivision.id.includes("computer")
                    ? "it"
                    : currentDivision.id.includes("sound")
                    ? "audio"
                    : currentDivision.id.includes("design")
                    ? "design"
                    : currentDivision.id.includes("event")
                    ? "video"
                    : "music"
                }
                className="filter brightness-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111722] via-[#111722]/30 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex flex-col items-start">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#39A1FF] mb-1">
                  {currentDivision.category}
                </span>
                <h2 className="font-sans font-extrabold text-xl md:text-3xl text-white uppercase tracking-wider">
                  {currentDivision.name}
                </h2>
              </div>
            </div>

            {/* Highlighted Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white/5 border border-white/10 p-4 rounded-none flex items-center gap-3">
                <div className="w-10 h-10 bg-[#168BFF] text-white flex items-center justify-center flex-shrink-0">
                  <Layers size={16} />
                </div>
                <div>
                  <span className="text-[9px] text-white/50 uppercase tracking-widest block leading-none">
                    Division Focus
                  </span>
                  <span className="text-xs font-bold text-white uppercase tracking-wider mt-1.5 block">
                    {currentDivision.tagline}
                  </span>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 p-4 rounded-none flex items-center gap-3">
                <div className="w-10 h-10 bg-[#7A1C2E] text-white flex items-center justify-center flex-shrink-0">
                  <ShieldCheck size={16} />
                </div>
                <div>
                  <span className="text-[9px] text-white/50 uppercase tracking-widest block leading-none">
                    Service Standard
                  </span>
                  <span className="text-xs font-bold text-white uppercase tracking-wider mt-1.5 block">
                    We Connect. We Create. We Deliver.
                  </span>
                </div>
              </div>
            </div>

            {/* Division Overview */}
            <div className="flex flex-col gap-3">
              <h3 className="text-[#39A1FF] text-xs font-bold uppercase tracking-widest border-b border-white/10 pb-3">
                Division Overview
              </h3>
              <p className="text-xs sm:text-sm text-[#E8EDF4]/85 leading-relaxed font-light">
                {currentDivision.overview}
              </p>
            </div>

            {/* Services Included */}
            <div className="flex flex-col gap-4">
              <h3 className="text-[#39A1FF] text-xs font-bold uppercase tracking-widest border-b border-white/10 pb-3">
                Services & Capabilities Included
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-1">
                {currentDivision.services.map((srv, idx) => (
                  <div
                    key={idx}
                    className="bg-white/5 border border-white/10 p-4 rounded-none flex items-start gap-3"
                  >
                    <CheckCircle
                      className="text-[#39A1FF] mt-0.5 flex-shrink-0"
                      size={14}
                    />
                    <span className="text-xs text-white/95 leading-relaxed font-medium">
                      {srv}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Deliverables */}
            <div className="flex flex-col gap-4">
              <h3 className="text-[#39A1FF] text-xs font-bold uppercase tracking-widest border-b border-white/10 pb-3">
                Project Deliverables & Support
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-1">
                {currentDivision.deliverables.map((item, idx) => (
                  <div
                    key={idx}
                    className="bg-white/5 border border-white/10 p-4 rounded-none flex items-center gap-3"
                  >
                    <div className="w-8 h-8 bg-[#168BFF]/15 border border-[#168BFF]/40 text-[#39A1FF] flex items-center justify-center flex-shrink-0">
                      <Briefcase size={12} />
                    </div>
                    <span className="text-xs text-white font-medium uppercase tracking-wider leading-tight">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA bar */}
            <div className="bg-[#080B10]/80 border-2 border-[#168BFF] rounded-none p-6 flex flex-col md:flex-row justify-between items-center gap-6 mt-4 shadow-lg">
              <div className="flex flex-col items-start gap-1">
                <span className="text-[9px] text-[#39A1FF] uppercase tracking-[0.2em] font-bold">
                  Ready to start your project?
                </span>
                <p className="text-xs text-[#E8EDF4]/80 font-light leading-snug">
                  Request a tailored quote for {currentDivision.name} or explore
                  related equipment sales & hire packages.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 w-full md:w-auto">
                <button
                  onClick={handleQuoteClick}
                  className="flex-1 md:flex-none bg-[#168BFF] hover:bg-[#39A1FF] text-white font-bold uppercase text-xs tracking-widest px-6 py-3 transition-colors cursor-pointer rounded"
                >
                  GET A QUOTE
                </button>
                <button
                  onClick={handleProductsClick}
                  className="flex-1 md:flex-none bg-transparent border border-white/25 hover:border-[#39A1FF] text-white hover:text-[#39A1FF] font-bold uppercase text-xs tracking-widest px-5 py-3 transition-colors cursor-pointer rounded"
                >
                  EQUIPMENT HIRE
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
