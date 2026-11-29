import { useState, useEffect } from "react";
import { Page } from "../types";
import { DIVISIONS_DATA, TESTIMONIALS_DATA, NEWS_DATA } from "../data";
import { CheckCircle, Speaker } from "lucide-react";
import HeroCarousel from "./HeroCarousel";
import { OptimizedImage } from "./OptimizedImage";
import SEOHead from "./SEOHead";
import FAQSection, { generateFAQSchema } from "./FAQSection";

interface HomeViewProps {
  setCurrentPage: (page: Page) => void;
  setSelectedCourseId: (id: string) => void;
}

const HOME_FAQS = [
  {
    question: "What services does SPLINT MEDIA provide?",
    answer:
      "SPLINT MEDIA operates five integrated divisions: Music Recording & Production, Computer Solutions & IT, Sound Systems & Professional Audio, Live Recording & Media Production, and Event Management & Production.",
  },
  {
    question: "Does SPLINT MEDIA offer both equipment sales and equipment hire?",
    answer:
      "Yes. SPLINT MEDIA provides BOTH Equipment Sales (computers, laptops, accessories, studio recording gear, audio interfaces, digital mixing consoles, PA speakers, subwoofers, amplifiers, microphones, studio monitors) and Equipment Hire for sound systems, live recording, and event production.",
  },
  {
    question: "Can I book SPLINT MEDIA for live concert, church, or corporate event production?",
    answer:
      "Yes. Our Live Recording and Event Management divisions handle multitrack live audio recording, video production, livestreaming, video switching, stage management, and complete sound and lighting coordination.",
  },
  {
    question: "How do I request pricing, equipment availability, or book a studio session?",
    answer:
      "Visit our Products & Hire page or Contact page to submit a tailored quote request, upload an event specification or tech rider, or send an instant WhatsApp enquiry to our team.",
  },
];

