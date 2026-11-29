import { HelpCircle, Headphones, Speaker, Cpu, Layers } from "lucide-react";
import SEOHead from "./SEOHead";
import Breadcrumbs, { generateBreadcrumbSchema } from "./Breadcrumbs";
import FAQSection, { generateFAQSchema, FAQItem } from "./FAQSection";
import { Page } from "../types";

interface FAQViewProps {
  setCurrentPage: (page: Page) => void;
}

const ALL_FAQS: FAQItem[] = [
  {
    category: "Core Divisions",
    question: "What services does SPLINT MEDIA provide?",
    answer: "SPLINT MEDIA provides integrated Media, IT & Entertainment Solutions across five core divisions: (1) Music Recording & Production, (2) Computer Solutions & IT, (3) Sound Systems & Professional Audio, (4) Live Recording & Media Production, and (5) Event Management & Production."
  },
  {
    category: "Equipment Sales & Hire",
    question: "Does SPLINT MEDIA offer both equipment sales and equipment hire?",
    answer: "Yes. SPLINT MEDIA provides both Equipment Sales and Equipment Hire. Whether you are purchasing computers, studio monitors, audio interfaces, digital consoles, microphones, and PA speakers, or hiring sound systems and technical production gear for an event, we supply and support both needs."
  },
  {
    category: "Music Recording & Production",
    question: "What music and studio production services are available?",
    answer: "Our studio division covers professional music recording, vocal recording, music arrangement and composition, full music production, mixing and mastering, audio editing and sound design, as well as jingles and commercial audio production."
  },
  {
    category: "Computer Solutions & IT",
    question: "What computer repair, upgrade, and IT services do you handle?",
    answer: "We handle desktop and laptop repairs, computer servicing and maintenance, hardware upgrades, software and operating system installation, troubleshooting, networking solutions, computer sales, computer accessories and peripherals, and ongoing IT consultancy and support."
  },
  {
    category: "Sound Systems & Pro Audio",
    question: "Can SPLINT MEDIA supply and install PA and sound systems?",
    answer: "Yes. We provide professional sound system hire, sound equipment sales, permanent PA system installation, digital mixing consoles, speakers and subwoofers, amplifiers, microphones and wireless systems, audio cables and accessories, plus full configuration and technical support."
  },
  {
    category: "Live Recording & Media",
    question: "What does your Live Recording & Media Production division cover?",
    answer: "We deliver live multitrack audio recording, concert and church service recording, conference recording, video production, event photography, livestreaming, multi-camera video switching, and audio post-production and media coverage."
  },
  {
    category: "Event Management & Production",
    question: "What types of events does SPLINT MEDIA produce and manage?",
    answer: "Our Event Management & Production team handles corporate events, concerts and musical events, church events, conferences, and product launches — including stage management, sound and lighting coordination, technical event production, and end-to-end event planning."
  },
  {
    category: "Quotes & Enquiries",
    question: "How do I request a custom quote, check availability, or make a WhatsApp enquiry?",
    answer: "Use the Quote & Hire Request form on our Products & Hire page or select a service category on the Contact page to send us your project brief or gear list. You can also launch a direct WhatsApp enquiry for fast response on availability and custom pricing."
  }
];

