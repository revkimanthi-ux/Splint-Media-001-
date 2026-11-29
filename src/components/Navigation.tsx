import React, { useState } from "react";
import { Page, HeaderConfig } from "../types";
import { Phone, Menu, X } from "lucide-react";

interface NavigationProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  selectedCourseId: string;
  setSelectedCourseId: (id: string) => void;
  headerConfig: HeaderConfig;
}

export function SplintMediaLogo({
  light = false,
  logoText = "SPLINT MEDIA",
  logoSubtitle = "MEDIA, IT & ENTERTAINMENT SOLUTIONS",
}: {
  light?: boolean;
  logoText?: string;
  logoSubtitle?: string;
}) {
  const textColor = light ? "text-white" : "text-[#080B10]";
  const subColor = light ? "text-[#39A1FF]" : "text-[#168BFF]";

  return (
    <div className="flex items-center gap-3.5">
      <div className="w-12 h-12 md:w-14 md:h-14 flex items-center justify-center flex-shrink-0 bg-[#080B10] border border-[#168BFF]/50 rounded-lg shadow-sm relative">
        <svg
          viewBox="0 0 48 48"
          className="w-9 h-9"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect x="6" y="16" width="5" height="16" rx="2" fill="#39A1FF" />
          <rect x="14" y="10" width="5" height="28" rx="2" fill="#168BFF" />
          <path
            d="M23 12L31 24L23 36"
            stroke="#FFFFFF"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="35" y="14" width="5" height="20" rx="2" fill="#9E2A3B" />
        </svg>
      </div>
      <div className="text-left">
        <span
          className={`${textColor} text-xl md:text-2xl font-extrabold tracking-tighter leading-none uppercase block`}
        >
          {logoText}
        </span>
        <p
          className={`${subColor} text-[8px] md:text-[9px] tracking-[0.22em] font-bold mt-1 uppercase`}
        >
          {logoSubtitle}
        </p>
      </div>
    </div>
  );
}

export const AdiaLogo = SplintMediaLogo;