export default function HomeView({
  setCurrentPage,
  setSelectedCourseId,
}: HomeViewProps) {
  const [newsPosts, setNewsPosts] = useState(NEWS_DATA);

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
      .catch((err) =>
        console.warn("Using default static news in HomeView:", err)
      );
  }, []);

  const handleDivisionClick = (divisionId: string) => {
    setSelectedCourseId(divisionId);
    setCurrentPage("services");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavClick = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const faqSchema = generateFAQSchema(HOME_FAQS);

  return (
    <div className="w-full page-enter bg-[#111722]">
      <SEOHead
        title="SPLINT MEDIA • Media, IT & Entertainment Solutions"
        description="TECHNOLOGY MEETS CREATIVITY. From professional music production and sound engineering to computer solutions, equipment sales, sound system hire and event production, SPLINT MEDIA delivers."
        canonicalPath="/"
        keywords="SPLINT MEDIA, Music Production, Computer Solutions, Sound System Hire, Pro Audio Sales, Live Recording, Video Production, Event Management"
        schema={faqSchema}
      />

      {/* Visually Hidden H1 for Accessibility & SEO */}
      <h1 className="sr-only">
        SPLINT MEDIA — Technology Meets Creativity. Media, IT & Entertainment Solutions.
      </h1>

      {/* 1. HERO SECTION - CONTENT SLIDER WITH SPLIT LAYOUT */}
      <HeroCarousel
        setCurrentPage={setCurrentPage}
        setSelectedCourseId={setSelectedCourseId}
      />

      {/* 2. CAPABILITIES / POSITIONING BAR */}
      <section
        aria-label="SPLINT MEDIA Core Pillars"
        className="bg-[#080B10] border-y border-[#168BFF] py-12 px-6 md:px-12"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8 md:gap-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 w-full md:w-auto">
            <div className="flex flex-col items-start">
              <span className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                5 DIVISIONS
              </span>
              <span className="text-[9px] md:text-[10px] text-[#39A1FF] uppercase tracking-widest font-bold mt-1">
                INTEGRATED SOLUTIONS
              </span>
            </div>
            <div className="flex flex-col items-start">
              <span className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                SALES & HIRE
              </span>
              <span className="text-[9px] md:text-[10px] text-[#39A1FF] uppercase tracking-widest font-bold mt-1">
                PRO AUDIO & IT GEAR
              </span>
            </div>
            <div className="flex flex-col items-start">
              <span className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                MULTITRACK
              </span>
              <span className="text-[9px] md:text-[10px] text-[#39A1FF] uppercase tracking-widest font-bold mt-1">
                STUDIO & LIVE CAPTURE
              </span>
            </div>
            <div className="flex flex-col items-start">
              <span className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
                TURNKEY
              </span>
              <span className="text-[9px] md:text-[10px] text-[#39A1FF] uppercase tracking-widest font-bold mt-1">
                TECHNICAL PRODUCTION
              </span>
            </div>
          </div>
          <div className="text-left md:text-right text-[10px] text-white/75 leading-relaxed tracking-wider font-semibold border-t md:border-t-0 border-white/10 pt-4 md:pt-0 w-full md:w-auto">
            SPLINT MEDIA — MEDIA, IT & ENTERTAINMENT SOLUTIONS
            <br />
            <span className="text-[#39A1FF]">WE CREATE. WE CONNECT. WE DELIVER.</span>
          </div>
        </div>
      </section>

      {/* 3. FIVE BUSINESS DIVISIONS SHOWCASE (White Highlight Grid) */}
      <section
        aria-labelledby="divisions-heading"
        className="bg-white border-b border-[#E8EDF4] py-20 px-6 md:px-12 text-center"
      >
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-3 mb-16">
          <span className="text-[#168BFF] uppercase tracking-[0.35em] text-[10px] md:text-xs font-bold block">
            Media, IT & Entertainment Solutions
          </span>
          <h2
            id="divisions-heading"
            className="font-sans font-extrabold text-3xl sm:text-4xl text-[#080B10] tracking-tight leading-none uppercase"
          >
            Our Five Core Business Divisions
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#7A1C2E] via-[#168BFF] to-[#39A1FF] rounded mt-2" />
          <p className="text-xs sm:text-sm text-[#111722]/80 leading-relaxed max-w-3xl mt-2 font-medium">
            From professional music production and sound engineering to computer
            solutions, equipment sales, sound system hire and event production,
            SPLINT MEDIA delivers the technology, creativity and expertise that
            bring ideas to life.
          </p>
        </div>

        {/* Clean White & Light-Grey Highlights Grid Style */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 border border-[#E8EDF4] divide-y md:divide-y-0 md:divide-x divide-[#E8EDF4] bg-white shadow-sm">
          {DIVISIONS_DATA.map((division, idx) => (
            <article
              key={division.id}
              onClick={() => handleDivisionClick(division.id)}
              className={`p-7 flex flex-col justify-between text-left min-h-[320px] cursor-pointer group transition-all duration-300 ${
                idx % 2 === 1 ? "bg-[#E8EDF4]/55" : "bg-white"
              } hover:bg-[#111722]`}
            >
              <div>
                <span className="text-[9px] font-bold text-[#168BFF] group-hover:text-[#39A1FF] uppercase tracking-widest block mb-3">
                  {division.code}
                </span>
                <h3 className="text-[#080B10] font-extrabold text-lg leading-snug uppercase tracking-tight group-hover:text-white transition-colors duration-300">
                  {division.name}
                </h3>
                <p className="text-xs text-[#111722]/75 leading-relaxed font-medium mt-4 group-hover:text-[#E8EDF4]/85 transition-colors duration-300 line-clamp-5">
                  {division.summary}
                </p>
              </div>
              <span className="text-[#168BFF] group-hover:text-[#39A1FF] text-[10px] font-extrabold tracking-widest mt-8 flex items-center gap-1 uppercase">
                EXPLORE DIVISION{" "}
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </span>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => handleNavClick("services")}
            className="bg-[#168BFF] text-white border border-[#168BFF] px-8 py-4 font-bold text-xs tracking-widest uppercase hover:bg-[#080B10] hover:border-[#080B10] transition-all duration-300 cursor-pointer rounded"
          >
            EXPLORE OUR SERVICES
          </button>
          <button
            onClick={() => handleNavClick("products")}
            className="bg-[#080B10] text-white border border-[#080B10] px-8 py-4 font-bold text-xs tracking-widest uppercase hover:bg-[#168BFF] hover:border-[#168BFF] transition-all duration-300 cursor-pointer rounded"
          >
            VIEW OUR PRODUCTS
          </button>
          <button
            onClick={() => handleNavClick("contact")}
            className="bg-white text-[#080B10] border border-[#080B10]/25 px-8 py-4 font-bold text-xs tracking-widest uppercase hover:border-[#168BFF] hover:text-[#168BFF] transition-all duration-300 cursor-pointer rounded"
          >
            GET A QUOTE
          </button>
        </div>
      </section>

      {/* 4. WHY CHOOSE SPLINT MEDIA SECTION */}
      <section
        aria-labelledby="why-choose-heading"
        className="bg-[#111722] py-20 px-6 md:px-12 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left key list */}
          <div className="flex flex-col items-start gap-6 text-left">
            <span className="text-[#39A1FF] font-bold uppercase tracking-widest text-xs">
              Technology Meets Creativity
            </span>
            <h2
              id="why-choose-heading"
              className="font-sans font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-none uppercase"
            >
              Why Partner With SPLINT MEDIA?
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#9E2A3B] via-[#168BFF] to-[#39A1FF] rounded" />
            <p className="text-sm text-[#E8EDF4]/80 leading-relaxed font-light">
              We bring together creative audio-visual production, dependable IT
              and computer engineering, and professional sound equipment supply
              under one roof—eliminating fragmented vendors for artists,
              churches, and enterprises.
            </p>

            <div className="flex flex-col gap-6 mt-4">
              {[
                {
                  title: "Music Recording, Mixing & Mastering",
                  desc: "Acoustic studio control rooms for vocal tracking, custom composition, sound design, commercial jingles, and release-ready mastering.",
                },
                {
                  title: "Computer Repairs, Upgrades & IT Solutions",
                  desc: "Fast desktop and laptop servicing, hardware upgrades, OS and software installation, structured networking, and IT consultancy.",
                },
                {
                  title: "Equipment Sales & Professional Sound Hire",
                  desc: "Both outright pro audio & computer sales and turnkey sound system hire featuring digital consoles, speakers, subwoofers, amplifiers, and wireless mics.",
                },
                {
                  title: "Live Recording, Video & Event Production",
                  desc: "Multitrack live capture, multi-camera video switching, livestreaming, stage management, and complete technical coordination for every event.",
                },
              ].map((point, idx) => (
                <div key={idx} className="flex gap-4 items-start">
                  <CheckCircle
                    className="text-[#39A1FF] flex-shrink-0 mt-0.5"
                    size={18}
                  />
                  <div>
                    <h3 className="font-bold text-sm text-white uppercase tracking-wide">
                      {point.title}
                    </h3>
                    <p className="text-xs text-[#E8EDF4]/70 leading-relaxed mt-1 font-light">
                      {point.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right graphics mosaic */}
          <div className="relative flex justify-center">
            <div className="grid grid-cols-2 gap-4 w-full max-w-md relative">
              <div className="space-y-4">
                <div className="rounded overflow-hidden border border-white/10 aspect-square">
                  <OptimizedImage
                    src="/src/assets/images/splint_mic_interface_1795982224324.jpg"
                    alt="Professional studio condenser microphone and audio interface at SPLINT MEDIA"
                    category="music"
                    className="filter brightness-95"
                  />
                </div>
                <div className="rounded border-2 border-[#168BFF] bg-[#168BFF] p-6 text-white flex flex-col justify-end aspect-[4/3]">
                  <span className="text-2xl font-extrabold tracking-tighter">
                    SALES & HIRE
                  </span>
                  <span className="text-[9px] uppercase font-bold tracking-widest mt-1 text-white/90">
                    PRO AUDIO & IT HARDWARE
                  </span>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded border-2 border-[#7A1C2E]/80 bg-gradient-to-br from-[#080B10] to-[#260D15] p-6 text-[#E8EDF4] flex flex-col justify-end aspect-[4/3]">
                  <span className="text-2xl font-extrabold tracking-tighter text-white">
                    STUDIO TO STAGE
                  </span>
                  <span className="text-[9px] uppercase font-bold tracking-widest mt-1 text-[#FF8CA0]">
                    LIVE & EVENT PRODUCTION
                  </span>
                </div>
                <div className="rounded overflow-hidden border border-white/10 aspect-square">
                  <OptimizedImage
                    src="/src/assets/images/splint_it_workstation_1795982223206.jpg"
                    alt="SPLINT MEDIA computer solutions and hardware engineering bench"
                    category="it"
                    className="filter brightness-95"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EQUIPMENT SALES, HIRE & PORTFOLIO HIGHLIGHT BANNER */}
      <section
        aria-labelledby="equipment-highlight-heading"
        className="bg-[#080B10] py-16 px-6 md:px-12 border-b border-white/10"
      >
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 bg-gradient-to-r from-[#111722] via-[#191422] to-[#172133] p-8 md:p-10 rounded-2xl border border-[#168BFF]/35 shadow-xl">
          <div className="flex items-start gap-4">
            <div className="p-4 bg-[#7A1C2E]/25 border border-[#9E2A3B]/55 rounded-xl text-[#FF8CA0] flex-shrink-0">
              <Speaker size={32} />
            </div>
            <div>
              <span className="text-[#39A1FF] font-bold uppercase text-xs tracking-widest block mb-1">
                Equipment Sales & Sound System Hire
              </span>
              <h2
                id="equipment-highlight-heading"
                className="text-xl md:text-2xl font-black text-white uppercase tracking-tight"
              >
                Need Pro Audio Gear, Computers or Full Event Production?
              </h2>
              <p className="text-xs md:text-sm text-[#E8EDF4]/80 mt-2 max-w-2xl font-light leading-relaxed">
                SPLINT MEDIA supplies computers, laptops, recording equipment,
                digital mixing consoles, speakers, subwoofers, amplifiers, and
                microphones for purchase—plus reliable sound and event
                production equipment hire.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 w-full lg:w-auto flex-shrink-0">
            <button
              onClick={() => handleNavClick("products")}
              className="px-5 py-3 bg-[#168BFF] text-white font-extrabold text-xs uppercase tracking-wider rounded text-center hover:bg-[#39A1FF] transition-colors cursor-pointer"
            >
              EQUIPMENT HIRE
            </button>
            <button
              onClick={() => handleNavClick("portfolio")}
              className="px-5 py-3 bg-white/5 border border-white/25 text-white font-bold text-xs uppercase tracking-wider rounded text-center hover:border-[#39A1FF] hover:text-[#39A1FF] transition-colors cursor-pointer"
            >
              OUR PORTFOLIO
            </button>
            <button
              onClick={() => handleNavClick("contact")}
              className="px-5 py-3 bg-transparent border border-[#39A1FF] text-[#39A1FF] font-bold text-xs uppercase tracking-wider rounded text-center hover:bg-[#168BFF] hover:text-white hover:border-[#168BFF] transition-colors cursor-pointer"
            >
              CONTACT US
            </button>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS SECTION - Light Grey Contrast */}
      <section
        aria-labelledby="testimonials-heading"
        className="bg-[#E8EDF4] py-20 px-6 md:px-12 text-center"
      >
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-3 mb-16">
          <span className="text-[#168BFF] font-bold uppercase tracking-widest text-xs">
            Client Feedback
          </span>
          <h2
            id="testimonials-heading"
            className="font-sans font-extrabold text-3xl sm:text-4xl text-[#080B10] tracking-tight leading-none uppercase"
          >
            Trusted Across Music, IT & Live Events
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#7A1C2E] via-[#168BFF] to-[#39A1FF] rounded mt-2" />
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((t) => (
            <div
              key={t.id}
              className="bg-white border border-[#111722]/10 p-8 shadow-sm text-left flex flex-col justify-between hover:border-[#168BFF] transition-colors duration-300 rounded"
            >
              <p className="text-xs text-[#111722]/85 italic leading-relaxed font-medium mb-8">
                "{t.comment}"
              </p>
              <div className="flex items-center gap-4 border-t border-[#E8EDF4] pt-6">
                <div className="w-12 h-12 rounded-full border-2 border-[#168BFF] bg-[#111722] text-[#39A1FF] flex items-center justify-center flex-shrink-0 font-extrabold text-xs tracking-wider">
                  {t.initials}
                </div>
                <div>
                  <h3 className="font-bold text-xs text-[#080B10] uppercase tracking-wide">
                    {t.name}
                  </h3>
                  <span className="text-[10px] font-bold text-[#168BFF] uppercase tracking-widest block mt-1">
                    {t.division}
                  </span>
                  <span className="text-[9px] text-[#111722]/60 block mt-0.5 font-mono uppercase">
                    {t.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EMBEDDED FAQ ACCORDION */}
      <FAQSection
        title="Frequently Asked Questions About SPLINT MEDIA"
        subtitle="Quick answers covering studio recording, computer & IT solutions, pro audio equipment sales, sound system hire, and event production."
        faqs={HOME_FAQS}
        idPrefix="home-faq"
      />

      {/* 6. LATEST UPDATES & PRODUCTION SHOWCASE */}
      <section
        aria-labelledby="latest-news-heading"
        className="bg-[#111722] py-20 px-6 md:px-12"
      >
        <div className="max-w-7xl mx-auto flex flex-col gap-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div className="flex flex-col items-start gap-3 text-left">
              <span className="text-[#39A1FF] font-bold uppercase tracking-widest text-xs">
                Studio, Tech & Event Highlights
              </span>
              <h2
                id="latest-news-heading"
                className="font-sans font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-none uppercase"
              >
                Latest News & Updates
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-[#9E2A3B] via-[#168BFF] to-[#39A1FF] rounded" />
            </div>
            <button
              onClick={() => handleNavClick("news")}
              className="bg-transparent hover:bg-[#168BFF]/15 text-[#39A1FF] font-bold uppercase text-xs tracking-widest px-8 py-3.5 border border-[#168BFF] transition-all cursor-pointer rounded"
            >
              View All Updates
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {newsPosts.slice(0, 3).map((post) => (
              <article
                key={post.id}
                className="bg-[#080B10]/70 border border-white/10 hover:border-[#168BFF] overflow-hidden flex flex-col group transition-all duration-300 rounded"
              >
                <div className="h-48 w-full relative overflow-hidden bg-black/20">
                  <OptimizedImage
                    src={post.imageUrl}
                    alt={`${post.title} - SPLINT MEDIA`}
                    category="general"
                    className="group-hover:scale-105 transition-transform duration-300 filter brightness-90"
                  />
                  <div className="absolute top-3 left-3 bg-[#7A1C2E]/90 border border-white/15 text-white font-bold text-[9px] uppercase tracking-wider px-2.5 py-1">
                    {post.category}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col text-left items-start">
                  <time className="text-[10px] text-white/60 mb-2 font-mono">
                    {post.date.toUpperCase()}
                  </time>
                  <h3 className="font-extrabold text-base text-white line-clamp-2 leading-snug group-hover:text-[#39A1FF] transition-colors mb-3 uppercase tracking-wide">
                    {post.title}
                  </h3>
                  <p className="text-xs text-[#E8EDF4]/70 line-clamp-3 leading-relaxed mb-6 font-light">
                    {post.summary}
                  </p>
                  <button
                    onClick={() => handleNavClick("news")}
                    className="mt-auto text-xs font-bold text-[#39A1FF] hover:underline cursor-pointer tracking-wider uppercase"
                  >
                    Read Full Article →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