export default function FAQView({ setCurrentPage }: FAQViewProps) {
  const faqSchema = generateFAQSchema(ALL_FAQS);
  const breadcrumbSchema = generateBreadcrumbSchema([{ label: "FAQ", page: "faq" }]);

  const combinedSchema = {
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbSchema,
      faqSchema
    ]
  };

  return (
    <div className="w-full bg-[#111722] min-h-screen text-white">
      <SEOHead
        title="Frequently Asked Questions (FAQ) • SPLINT MEDIA"
        description="Answers to common questions about SPLINT MEDIA music recording, computer and IT solutions, pro audio sales, sound system hire, live recording, and event production."
        canonicalPath="/faq"
        keywords="SPLINT MEDIA FAQ, Sound System Hire FAQ, Music Studio Production, Computer Repairs and Sales, Live Multitrack Recording, Event Production"
        schema={combinedSchema}
      />

      <Breadcrumbs items={[{ label: "FAQ", page: "faq" }]} setCurrentPage={setCurrentPage} />

      {/* Hero Header */}
      <section aria-labelledby="faq-page-heading" className="py-12 md:py-16 px-4 md:px-12 bg-gradient-to-b from-[#080B10] to-[#111722] border-b border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#168BFF]/15 border border-[#168BFF]/40 text-[#39A1FF] text-xs font-bold uppercase tracking-wider mb-4">
            <HelpCircle size={14} />
            <span>SPLINT MEDIA Support Portal</span>
          </div>
          <h1 id="faq-page-heading" className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase">
            Frequently Asked Questions
          </h1>
          <div className="w-24 h-1 bg-[#168BFF] rounded mx-auto mt-3" />
          <p className="text-sm md:text-base text-[#E8EDF4]/80 max-w-2xl mx-auto mt-4 font-light leading-relaxed">
            Everything you need to know about partnering with SPLINT MEDIA for studio recording, IT solutions, equipment sales, sound system hire, live media capture, and event production.
          </p>
        </div>
      </section>

      {/* Highlights Grid */}
      <section aria-label="Key Service Capabilities" className="py-10 px-4 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-[#080B10] border border-white/10 rounded-xl flex items-start gap-4">
            <div className="p-3 bg-[#168BFF]/15 border border-[#168BFF]/30 rounded-lg text-[#39A1FF] flex-shrink-0">
              <Headphones size={24} />
            </div>
            <div>
              <h2 className="text-base font-bold text-white mb-1">Studio & Live Audio</h2>
              <p className="text-xs text-[#E8EDF4]/75 leading-relaxed">
                Music recording, vocal production, mixing, mastering, and live multitrack concert & church service recording.
              </p>
            </div>
          </div>

          <div className="p-6 bg-[#080B10] border border-white/10 rounded-xl flex items-start gap-4">
            <div className="p-3 bg-[#168BFF]/15 border border-[#168BFF]/30 rounded-lg text-[#39A1FF] flex-shrink-0">
              <Speaker size={24} />
            </div>
            <div>
              <h2 className="text-base font-bold text-white mb-1">Equipment Sales & Hire</h2>
              <p className="text-xs text-[#E8EDF4]/75 leading-relaxed">
                Both equipment sales and flexible sound system hire with configured consoles, PA speakers, amps, and wireless mics.
              </p>
            </div>
          </div>

          <div className="p-6 bg-[#080B10] border border-white/10 rounded-xl flex items-start gap-4">
            <div className="p-3 bg-[#168BFF]/15 border border-[#168BFF]/30 rounded-lg text-[#39A1FF] flex-shrink-0">
              <Cpu size={24} />
            </div>
            <div>
              <h2 className="text-base font-bold text-white mb-1">IT & Event Production</h2>
              <p className="text-xs text-[#E8EDF4]/75 leading-relaxed">
                Computer repairs, upgrades, networking, plus full corporate, church, concert, and conference event management.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main FAQ Accordion Component */}
      <FAQSection
        title="Services, Equipment & Booking FAQ"
        subtitle="Select any question below to explore how our five business divisions and equipment services work."
        faqs={ALL_FAQS}
        idPrefix="faq-page"
      />

      {/* CTA Box */}
      <section aria-label="Quote Call to Action" className="py-12 px-4 md:px-12 max-w-4xl mx-auto text-center">
        <div className="p-8 bg-gradient-to-br from-[#080B10] to-[#111722] border-2 border-[#168BFF]/50 rounded-2xl shadow-xl">
          <Layers size={40} className="text-[#39A1FF] mx-auto mb-3" />
          <h2 className="text-2xl font-black text-white uppercase tracking-wider mb-2">
            Ready to Plan Your Production or Equipment Order?
          </h2>
          <p className="text-xs md:text-sm text-[#E8EDF4]/80 max-w-xl mx-auto mb-6 leading-relaxed">
            Request a tailored quote for studio production, IT support, pro audio equipment purchases, sound system hire, or technical event management.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => {
                setCurrentPage("products");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="px-6 py-3 bg-[#168BFF] text-white font-extrabold text-xs uppercase tracking-wider rounded-lg hover:bg-[#39A1FF] transition-all focus:outline-none focus:ring-2 focus:ring-white cursor-pointer"
            >
              Get a Quote / Equipment Hire
            </button>
            <button
              onClick={() => {
                setCurrentPage("contact");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="px-6 py-3 bg-transparent border border-white/30 text-white font-bold text-xs uppercase tracking-wider rounded-lg hover:bg-white/10 transition-all focus:outline-none focus:ring-2 focus:ring-[#39A1FF] cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
