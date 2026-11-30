import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  MessageSquare,
  Clock,
  Globe,
  ThumbsUp,
  Layers,
} from "lucide-react";
import { Page, HeaderConfig } from "../types";
import SEOHead from "./SEOHead";
import Breadcrumbs, { generateBreadcrumbSchema } from "./Breadcrumbs";

interface ContactViewProps {
  setCurrentPage?: (page: Page) => void;
  headerConfig?: HeaderConfig;
}

const ENQUIRY_CATEGORIES = [
  "Music, live recording & media",
  "Computer repairs and sales",
  "Sound equipment sales",
  "Sound system hire",
  "Event management",
  "Graphic & web design, printing & publishing",
  "General enquiry",
];

export default function ContactView({
  setCurrentPage,
  headerConfig,
}: ContactViewProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Music, live recording & media",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationError, setValidationError] = useState("");
  const [success, setSuccess] = useState(false);

  const breadcrumbSchema = generateBreadcrumbSchema([
    { label: "Contact Us", page: "contact" },
  ]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setValidationError("Please fill out your name, email address, and enquiry message.");
      return;
    }
    setValidationError("");
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccess(true);
    }, 900);
  };

  const whatsappBase = headerConfig?.whatsapp || "https://wa.me/254733331346";
  const whatsappMessage = encodeURIComponent(
    `Hello SPLINT MEDIA,\n\nEnquiry Category: ${formData.subject}\nName: ${formData.name || "Visitor"}\nEmail: ${formData.email || "Not provided"}\nPhone: ${formData.phone || "Not provided"}\n\nDetails:\n${formData.message || "I would like more information and a quote."}`
  );
  const whatsappUrl = `${whatsappBase}${whatsappBase.includes("?") ? "&" : "?"}text=${whatsappMessage}`;

  return (
    <div className="w-full page-enter bg-[#111722]">
      <SEOHead
        title="Contact & Customer Enquiries • SPLINT MEDIA"
        description="Contact SPLINT MEDIA for music and live media recording, computer repairs and sales, sound equipment sales and hire, event management, and graphic & web design, printing and publishing."
        canonicalPath="/contact"
        keywords="Contact SPLINT MEDIA, Music and Live Recording Enquiry, Sound System Hire Quote, Computer Repair Support, Event Management Quote, Graphic Design Printing Publishing"
        schema={breadcrumbSchema}
      />

      {setCurrentPage && (
        <Breadcrumbs
          items={[{ label: "Contact Us", page: "contact" }]}
          setCurrentPage={setCurrentPage}
        />
      )}

      {/* Page Header */}
      <section
        aria-labelledby="contact-page-heading"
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
            We Connect. We Create. We Deliver.
          </span>
          <h1
            id="contact-page-heading"
            className="font-sans font-bold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-none uppercase"
          >
            Contact SPLINT MEDIA
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-[#7A1C2E] via-[#168BFF] to-[#39A1FF] rounded mt-1" />
          <p className="text-sm md:text-base text-[#E8EDF4]/80 max-w-2xl mt-2 font-light leading-relaxed">
            Reach out for studio and live recording, computer repairs and sales,
            pro audio quotes, sound system hire, turnkey event production, or
            graphic &amp; web design, printing and publishing.
          </p>
        </div>
      </section>

      {/* Main Grid: Info Left, Enquiry Form & WhatsApp Right */}
      <section
        aria-label="Contact Information and Customer Enquiry Form"
        className="max-w-7xl mx-auto px-4 md:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 text-left"
      >
        {/* Info Column (Left) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-3">
            <span className="text-[#39A1FF] font-bold uppercase tracking-widest text-[10px]">
              Client & Production Desk
            </span>
            <h2 className="font-sans font-bold text-2xl text-white tracking-tight uppercase leading-none">
              Get In Touch With Our Team
            </h2>
            <div className="w-12 h-1 bg-[#168BFF] rounded mt-1" />
            <p className="text-xs text-[#E8EDF4]/80 leading-relaxed font-light mt-1.5">
              Select an enquiry category on the form or start a direct WhatsApp
              conversation for fast project scoping and equipment quotations.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            {/* Business Identity */}
            <div className="bg-[#080B10]/80 border border-white/10 p-4 rounded-xl flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#168BFF]/15 text-[#39A1FF] flex items-center justify-center flex-shrink-0">
                <Globe size={18} />
              </div>
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-[#39A1FF]">
                  Company Name
                </h4>
                <p className="text-sm text-white font-semibold mt-1">
                  SPLINT MEDIA
                </p>
                <p className="text-xs text-white/60 mt-0.5">
                  Media, IT & Entertainment Solutions
                </p>
              </div>
            </div>

            {/* Physical Location Placeholder */}
            <div className="bg-[#080B10]/80 border border-white/10 p-4 rounded-xl flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#168BFF]/15 text-[#39A1FF] flex items-center justify-center flex-shrink-0">
                <MapPin size={18} />
              </div>
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-[#39A1FF]">
                  Studio & Office Address
                </h4>
                <p className="text-sm text-white font-semibold mt-1">
                  {headerConfig?.address ||
                    "Studio & Office Location (Update in Admin CMS)"}
                </p>
                <p className="text-[10px] text-white/50 mt-0.5">
                  Editable placeholder — update via CMS Portal
                </p>
              </div>
            </div>

            {/* Official Email Placeholder */}
            <div className="bg-[#080B10]/80 border border-white/10 p-4 rounded-xl flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#168BFF]/15 text-[#39A1FF] flex items-center justify-center flex-shrink-0">
                <Mail size={18} />
              </div>
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-[#39A1FF]">
                  Email Enquiries
                </h4>
                <a
                  href={`mailto:${headerConfig?.email || "info@splintmedia.example"}`}
                  className="text-sm text-white font-bold mt-1 block hover:text-[#39A1FF] hover:underline transition-colors"
                >
                  {headerConfig?.email || "info@splintmedia.example"}
                </a>
                <p className="text-[10px] text-white/50 mt-0.5">
                  Editable placeholder — update via CMS Portal
                </p>
              </div>
            </div>

            {/* Telephone Placeholder */}
            <div className="bg-[#080B10]/80 border border-white/10 p-4 rounded-xl flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#168BFF]/15 text-[#39A1FF] flex items-center justify-center flex-shrink-0">
                <Phone size={18} />
              </div>
              <div>
                <h4 className="font-bold text-xs uppercase tracking-wider text-[#39A1FF]">
                  Telephone Line
                </h4>
                <a
                  href={`tel:${headerConfig?.tel || "+254 000 000 000"}`}
                  className="text-sm text-white font-bold mt-1 block hover:text-[#39A1FF] hover:underline transition-colors"
                >
                  {headerConfig?.tel || "+254 000 000 000"}
                </a>
                <p className="text-[10px] text-white/50 mt-0.5">
                  Editable placeholder — update via CMS Portal
                </p>
              </div>
            </div>

            {/* Instant WhatsApp Enquiry Card */}
            <div className="bg-[#080B10]/80 border border-emerald-500/30 p-4 rounded-xl flex items-start gap-4">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/15 text-emerald-400 flex items-center justify-center flex-shrink-0">
                <MessageSquare size={18} />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-xs uppercase tracking-wider text-emerald-400">
                  WhatsApp Direct Enquiry
                </h4>
                <p className="text-xs text-white/75 mt-1 leading-relaxed">
                  Send your selected service category and project details directly via WhatsApp.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-2.5 px-4 py-2 bg-emerald-600/25 hover:bg-emerald-600/40 border border-emerald-500/40 text-emerald-300 font-bold text-[10px] uppercase tracking-wider rounded transition-colors"
                >
                  <MessageSquare size={12} />
                  <span>Open WhatsApp Enquiry</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form & Division Quick-Routing (Right) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="bg-[#080B10]/80 border border-white/15 rounded-xl p-6 shadow-xl">
            {!success ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="border-b border-white/10 pb-3">
                  <h3 className="text-[#39A1FF] font-bold text-sm uppercase tracking-wider">
                    Send An Enquiry / Get A Quote
                  </h3>
                  <p className="text-[11px] text-white/60 font-light mt-0.5">
                    Choose your enquiry category below or dispatch directly to WhatsApp.
                  </p>
                </div>

                {validationError && (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-xs p-3 rounded font-semibold">
                    {validationError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-white/80">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Enter your name"
                      className="bg-[#111722] border border-white/15 focus:border-[#168BFF] text-white text-xs px-3 py-2.5 rounded-md focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-white/80">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="name@example.com"
                      className="bg-[#111722] border border-white/15 focus:border-[#168BFF] text-white text-xs px-3 py-2.5 rounded-md focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-white/80">
                      Phone / WhatsApp (Optional)
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="Your contact number"
                      className="bg-[#111722] border border-white/15 focus:border-[#168BFF] text-white text-xs px-3 py-2.5 rounded-md focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-white/80">
                      Enquiry Category *
                    </label>
                    <select
                      value={formData.subject}
                      onChange={(e) =>
                        setFormData({ ...formData, subject: e.target.value })
                      }
                      className="bg-[#111722] border border-white/15 focus:border-[#168BFF] text-white text-xs px-3 py-2.5 rounded-md focus:outline-none cursor-pointer"
                    >
                      {ENQUIRY_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-white/80">
                    Project / Equipment / Support Details *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Tell us about your recording or livestream project, computer repair, sound system hire, event requirements, or graphic, web & print publishing brief..."
                    className="bg-[#111722] border border-white/15 focus:border-[#168BFF] text-white text-xs px-3 py-2.5 rounded-md focus:outline-none resize-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#168BFF] hover:bg-[#39A1FF] text-white font-bold uppercase text-xs tracking-widest py-3 rounded shadow transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <Send size={14} />
                    <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
                  </button>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600/20 hover:bg-emerald-600/35 border border-emerald-500/40 text-emerald-300 font-bold uppercase text-xs tracking-widest py-3 rounded shadow transition-all flex items-center justify-center gap-1.5"
                  >
                    <MessageSquare size={14} />
                    <span>Send via WhatsApp</span>
                  </a>
                </div>
              </form>
            ) : (
              <div className="flex flex-col items-center py-8 text-center gap-4">
                <div className="w-14 h-14 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center">
                  <ThumbsUp size={24} />
                </div>
                <div>
                  <h3 className="font-sans font-bold text-lg text-white uppercase">
                    Enquiry Received!
                  </h3>
                  <p className="text-xs text-white/75 max-w-sm leading-relaxed mt-1 font-light">
                    Thank you,{" "}
                    <span className="font-semibold text-white">
                      {formData.name}
                    </span>
                    . Your enquiry regarding{" "}
                    <span className="text-[#39A1FF] font-semibold">
                      "{formData.subject}"
                    </span>{" "}
                    has been submitted.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 justify-center mt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600/20 hover:bg-emerald-600/35 border border-emerald-500/40 text-emerald-300 font-bold uppercase text-[10px] tracking-widest px-5 py-2.5 rounded flex items-center gap-1.5"
                  >
                    <MessageSquare size={12} />
                    <span>Continue on WhatsApp</span>
                  </a>
                  <button
                    onClick={() => {
                      setSuccess(false);
                      setFormData({
                        name: "",
                        email: "",
                        phone: "",
                        subject: "Music, live recording & media",
                        message: "",
                      });
                    }}
                    className="bg-transparent hover:bg-white/5 text-[#39A1FF] font-bold uppercase text-[10px] tracking-widest px-5 py-2.5 rounded border border-[#168BFF]/40 hover:border-[#39A1FF] transition-all cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Studio & Service Coverage Overview Card */}
          <div className="bg-[#080B10]/80 border border-white/15 rounded-xl overflow-hidden shadow-xl p-5 flex flex-col gap-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <span className="text-[10px] text-[#39A1FF] tracking-widest font-bold uppercase flex items-center gap-1.5">
                <Layers size={12} />
                <span>Quick Division Enquiry Coverage</span>
              </span>
              <span className="text-[10px] text-white/50 flex items-center gap-1">
                <Clock size={11} />
                <span>Studio & Field Dispatch</span>
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
              {ENQUIRY_CATEGORIES.slice(0, 6).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFormData((prev) => ({ ...prev, subject: cat }))}
                  className={`p-3 border text-left transition-colors cursor-pointer rounded-lg ${
                    formData.subject === cat
                      ? "bg-[#168BFF]/15 border-[#168BFF] text-white"
                      : "bg-[#111722] border-white/10 text-white/75 hover:border-[#39A1FF]/50"
                  }`}
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider block">
                    {cat}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
