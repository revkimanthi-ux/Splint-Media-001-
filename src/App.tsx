import { useState, useEffect } from "react";
import { Page, HeaderConfig } from "./types";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import FloatingAssistant from "./components/FloatingAssistant";

import HomeView from "./components/HomeView";
import AboutView from "./components/AboutView";
import CoursesView from "./components/CoursesView";
import AdmissionsView from "./components/AdmissionsView";
import GalleryView from "./components/GalleryView";
import NewsView from "./components/NewsView";
import ContactView from "./components/ContactView";
import AdminView from "./components/AdminView";
import FAQView from "./components/FAQView";
import SitemapView from "./components/SitemapView";

const DEFAULT_HEADER_CONFIG: HeaderConfig = {
  tel: "+254 000 000 000",
  admissionsOpen: "WE CREATE. WE CONNECT. WE DELIVER.",
  email: "info@splintmedia.example",
  address: "Studio & Office Address (Update in Admin CMS)",
  whatsapp: "https://wa.me/254000000000",
  facebook: "https://facebook.com",
  instagram: "https://instagram.com",
  tiktok: "https://tiktok.com",
  logoText: "SPLINT MEDIA",
  logoSubtitle: "MEDIA, IT & ENTERTAINMENT SOLUTIONS"
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [selectedCourseId, setSelectedCourseId] = useState<string>("music-production");
  const [headerConfig, setHeaderConfig] = useState<HeaderConfig>(DEFAULT_HEADER_CONFIG);

  useEffect(() => {
    fetch("/api/header-config")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch header config");
        return res.json();
      })
      .then((data) => {
        if (data && (data.tel || data.logoText)) {
          setHeaderConfig((prev) => ({ ...prev, ...data }));
        }
      })
      .catch((err) => console.warn("Could not load header configurations from backend, using defaults:", err));
  }, []);

  const renderCurrentView = () => {
    switch (currentPage) {
      case "home":
        return <HomeView setCurrentPage={setCurrentPage} setSelectedCourseId={setSelectedCourseId} />;
      case "about":
        return <AboutView setCurrentPage={setCurrentPage} />;
      case "services":
      case "courses":
        return (
          <CoursesView
            setCurrentPage={setCurrentPage}
            selectedCourseId={selectedCourseId}
            setSelectedCourseId={setSelectedCourseId}
          />
        );
      case "products":
      case "admissions":
        return <AdmissionsView setCurrentPage={setCurrentPage} headerConfig={headerConfig} />;
      case "portfolio":
      case "gallery":
        return <GalleryView setCurrentPage={setCurrentPage} />;
      case "news":
        return <NewsView setCurrentPage={setCurrentPage} />;
      case "contact":
        return <ContactView setCurrentPage={setCurrentPage} headerConfig={headerConfig} />;
      case "faq":
        return <FAQView setCurrentPage={setCurrentPage} />;
      case "sitemap":
        return <SitemapView setCurrentPage={setCurrentPage} setSelectedCourseId={setSelectedCourseId} />;
      case "admin":
        return <AdminView setCurrentPage={setCurrentPage} />;
      default:
        return <HomeView setCurrentPage={setCurrentPage} setSelectedCourseId={setSelectedCourseId} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#111722] flex flex-col justify-between font-sans selection:bg-[#168BFF] selection:text-white">
      {/* 1. Header Navigation System */}
      <Navigation
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        selectedCourseId={selectedCourseId}
        setSelectedCourseId={setSelectedCourseId}
        headerConfig={headerConfig}
      />

      {/* 2. Main Content Canvas */}
      <main className="flex-grow w-full relative">
        {renderCurrentView()}
      </main>

      {/* 3. Footer Section */}
      <Footer
        setCurrentPage={setCurrentPage}
        setSelectedCourseId={setSelectedCourseId}
        headerConfig={headerConfig}
      />

      {/* 4. Floating Client Assistant */}
      <FloatingAssistant />
    </div>
  );
}
