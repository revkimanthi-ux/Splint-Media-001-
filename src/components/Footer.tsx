import React from "react";
import { Page, HeaderConfig } from "../types";
import { SplintMediaLogo } from "./Navigation";
import {
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  MessageSquare,
} from "lucide-react";

interface FooterProps {
  setCurrentPage: (page: Page) => void;
  setSelectedCourseId: (id: string) => void;
  headerConfig: HeaderConfig;
}

export default function Footer({
  setCurrentPage,
  setSelectedCourseId,
  headerConfig,
}: FooterProps) {
  const handleNavClick = (page: Page, _path: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDivisionClick = (
    divisionId: string,
    _path: string,
    e?: React.MouseEvent
  ) => {
    if (e) e.preventDefault();
    setSelectedCourseId(divisionId);
    setCurrentPage("services");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#080B10] text-white pt-16 md:pt-20 relative">
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#7A1C2E] via-[#168BFF] to-[#39A1FF]" />
      {/* Upper Grid Layout */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">
        {/* Brand Lockup Column */}
        <div className="flex flex-col gap-5">
          <div>
            <SplintMediaLogo
              light={true}
              logoText={headerConfig.logoText}
              logoSubtitle={headerConfig.logoSubtitle}
            />
          </div>
          <p className="text-xs text-[#E8EDF4]/75 leading-relaxed font-light mt-1">
            SPLINT MEDIA is a professional company providing integrated media
            production, music recording, computer and IT solutions, professional
            audio equipment sales and sound system hire, live recording, and
            event management services.
          </p>
          <p className="text-[10px] font-extrabold tracking-[0.25em] text-[#39A1FF] uppercase">
            WE CREATE. WE CONNECT. WE DELIVER.
          </p>
          <div className="flex items-center gap-3 mt-1">
            <a
              href={headerConfig.facebook}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded border border-white/20 hover:border-[#168BFF] text-white hover:text-[#39A1FF] flex items-center justify-center transition-all duration-300 bg-white/5"
              aria-label="SPLINT MEDIA Facebook"
            >
              <Facebook size={14} />
            </a>
            <a
              href={headerConfig.instagram}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded border border-white/20 hover:border-[#168BFF] text-white hover:text-[#39A1FF] flex items-center justify-center transition-all duration-300 bg-white/5"
              aria-label="SPLINT MEDIA Instagram"
            >
              <Instagram size={14} />
            </a>
            <a
              href={headerConfig.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 rounded border border-white/20 hover:border-[#168BFF] text-white hover:text-[#39A1FF] flex items-center justify-center transition-all duration-300 bg-white/5"
              aria-label="SPLINT MEDIA WhatsApp"
            >
              <MessageSquare size={14} />
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="flex flex-col gap-4 pl-0 lg:pl-8">
          <h2 className="text-[#39A1FF] text-xs font-bold uppercase tracking-widest border-b border-white/10 pb-3">
            Quick Navigation
          </h2>
          <nav aria-label="Footer Navigation Links">
            <ul className="flex flex-col gap-2.5 text-xs">
              {[
                { label: "Home", page: "home" as Page, path: "/" },
                { label: "About Us", page: "about" as Page, path: "/about" },
                { label: "Our Services", page: "services" as Page, path: "/services" },
                { label: "Products & Equipment Hire", page: "products" as Page, path: "/products" },
                { label: "Our Portfolio", page: "portfolio" as Page, path: "/portfolio" },
                { label: "News & Updates", page: "news" as Page, path: "/news" },
                { label: "FAQ Knowledge Base", page: "faq" as Page, path: "/faq" },
                { label: "HTML Sitemap", page: "sitemap" as Page, path: "/sitemap" },
                { label: "Contact Us", page: "contact" as Page, path: "/contact" },
              ].map((link) => (
                <li key={link.page}>
                  <a
                    href={link.path}
                    onClick={(e) => handleNavClick(link.page, link.path, e)}
                    className="text-white/70 hover:text-[#39A1FF] hover:translate-x-1 transition-all duration-200 block py-0.5 uppercase tracking-wider font-semibold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Business Divisions Column */}
        <div className="flex flex-col gap-4">
          <h2 className="text-[#39A1FF] text-xs font-bold uppercase tracking-widest border-b border-white/10 pb-3">
            Business Divisions
          </h2>
          <nav aria-label="Footer Business Divisions">
            <ul className="flex flex-col gap-2.5 text-xs">
              {[
                { name: "Music Recording & Production", id: "music-production", path: "/services/music-production" },
                { name: "Computer Solutions & IT", id: "computer-it", path: "/services/computer-it" },
                { name: "Sound Systems & Pro Audio", id: "sound-systems", path: "/services/sound-systems" },
                { name: "Live Recording & Media", id: "live-recording", path: "/services/live-recording" },
                { name: "Event Management & Production", id: "event-management", path: "/services/event-management" },
              ].map((div) => (
                <li key={div.id}>
                  <a
                    href={div.path}
                    onClick={(e) => handleDivisionClick(div.id, div.path, e)}
                    className="text-white/70 hover:text-[#39A1FF] hover:translate-x-1 transition-all duration-200 block py-0.5 uppercase tracking-wider font-semibold"
                  >
                    {div.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Contact & WhatsApp Enquiry Column */}
        <div className="flex flex-col gap-4">
          <h2 className="text-[#39A1FF] text-xs font-bold uppercase tracking-widest border-b border-white/10 pb-3">
            Contact & Enquiries
          </h2>
          <div className="flex flex-col gap-3 text-xs text-white/80">
            <div className="flex items-start gap-3">
              <MapPin size={16} className="text-[#39A1FF] mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-bold text-white uppercase tracking-wider">
                  SPLINT MEDIA
                </p>
                <p className="text-[11px] text-white/65 mt-1">
                  {headerConfig.address || "Studio & Office Address (Update in Admin CMS)"}
                </p>
              </div>
            </div>
            <a
              href={`tel:${headerConfig.tel}`}
              className="flex items-center gap-3 hover:text-[#39A1FF] transition-colors mt-1 font-semibold"
            >
              <Phone size={14} className="text-[#39A1FF] flex-shrink-0" />
              <span>{headerConfig.tel}</span>
            </a>
            <a
              href={`mailto:${headerConfig.email || "info@splintmedia.example"}`}
              className="flex items-center gap-3 hover:text-[#39A1FF] transition-colors font-semibold"
            >
              <Mail size={14} className="text-[#39A1FF] flex-shrink-0" />
              <span>{headerConfig.email || "info@splintmedia.example"}</span>
            </a>

            {/* Direct Quote & WhatsApp Card */}
            <div className="mt-3 relative rounded border border-[#7A1C2E]/60 h-24 overflow-hidden bg-[#111722]">
              <img
                src="./src/assets/images/splint_studio_console_1795982222700.jpg"
                alt="SPLINT MEDIA Production Console"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#080B10]/70 via-[#1d0c13]/55 to-[#080B10]/70 flex items-center justify-center gap-2 px-3">
                <a
                  href="/contact"
                  onClick={(e) => handleNavClick("contact", "/contact", e)}
                  className="bg-[#168BFF] hover:bg-[#39A1FF] text-white font-bold text-[10px] uppercase tracking-wider px-4 py-2 transition-all shadow-lg rounded"
                >
                  Get A Quote
                </a>
                <a
                  href={headerConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#7A1C2E] hover:bg-[#9E2A3B] border border-white/20 text-white font-bold text-[10px] uppercase tracking-wider px-3 py-2 transition-all shadow-lg rounded"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="w-full bg-[#05070B] border-t border-white/10 py-6 px-6 md:px-12 text-center text-[10px] text-white/55 font-semibold tracking-wider uppercase">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p>
            © 2026 SPLINT MEDIA. All rights reserved. | Media, IT & Entertainment Solutions |{" "}
            <a
              href="/admin"
              onClick={(e) => handleNavClick("admin", "/admin", e)}
              className="text-[#39A1FF] hover:text-white underline font-semibold uppercase tracking-wider text-[10px]"
            >
              CMS Portal
            </a>
          </p>
          <div className="flex items-center gap-4">
            <a
              href="/sitemap"
              onClick={(e) => handleNavClick("sitemap", "/sitemap", e)}
              className="hover:text-[#39A1FF] transition-colors"
            >
              HTML Sitemap
            </a>
            <span>•</span>
            <a
              href="/faq"
              onClick={(e) => handleNavClick("faq", "/faq", e)}
              className="hover:text-[#39A1FF] transition-colors"
            >
              FAQ
            </a>
            <span>•</span>
            <a
              href="/sitemap.xml"
              target="_blank"
              className="hover:text-[#39A1FF] transition-colors"
            >
              XML Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