export default function Navigation({
  currentPage,
  setCurrentPage,
  headerConfig,
}: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; page: Page; path: string }[] = [
    { label: "Home", page: "home", path: "/" },
    { label: "About Us", page: "about", path: "/about" },
    { label: "Services", page: "services", path: "/services" },
    { label: "Products & Hire", page: "products", path: "/products" },
    { label: "Portfolio", page: "portfolio", path: "/portfolio" },
    { label: "News", page: "news", path: "/news" },
    { label: "FAQ", page: "faq", path: "/faq" },
    { label: "Contact", page: "contact", path: "/contact" },
  ];

  const isNavActive = (itemPage: Page) => {
    if (currentPage === itemPage) return true;
    if (itemPage === "services" && currentPage === "courses") return true;
    if (itemPage === "products" && currentPage === "admissions") return true;
    if (itemPage === "portfolio" && currentPage === "gallery") return true;
    return false;
  };

  const handleNavClick = (page: Page, _path: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="w-full relative z-50">
      {/* 1. TOP BAR */}
      <div className="min-h-10 bg-[#080B10] border-t-2 border-t-[#7A1C2E] border-b border-b-white/10 flex flex-col md:flex-row items-center justify-between px-4 md:px-12 text-[10px] md:text-[11px] uppercase tracking-widest font-semibold py-2 md:py-0 gap-2">
        <div className="flex flex-wrap justify-center gap-3 md:gap-5 items-center text-[#39A1FF]">
          <a
            href={`tel:${headerConfig.tel}`}
            className="hover:underline flex items-center gap-1.5"
            aria-label="Call SPLINT MEDIA"
          >
            <Phone size={12} className="text-[#39A1FF]" />
            <span>TEL: {headerConfig.tel}</span>
          </a>
          <span className="text-white/30">|</span>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-white/80">
            <span className="w-1.5 h-1.5 rounded-full bg-[#9E2A3B]" />
            MEDIA, IT & ENTERTAINMENT SOLUTIONS
          </span>
          <span className="hidden sm:inline text-white/30">|</span>
          <span className="text-[#39A1FF]">{headerConfig.admissionsOpen}</span>
        </div>
        <div className="flex gap-4 text-white/75">
          <a
            href={headerConfig.facebook}
            target="_blank"
            rel="noreferrer"
            aria-label="SPLINT MEDIA Facebook"
            className="hover:text-[#39A1FF] transition-colors"
          >
            FACEBOOK
          </a>
          <a
            href={headerConfig.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="SPLINT MEDIA Instagram"
            className="hover:text-[#39A1FF] transition-colors"
          >
            INSTAGRAM
          </a>
          <a
            href={headerConfig.whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-label="SPLINT MEDIA WhatsApp"
            className="hover:text-[#39A1FF] transition-colors"
          >
            WHATSAPP
          </a>
          {headerConfig.tiktok && (
            <a
              href={headerConfig.tiktok}
              target="_blank"
              rel="noreferrer"
              aria-label="SPLINT MEDIA TikTok"
              className="hover:text-[#39A1FF] transition-colors"
            >
              TIKTOK
            </a>
          )}
        </div>
      </div>

      {/* 2. MAIN NAV BAR - White Minimalist Header */}
      <div className="w-full bg-white border-b-4 border-[#168BFF] px-4 md:px-12 py-3 md:h-24 flex justify-between items-center shadow-md">
        {/* LOGO */}
        <a
          href="/"
          onClick={(e) => handleNavClick("home", "/", e)}
          className="cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#168BFF] rounded-lg p-1"
          aria-label="SPLINT MEDIA Home"
        >
          <SplintMediaLogo
            logoText={headerConfig.logoText}
            logoSubtitle={headerConfig.logoSubtitle}
          />
        </a>

        {/* DESKTOP NAV */}
        <nav
          aria-label="Main Navigation"
          className="hidden xl:flex items-center gap-5"
        >
          {navItems.map((item) => {
            const isActive = isNavActive(item.page);
            return (
              <a
                key={item.page}
                href={item.path}
                onClick={(e) => handleNavClick(item.page, item.path, e)}
                className={`py-2 text-[12px] font-bold uppercase tracking-wider transition-colors duration-200 border-b-2 whitespace-nowrap ${
                  isActive
                    ? "border-[#168BFF] text-[#168BFF]"
                    : "border-transparent text-[#080B10] hover:text-[#168BFF]"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
              </a>
            );
          })}

          {/* Quick Quote CTA */}
          <a
            href="/contact"
            onClick={(e) => handleNavClick("contact", "/contact", e)}
            className="bg-[#168BFF] text-white px-5 py-2.5 border border-[#168BFF] text-[12px] font-bold tracking-widest uppercase hover:bg-[#080B10] hover:border-[#080B10] transition-all duration-300 rounded whitespace-nowrap"
          >
            GET A QUOTE
          </a>
        </nav>

        {/* MOBILE HAMBURGER BUTTON */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="xl:hidden text-[#080B10] hover:text-[#168BFF] p-2 focus:outline-none focus:ring-2 focus:ring-[#168BFF] rounded"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* 3. MOBILE MENU SLIDE-IN DRAWER */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-0 z-40 flex">
          {/* Overlay background */}
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />

          {/* Drawer Body */}
          <div className="relative ml-auto w-4/5 max-w-sm h-full bg-[#111722] shadow-2xl border-l border-white/10 p-6 flex flex-col overflow-y-auto">
            <div className="flex justify-between items-center pb-6 border-b border-white/10">
              <span className="font-bold text-[#39A1FF] uppercase tracking-wider text-sm">
                SPLINT MEDIA Menu
              </span>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-white hover:text-[#39A1FF] focus:outline-none focus:ring-1 focus:ring-[#168BFF] p-1 rounded"
                aria-label="Close Mobile Navigation"
              >
                <X size={24} />
              </button>
            </div>

            {/* Menu Links */}
            <nav
              aria-label="Mobile Navigation Drawer"
              className="flex flex-col gap-2 mt-6"
            >
              {navItems.map((item) => {
                const isActive = isNavActive(item.page);
                return (
                  <a
                    key={item.page}
                    href={item.path}
                    onClick={(e) => handleNavClick(item.page, item.path, e)}
                    className={`w-full text-left py-3 px-4 rounded text-xs font-bold uppercase tracking-wider flex items-center justify-between transition-colors ${
                      isActive
                        ? "bg-[#168BFF]/15 text-[#39A1FF] border-r-4 border-[#168BFF]"
                        : "text-white/90 hover:bg-white/5"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </nav>

            {/* Quick CTAs inside drawer */}
            <div className="mt-auto pt-6 border-t border-white/10 space-y-3">
              <a
                href="/products"
                onClick={(e) => handleNavClick("products", "/products", e)}
                className="w-full bg-white/10 hover:bg-white/20 text-white font-bold uppercase text-xs tracking-wider py-3 rounded text-center block"
              >
                Equipment Sales & Hire
              </a>
              <a
                href="/contact"
                onClick={(e) => handleNavClick("contact", "/contact", e)}
                className="w-full bg-[#168BFF] hover:bg-[#39A1FF] text-white font-bold uppercase text-xs tracking-wider py-3 rounded text-center block"
              >
                Get A Quote
              </a>
              <div className="flex flex-col items-center gap-1 text-[11px] text-white/50 mt-4 text-center">
                <span>Direct Enquiries:</span>
                <a
                  href={`tel:${headerConfig.tel}`}
                  className="text-[#39A1FF] font-bold text-xs hover:underline"
                >
                  {headerConfig.tel}
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
