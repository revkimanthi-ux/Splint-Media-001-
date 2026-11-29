import { Page } from "../types";
import {
  Sparkles,
  Award,
  ShieldCheck,
  Lightbulb,
  CheckCircle2,
  HeartHandshake,
  Cpu,
  Speaker,
  Video,
  Music,
} from "lucide-react";
import { OptimizedImage } from "./OptimizedImage";
import SEOHead from "./SEOHead";
import Breadcrumbs, { generateBreadcrumbSchema } from "./Breadcrumbs";

interface AboutViewProps {
  setCurrentPage: (page: Page) => void;
}

export default function AboutView({ setCurrentPage }: AboutViewProps) {
  const breadcrumbSchema = generateBreadcrumbSchema([
    { label: "About Us", page: "about" },
  ]);

  const coreValues = [
    {
      title: "Excellence",
      desc: "We uphold exacting standards across studio engineering, IT diagnostics, sound system configuration, and live stage delivery.",
      icon: <Award size={20} className="text-[#39A1FF]" />,
    },
    {
      title: "Creativity",
      desc: "We bring imaginative musical arrangement, visual storytelling, and stage design together to elevate every project.",
      icon: <Sparkles size={20} className="text-[#39A1FF]" />,
    },
    {
      title: "Innovation",
      desc: "We embrace modern digital consoles, multitrack broadcast workflows, and next-generation computing tools.",
      icon: <Lightbulb size={20} className="text-[#39A1FF]" />,
    },
    {
      title: "Integrity",
      desc: "Transparent equipment recommendations, honest diagnostics, and dependable delivery on every commitment.",
      icon: <ShieldCheck size={20} className="text-[#39A1FF]" />,
    },
    {
      title: "Reliability",
      desc: "Tested systems, redundant live capture, and punctual technical support you can count on when the spotlight turns on.",
      icon: <CheckCircle2 size={20} className="text-[#39A1FF]" />,
    },
    {
      title: "Customer Satisfaction",
      desc: "Every session, hardware sale, hire deployment, and event is tailored around our clients' goals and experience.",
      icon: <HeartHandshake size={20} className="text-[#39A1FF]" />,
    },
  ];

  const capabilityTeams = [
    {
      name: "Music & Live Media",
      role: "Studio, Multitrack & Video",
      imageUrl: "/src/assets/images/splint_studio_console_1795982222700.jpg",
    },
    {
      name: "IT & Computing",
      role: "Repairs, Networking & Sales",
      imageUrl: "/src/assets/images/splint_it_workstation_1795982223206.jpg",
    },
    {
      name: "Pro Audio Systems",
      role: "Sound Hire & PA Installations",
      imageUrl: "/src/assets/images/splint_pro_audio_gear_1795982223983.jpg",
    },
    {
      name: "Event Production",
      role: "Stage & Technical Management",
      imageUrl: "/src/assets/images/splint_live_stage_1795982222716.jpg",
    },
    {
      name: "Design, Print & Web",
      role: "Branding, Web & Publishing",
      imageUrl: "/src/assets/images/splint_design_printing_1795987282930.jpg",
    },
  ];

  return (
    <div className="w-full page-enter bg-[#111722]">
      <SEOHead
        title="About SPLINT MEDIA • Media, IT & Entertainment Solutions"
        description="SPLINT MEDIA is a media, IT and entertainment solutions company bringing together creativity, technology and professional production services."
        canonicalPath="/about"
        keywords="About SPLINT MEDIA, Media IT Entertainment Solutions, Music Production Company, Sound System Hire, Computer Solutions"
        schema={breadcrumbSchema}
      />

      <Breadcrumbs
        items={[{ label: "About Us", page: "about" }]}
        setCurrentPage={setCurrentPage}
      />

      {/* Page Header */}
      <section
        aria-labelledby="about-hero-heading"
        className="bg-white border-b-4 border-[#168BFF] py-20 px-6 md:px-12 text-center relative overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-5"
          style={{
            backgroundImage: `url('./src/assets/images/splint_studio_console_1795982222700.jpg')`,
          }}
        />
        <div className="relative max-w-4xl mx-auto flex flex-col items-center gap-3 z-10">
          <span className="text-[#168BFF] font-bold uppercase tracking-[0.35em] text-xs">
            We Connect. We Create. We Deliver.
          </span>
          <h1
            id="about-hero-heading"
            className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#080B10] tracking-tight leading-none uppercase"
          >
            About SPLINT MEDIA
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-[#7A1C2E] via-[#168BFF] to-[#39A1FF] rounded mt-2" />
          <p className="text-xs md:text-sm text-[#111722]/80 max-w-2xl mt-4 font-medium leading-relaxed">
            SPLINT MEDIA is a media, IT and entertainment solutions company
            bringing together creativity, technology and professional production
            services.
          </p>
        </div>
      </section>

      {/* Mission, Vision & Core Values Section */}
      <section
        aria-labelledby="mission-vision-heading"
        className="w-full bg-[#E8EDF4] py-20 px-6 md:px-12 border-b border-black/5"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 flex flex-col items-center">
            <h2
              id="mission-vision-heading"
              className="font-sans font-extrabold text-3xl md:text-4xl text-[#080B10] tracking-tight uppercase"
            >
              Mission, Vision & Core Values
            </h2>
            <div className="w-16 h-1 bg-[#168BFF] rounded mt-3" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Mission & Vision */}
            <div className="lg:col-span-6 flex flex-col gap-12 text-left">
              {/* Mission */}
              <div className="flex flex-col gap-4">
                <h3 className="font-sans font-extrabold text-2xl text-[#080B10] tracking-tight uppercase">
                  Our Mission
                </h3>
                <p className="text-[#080B10] italic text-base sm:text-lg font-bold leading-relaxed border-l-4 border-[#168BFF] pl-4">
                  Our mission is to deliver reliable, innovative and
                  professional media, technology and entertainment solutions
                  that empower individuals, businesses and organisations.
                </p>
                <p className="text-xs sm:text-sm text-[#111722]/80 leading-relaxed font-medium">
                  Whether producing a flagship musical release, stabilizing
                  mission-critical IT workstations, or engineering sound and
                  visuals for thousands of live attendees, we focus on reliable
                  execution.
                </p>
              </div>

              {/* Vision */}
              <div className="flex flex-col gap-4">
                <h3 className="font-sans font-extrabold text-2xl text-[#080B10] tracking-tight uppercase">
                  Our Vision
                </h3>
                <p className="text-[#080B10] italic text-base sm:text-lg font-bold leading-relaxed border-l-4 border-[#7A1C2E] pl-4">
                  Our vision is to become a trusted provider of integrated
                  media, IT and entertainment solutions, recognised for
                  creativity, technical excellence and exceptional service.
                </p>
                <p className="text-xs sm:text-sm text-[#111722]/80 leading-relaxed font-medium">
                  Our core values are excellence, creativity, innovation,
                  integrity, reliability and customer satisfaction.
                </p>
              </div>
            </div>

            {/* Right Column: 6 Core Values Cards */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {coreValues.map((val, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-black/10 rounded-none p-5 shadow-sm flex gap-4 items-start hover:border-[#168BFF] transition-colors duration-300"
                >
                  <div className="w-10 h-10 bg-[#111722] flex items-center justify-center flex-shrink-0">
                    {val.icon}
                  </div>
                  <div className="flex flex-col gap-1 text-left">
                    <h4 className="font-sans font-extrabold text-xs text-[#080B10] uppercase tracking-wider">
                      {val.title}
                    </h4>
                    <p className="text-[11px] text-[#111722]/75 leading-relaxed font-medium">
                      {val.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Brand Story / Integrated Approach - Clean white section */}
      <section className="w-full bg-white border-y border-[#E8EDF4] py-24 px-6 md:px-12 text-left">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Text Left */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="text-[#168BFF] font-bold uppercase tracking-widest text-xs">
              Who We Are
            </span>
            <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-[#080B10] tracking-tight uppercase">
              TECHNOLOGY MEETS CREATIVITY.
            </h2>
            <div className="w-16 h-1 bg-[#168BFF] rounded" />

            <p className="text-xs sm:text-sm text-[#111722]/80 leading-relaxed font-medium">
              SPLINT MEDIA was built on a clear observation: modern creative
              production and dependable information technology belong together.
              Recording studios rely on tuned workstations and digital networks;
              live concerts and corporate conferences depend on synchronized
              sound, video switching, and technical event management.
            </p>

            <p className="text-xs sm:text-sm text-[#111722]/80 leading-relaxed font-medium">
              By uniting music, live recording and media production, computer
              solutions and IT services, professional audio sales and sound
              system hire, event production, and graphic &amp; web design,
              printing and publishing under one multidisciplinary team, SPLINT
              MEDIA delivers seamless results from concept to stage and print.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                onClick={() => {
                  setCurrentPage("services");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="bg-[#168BFF] hover:bg-[#080B10] text-white font-bold uppercase text-xs tracking-widest px-6 py-3 transition-colors cursor-pointer"
              >
                EXPLORE OUR SERVICES
              </button>
              <button
                onClick={() => {
                  setCurrentPage("contact");
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="bg-transparent border border-[#080B10]/25 hover:border-[#168BFF] text-[#080B10] hover:text-[#168BFF] font-bold uppercase text-xs tracking-widest px-6 py-3 transition-colors cursor-pointer"
              >
                CONTACT US
              </button>
            </div>
          </div>

          {/* Graphic Right */}
          <div className="lg:col-span-5 relative">
            <div className="relative p-2 bg-[#111722] border border-[#E8EDF4]">
              <div className="w-full aspect-[4/3]">
                <OptimizedImage
                  src="/src/assets/images/splint_pro_audio_gear_1795982223983.jpg"
                  alt="SPLINT MEDIA professional audio consoles, speakers and amplifiers"
                  category="audio"
                />
              </div>
              <div className="absolute bottom-5 left-5 right-5 bg-[#080B10]/95 border border-[#168BFF]/50 p-4 text-center shadow-lg">
                <span className="font-sans font-extrabold text-base text-[#39A1FF] block uppercase tracking-wide">
                  We Connect. We Create. We Deliver.
                </span>
                <span className="text-[9px] text-white/60 uppercase tracking-widest block mt-1">
                  Integrated Media, IT & Entertainment Solutions
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Philosophy & 5 Divisions Overview (Dark Charcoal Section) */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-24 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Photo Card */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="bg-white/5 border border-white/10 p-4 w-full shadow-xl text-center flex flex-col items-center">
              <div className="aspect-[4/3] w-full overflow-hidden border border-[#168BFF] bg-[#080B10] mb-4">
                <OptimizedImage
                  src="/src/assets/images/splint_live_stage_1795982222716.jpg"
                  alt="SPLINT MEDIA front of house live event sound and lighting production"
                  category="video"
                />
              </div>
              <h4 className="font-sans font-bold text-sm text-white uppercase tracking-wider leading-tight">
                Studio to Live Stage Engineering
              </h4>
              <span className="text-[10px] text-[#39A1FF] block mt-1">
                Audio Engineers • IT Specialists • Event Producers
              </span>
            </div>
          </div>

          {/* Philosophy Text */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <span className="text-[#39A1FF] font-bold uppercase tracking-widest text-xs">
              Our Commitment
            </span>
            <h3 className="font-sans font-extrabold text-xl sm:text-2xl text-white tracking-tight uppercase">
              "Precision Engineering Paired With Creative Vision"
            </h3>
            <div className="w-16 h-1 bg-[#168BFF] rounded" />

            <div className="text-xs text-[#E8EDF4]/80 leading-relaxed font-light space-y-4">
              <p>
                Every project at SPLINT MEDIA receives dedicated technical
                oversight. Whether we are tracking vocals in our acoustic room,
                upgrading enterprise laptops, installing a permanent PA system,
                or coordinating stage lighting for a concert, we verify every
                signal path and backup system before going live.
              </p>
              <p>
                Clients partner with us because we supply both the expertise and
                the hardware—offering transparent equipment sales alongside
                flexible equipment hire packages supported by trained engineers.
              </p>
            </div>
          </div>
        </div>

        {/* 5 Divisions Visual Strip */}
        <div className="mt-20 border-t border-white/10 pt-16">
          <div className="flex flex-col items-center lg:items-start gap-2 mb-10 text-center lg:text-left">
            <span className="text-[#39A1FF] font-bold uppercase tracking-widest text-[10px]">
              Integrated Capabilities
            </span>
            <h3 className="font-sans font-extrabold text-xl text-white uppercase tracking-tight">
              Our Five Specialist Divisions
            </h3>
            <div className="w-12 h-1 bg-[#168BFF] rounded mt-1" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {capabilityTeams.map((team, idx) => (
              <div
                key={idx}
                className="bg-[#080B10]/70 border border-white/10 p-4 flex flex-col items-center text-center hover:border-[#168BFF] transition-colors duration-300 group"
              >
                <div className="w-full aspect-[4/3] overflow-hidden border border-[#168BFF]/30 bg-[#111722] mb-4">
                  <OptimizedImage
                    src={team.imageUrl}
                    alt={team.name}
                    category="general"
                    className="group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <span className="text-white font-bold text-xs uppercase tracking-wide leading-tight group-hover:text-[#39A1FF] transition-colors">
                  {team.name}
                </span>
                <span className="text-[10px] text-white/55 font-semibold uppercase tracking-wider mt-1 block">
                  {team.role}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Us Different Section (Light Grey) */}
      <section className="w-full bg-[#E8EDF4] border-t border-black/5 py-24 px-6 md:px-12 text-center">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-12">
          <div className="flex flex-col items-center gap-2">
            <span className="text-[#168BFF] font-bold uppercase tracking-widest text-xs">
              Why SPLINT MEDIA
            </span>
            <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-[#080B10] uppercase tracking-tight">
              What Sets Us Apart
            </h2>
            <div className="w-12 h-1 bg-[#168BFF] rounded mt-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full mt-2">
            {[
              {
                title: "All-In-One Media & IT House",
                desc: "Music production, computer repairs, networking, pro audio, live video, and event production seamlessly coordinated by one partner.",
                icon: <Cpu size={18} className="text-[#39A1FF]" />,
              },
              {
                title: "Both Equipment Sales & Hire",
                desc: "Buy trusted computers and pro audio hardware for your venue, or hire turnkey sound and stage rigs for one-off or recurring events.",
                icon: <Speaker size={18} className="text-[#39A1FF]" />,
              },
              {
                title: "Music, Live Audio & Video Studio",
                desc: "Studio vocal recording, mixing, mastering, and jingles paired with live multitrack capture, multi-camera video switching, and livestreaming.",
                icon: <Music size={18} className="text-[#39A1FF]" />,
              },
              {
                title: "Graphic, Web, Print & Publishing",
                desc: "Cohesive brand identity, custom websites, commercial printing, banners, brochures, magazines, and full-service publishing.",
                icon: <Video size={18} className="text-[#39A1FF]" />,
              },
            ].map((v, idx) => (
              <div
                key={idx}
                className="bg-white border border-black/10 p-8 flex flex-col items-start gap-4 text-left shadow-sm hover:border-[#168BFF] transition-colors duration-300"
              >
                <div className="w-10 h-10 bg-[#111722] flex items-center justify-center flex-shrink-0">
                  {v.icon}
                </div>
                <h4 className="font-sans font-extrabold text-sm text-[#080B10] uppercase tracking-wider leading-snug">
                  {v.title}
                </h4>
                <p className="text-xs text-[#111722]/75 leading-relaxed font-medium">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
