import React, { useState, useEffect } from "react";
import { Page, ProductItem, ProductCategory, HeaderConfig } from "../types";
import { PRODUCTS_DATA, HIRE_PACKAGES_DATA } from "../data";
import {
  CheckCircle,
  Package,
  FileText,
  Send,
  Ticket,
  Speaker,
  MessageSquare,
} from "lucide-react";
import { OptimizedImage } from "./OptimizedImage";
import SEOHead from "./SEOHead";
import Breadcrumbs, { generateBreadcrumbSchema } from "./Breadcrumbs";

interface AdmissionsViewProps {
  setCurrentPage: (page: Page) => void;
  headerConfig?: HeaderConfig;
}

const PRODUCT_CATEGORIES: Array<"All" | ProductCategory> = [
  "All",
  "Computers & Laptops",
  "Computer Accessories",
  "Recording Equipment",
  "Audio Interfaces",
  "Digital Mixing Consoles",
  "Speakers & Subwoofers",
  "Amplifiers",
  "Microphones",
  "Studio Monitors",
  "Audio Accessories",
];

export default function AdmissionsView({
  setCurrentPage,
  headerConfig,
}: AdmissionsViewProps) {
  const [products, setProducts] = useState<ProductItem[]>(PRODUCTS_DATA);
  const [modeFilter, setModeFilter] = useState<"All" | "Sales" | "Hire">("All");
  const [categoryFilter, setCategoryFilter] = useState<"All" | ProductCategory>("All");

  // Quote / Equipment Hire & Sales Request Form State
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    requestType: "Equipment Hire",
    selectedItem: "Digital Mixing Consoles",
    eventOrProjectDate: "",
    additionalNotes: "",
    specSheetUrl: "",
    specSheetName: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [ticketNumber, setTicketNumber] = useState("");
  const [validationError, setValidationError] = useState("");
  const [isUploadingSpec, setIsUploadingSpec] = useState(false);
  const [uploadError, setUploadError] = useState("");

  useEffect(() => {
    fetch("/api/products")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch products");
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setProducts(data);
        }
      })
      .catch(() => {
        // Fallback to static PRODUCTS_DATA
      });
  }, []);

  const breadcrumbSchema = generateBreadcrumbSchema([
    { label: "Products & Equipment Hire", page: "products" },
  ]);

  const filteredProducts = products.filter((item) => {
    const matchesMode =
      modeFilter === "All" ||
      item.mode === modeFilter ||
      item.mode === "Sales & Hire";
    const matchesCategory =
      categoryFilter === "All" || item.category === categoryFilter;
    return matchesMode && matchesCategory;
  });

  const handleSelectForQuote = (itemName: string, mode: "Sales" | "Hire" | "Sales & Hire") => {
    setFormData((prev) => ({
      ...prev,
      selectedItem: itemName,
      requestType: mode === "Hire" ? "Equipment Hire" : mode === "Sales" ? "Equipment Purchase" : "Equipment Sales & Hire",
    }));
    const formEl = document.getElementById("quote-request-form");
    formEl?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingSpec(true);
    setUploadError("");

    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        const base64Data = reader.result as string;
        const res = await fetch("/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fileName: file.name,
            fileData: base64Data,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload failed");

        setFormData((prev) => ({
          ...prev,
          specSheetUrl: data.url,
          specSheetName: file.name,
        }));
      } catch (err: any) {
        setUploadError(err.message || "Failed to upload attachment. Please try again.");
      } finally {
        setIsUploadingSpec(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.email) {
      setValidationError("Please enter your full name, email, and phone number.");
      return;
    }
    setValidationError("");

    const refCode = "SPLINT-" + Math.floor(100000 + Math.random() * 900000);
    setTicketNumber(refCode);
    setSubmitted(true);
  };

  const whatsappBase = headerConfig?.whatsapp || "https://wa.me/254000000000";
  const whatsappText = encodeURIComponent(
    `Hello SPLINT MEDIA,\nI would like to request a quote:\n• Type: ${formData.requestType}\n• Item / Category: ${formData.selectedItem}\n• Name: ${formData.fullName || "Prospective Client"}\n• Notes: ${formData.additionalNotes || "Please share pricing and availability."}`
  );
  const whatsappUrl = `${whatsappBase}${whatsappBase.includes("?") ? "&" : "?"}text=${whatsappText}`;

  return (
    <div className="w-full page-enter bg-[#111722]">
      <SEOHead
        title="Products, Equipment Sales & Hire • SPLINT MEDIA"
        description="SPLINT MEDIA provides both Equipment Sales and Equipment Hire across computers, laptops, recording equipment, audio interfaces, digital mixing consoles, speakers, subwoofers, amplifiers, microphones, and studio monitors."
        canonicalPath="/products"
        keywords="SPLINT MEDIA Products, Sound Equipment Sales, Sound System Hire, Digital Mixing Consoles, Speakers and Subwoofers, Computers and Laptops, Studio Monitors"
        schema={breadcrumbSchema}
      />

      <Breadcrumbs
        items={[{ label: "Products & Hire", page: "products" }]}
        setCurrentPage={setCurrentPage}
      />

      {/* Page Header */}
      <section
        aria-labelledby="products-page-heading"
        className="bg-white border-b-4 border-[#168BFF] py-20 px-6 md:px-12 text-center relative overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-5"
          style={{
            backgroundImage: `url('./src/assets/images/splint_pro_audio_gear_1795982223983.jpg')`,
          }}
        />
        <div className="relative max-w-4xl mx-auto flex flex-col items-center gap-3 z-10">
          <span className="text-[#168BFF] font-bold uppercase tracking-[0.35em] text-xs">
            Equipment Sales & Professional Hire
          </span>
          <h1
            id="products-page-heading"
            className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl text-[#080B10] tracking-tight leading-none uppercase"
          >
            Products & Equipment Hire
          </h1>
          <div className="w-20 h-1 bg-gradient-to-r from-[#7A1C2E] via-[#168BFF] to-[#39A1FF] rounded mt-2" />
          <p className="text-xs md:text-sm text-[#111722]/85 max-w-2xl mt-4 font-medium leading-relaxed">
            <strong>SPLINT MEDIA provides BOTH Equipment Sales and Equipment Hire.</strong>{" "}
            Browse our IT hardware and pro audio catalogue or request a tailored
            quotation for sound systems, studio equipment, and event production gear.
          </p>
        </div>
      </section>

      <section
        aria-label="Product Catalogue, Equipment Hire & Quote Request"
        className="max-w-7xl mx-auto px-6 md:px-12 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 text-left bg-[#111722]"
      >
        {/* Left column - Product Catalogue & Hire Listings */}
        <div className="lg:col-span-7 flex flex-col gap-12">
          {/* Dual Sales & Hire Clarity Banner */}
          <div className="bg-gradient-to-r from-[#080B10] via-[#160D14] to-[#080B10] border border-[#7A1C2E]/60 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <Speaker className="text-[#FF8CA0] flex-shrink-0 mt-0.5" size={20} />
              <div>
                <h2 className="text-white font-extrabold text-xs uppercase tracking-widest">
                  Dual Supply Model: Equipment Sales & Equipment Hire
                </h2>
                <p className="text-xs text-[#E8EDF4]/75 mt-1 font-light leading-relaxed">
                  Purchase hardware outright for your studio, venue, or office—or
                  hire complete sound and event rigs with optional technical crew.
                  Contact us for current pricing and scheduling.
                </p>
              </div>
            </div>
          </div>

          {/* Mode + Category Filter Bar */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
              <h2 className="text-[#39A1FF] text-xs font-bold uppercase tracking-widest">
                Product & Equipment Catalogue ({filteredProducts.length})
              </h2>
              <div className="flex items-center gap-1.5">
                {(["All", "Sales", "Hire"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setModeFilter(m)}
                    className={`px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider border transition-colors cursor-pointer ${
                      modeFilter === m
                        ? "bg-[#168BFF] border-[#168BFF] text-white"
                        : "bg-white/5 border-white/10 text-white/75 hover:border-[#39A1FF]"
                    }`}
                  >
                    {m === "All" ? "All (Sales & Hire)" : m}
                  </button>
                ))}
              </div>
            </div>

            {/* 10 Category Pills */}
            <div className="flex flex-wrap gap-1.5">
              {PRODUCT_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                    categoryFilter === cat
                      ? "bg-white text-[#080B10] border-white font-bold"
                      : "bg-[#080B10]/60 border-white/10 text-white/75 hover:border-[#39A1FF]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Product Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="bg-[#080B10]/70 border border-white/10 hover:border-[#168BFF] transition-all duration-300 flex flex-col justify-between overflow-hidden group"
              >
                <div>
                  <div className="relative h-40 w-full overflow-hidden bg-[#080B10]">
                    <OptimizedImage
                      src={product.imageUrl}
                      alt={product.name}
                      category={
                        product.category.toLowerCase().includes("computer")
                          ? "it"
                          : "audio"
                      }
                      className="group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-[#080B10]/90 border border-[#168BFF]/50 text-[#39A1FF] text-[9px] font-bold uppercase tracking-wider px-2.5 py-1">
                      {product.category}
                    </span>
                    <span
                      className={`absolute top-3 right-3 text-white text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 ${
                        product.mode === "Hire"
                          ? "bg-[#7A1C2E]"
                          : product.mode === "Sales & Hire"
                          ? "bg-gradient-to-r from-[#7A1C2E] to-[#168BFF]"
                          : "bg-[#168BFF]"
                      }`}
                    >
                      {product.mode}
                    </span>
                  </div>

                  <div className="p-5 flex flex-col gap-3">
                    <h3 className="text-white font-extrabold text-sm uppercase tracking-tight leading-snug">
                      {product.name}
                    </h3>
                    <p className="text-xs text-[#E8EDF4]/75 font-light leading-relaxed">
                      {product.summary}
                    </p>
                    <ul className="space-y-1.5 pt-1">
                      {product.highlights.map((h, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-[11px] text-white/80 font-light"
                        >
                          <CheckCircle
                            size={12}
                            className="text-[#39A1FF] mt-0.5 flex-shrink-0"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-5 pt-0 flex items-center justify-between gap-2 border-t border-white/5 mt-2 pt-3">
                  <span className="text-[10px] text-white/55 uppercase tracking-wider font-semibold">
                    Custom Quote on Request
                  </span>
                  <button
                    onClick={() => handleSelectForQuote(product.name, product.mode)}
                    className="bg-[#168BFF] hover:bg-[#39A1FF] text-white text-[10px] font-bold uppercase tracking-wider px-3.5 py-2 transition-colors cursor-pointer"
                  >
                    GET A QUOTE
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Dedicated Equipment Hire Listings */}
          <div className="flex flex-col gap-5 pt-4">
            <div className="border-b border-white/10 pb-3">
              <span className="text-[10px] text-[#39A1FF] font-bold uppercase tracking-widest block mb-1">
                Turnkey Packages
              </span>
              <h2 className="text-white text-lg font-extrabold uppercase tracking-wider">
                Professional Sound & Event Equipment Hire Listings
              </h2>
            </div>

            <div className="space-y-4">
              {HIRE_PACKAGES_DATA.map((pkg) => (
                <div
                  key={pkg.id}
                  className="bg-[#080B10]/70 border border-white/10 hover:border-[#168BFF] p-5 flex flex-col sm:flex-row gap-5 transition-colors"
                >
                  <div className="sm:w-40 h-32 flex-shrink-0 overflow-hidden border border-white/10 bg-[#080B10]">
                    <OptimizedImage
                      src={pkg.imageUrl}
                      alt={pkg.name}
                      category="audio"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <span className="text-[9px] text-[#39A1FF] font-bold uppercase tracking-widest">
                        {pkg.category}
                      </span>
                      <h3 className="text-sm font-extrabold text-white uppercase tracking-wide mt-0.5">
                        {pkg.name}
                      </h3>
                      <p className="text-xs text-[#E8EDF4]/75 font-light mt-1.5 leading-relaxed">
                        {pkg.summary}
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
                        {pkg.includes.slice(0, 3).map((inc, i) => (
                          <span
                            key={i}
                            className="text-[10px] text-white/80 flex items-center gap-1"
                          >
                            <CheckCircle size={10} className="text-[#39A1FF]" />
                            {inc}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/5 pt-3">
                      <span className="text-[10px] text-white/55 font-medium">
                        Ideal for: <strong className="text-white/85">{pkg.idealFor}</strong>
                      </span>
                      <button
                        onClick={() => handleSelectForQuote(pkg.name, "Hire")}
                        className="bg-white/10 hover:bg-[#168BFF] text-white text-[10px] font-bold uppercase tracking-wider px-4 py-2 transition-colors cursor-pointer"
                      >
                        Request Hire Quote
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column - Interactive Quote & Equipment Hire Request Form */}
        <div className="lg:col-span-5" id="quote-request-form">
          <div className="bg-[#080B10]/85 border border-white/15 rounded-none p-6 shadow-xl sticky top-6">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="border-b border-white/10 pb-4">
                  <h3 className="text-[#39A1FF] font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                    <Package size={14} />
                    <span>Request Equipment Quote / Hire Booking</span>
                  </h3>
                  <p className="text-[10px] text-white/60 font-light mt-1 uppercase tracking-wider">
                    Submit your specification for sales pricing or event hire availability.
                  </p>
                </div>

                {validationError && (
                  <div className="bg-red-500/10 border border-red-500/30 text-red-300 text-xs p-3 font-semibold uppercase tracking-wider">
                    {validationError}
                  </div>
                )}

                <div className="flex flex-col gap-2">
                  <label className="text-[9px] uppercase tracking-widest font-bold text-white/70">
                    Full Name / Organization *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    placeholder="Enter your name or company"
                    className="bg-[#111722] border border-white/15 focus:border-[#168BFF] text-white text-xs px-3 py-3 rounded-none focus:outline-none placeholder-white/30"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[9px] uppercase tracking-widest font-bold text-white/70">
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
                    className="bg-[#111722] border border-white/15 focus:border-[#168BFF] text-white text-xs px-3 py-3 rounded-none focus:outline-none placeholder-white/30"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[9px] uppercase tracking-widest font-bold text-white/70">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="Enter phone number"
                    className="bg-[#111722] border border-white/15 focus:border-[#168BFF] text-white text-xs px-3 py-3 rounded-none focus:outline-none placeholder-white/30"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="flex flex-col gap-2">
                    <label className="text-[9px] uppercase tracking-widest font-bold text-white/70">
                      Request Type *
                    </label>
                    <select
                      value={formData.requestType}
                      onChange={(e) =>
                        setFormData({ ...formData, requestType: e.target.value })
                      }
                      className="bg-[#111722] border border-white/15 focus:border-[#168BFF] text-white text-xs px-3 py-3 rounded-none focus:outline-none cursor-pointer"
                    >
                      <option value="Equipment Hire">Sound / Equipment Hire</option>
                      <option value="Equipment Purchase">Equipment Sales / Purchase</option>
                      <option value="Equipment Sales & Hire">Sales & Hire Enquiry</option>
                      <option value="PA Installation">PA System Installation</option>
                      <option value="IT Hardware & Repairs">IT Hardware / Repairs</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-[9px] uppercase tracking-widest font-bold text-white/70">
                      Preferred Date (Optional)
                    </label>
                    <input
                      type="date"
                      value={formData.eventOrProjectDate}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          eventOrProjectDate: e.target.value,
                        })
                      }
                      className="bg-[#111722] border border-white/15 focus:border-[#168BFF] text-white text-xs px-3 py-3 rounded-none focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[9px] uppercase tracking-widest font-bold text-white/70">
                    Selected Product / Equipment Package *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.selectedItem}
                    onChange={(e) =>
                      setFormData({ ...formData, selectedItem: e.target.value })
                    }
                    className="bg-[#111722] border border-white/15 focus:border-[#168BFF] text-white text-xs px-3 py-3 rounded-none focus:outline-none"
                  />
                </div>

                {/* Tech Rider / Event Brief Upload */}
                <div className="flex flex-col gap-2">
                  <label className="text-[9px] uppercase tracking-widest font-bold text-white/70">
                    Attach Event Brief / Technical Rider (Optional)
                  </label>
                  <div className="relative border border-dashed border-white/20 hover:border-[#168BFF] p-4 text-center cursor-pointer transition-colors flex flex-col items-center justify-center gap-1 min-h-[80px] bg-white/5">
                    <input
                      type="file"
                      onChange={handleFileUpload}
                      accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />
                    <FileText size={18} className="text-[#39A1FF]" />
                    <span className="text-[10px] text-white/80 font-medium">
                      {isUploadingSpec
                        ? "Uploading..."
                        : formData.specSheetName ||
                          "Select or Drag & Drop Rider / Spec File"}
                    </span>
                    <span className="text-[8px] text-white/45">
                      PDF, JPG, PNG (Max 50MB)
                    </span>
                  </div>
                  {formData.specSheetUrl && (
                    <span className="text-[10px] text-emerald-400 font-semibold uppercase tracking-wider">
                      ✓ Attached: {formData.specSheetName}
                    </span>
                  )}
                  {uploadError && (
                    <span className="text-[10px] text-red-400 font-semibold">
                      {uploadError}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[9px] uppercase tracking-widest font-bold text-white/70">
                    Project Details / Venue / Requirements
                  </label>
                  <textarea
                    rows={3}
                    value={formData.additionalNotes}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        additionalNotes: e.target.value,
                      })
                    }
                    placeholder="Venue size, expected audience, equipment quantities, or technical needs..."
                    className="bg-[#111722] border border-white/15 focus:border-[#168BFF] text-white text-xs px-3 py-3 rounded-none focus:outline-none resize-none placeholder-white/30"
                  />
                </div>

                <div className="flex flex-col gap-2.5 mt-1">
                  <button
                    type="submit"
                    className="bg-[#168BFF] hover:bg-[#39A1FF] text-white font-bold uppercase text-xs tracking-widest py-4 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send size={14} />
                    <span>Submit Quote Request</span>
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600/20 hover:bg-emerald-600/35 border border-emerald-500/40 text-emerald-300 font-bold uppercase text-xs tracking-widest py-3 transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageSquare size={14} />
                    <span>Enquire via WhatsApp</span>
                  </a>
                </div>
              </form>
            ) : (
              <div className="flex flex-col items-center text-center py-10 gap-5">
                <div className="w-16 h-16 rounded-none bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                  <Ticket size={24} />
                </div>
                <div>
                  <h3 className="font-sans font-extrabold text-lg text-white uppercase tracking-wider">
                    Quote Request Logged
                  </h3>
                  <p className="text-xs text-white/70 font-light mt-2 max-w-xs leading-relaxed">
                    Thank you,{" "}
                    <span className="font-bold text-white uppercase">
                      {formData.fullName}
                    </span>
                    . Your request for{" "}
                    <span className="text-[#39A1FF] font-semibold">
                      {formData.selectedItem}
                    </span>{" "}
                    has been recorded.
                  </p>
                </div>

                <div className="bg-white/5 border border-white/10 rounded-none p-5 w-full flex flex-col gap-2 items-center text-center">
                  <span className="text-[9px] uppercase tracking-widest font-bold text-[#39A1FF]">
                    REFERENCE TICKET
                  </span>
                  <span className="font-mono text-lg font-bold tracking-widest text-emerald-400">
                    {ticketNumber}
                  </span>
                  {formData.specSheetName && (
                    <p className="text-[10px] text-white/70 mt-1">
                      📎 Attachment: {formData.specSheetName}
                    </p>
                  )}
                  <span className="text-[10px] text-white/55 mt-2 leading-relaxed">
                    Our technical sales & hire team will contact you at{" "}
                    <span className="text-white font-bold">{formData.phone}</span>{" "}
                    with availability and custom pricing.
                  </span>
                </div>

                <div className="flex flex-wrap gap-3 justify-center">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600/20 hover:bg-emerald-600/35 border border-emerald-500/40 text-emerald-300 font-bold uppercase text-[10px] tracking-widest py-3 px-5 flex items-center gap-1.5"
                  >
                    <MessageSquare size={12} />
                    <span>Follow Up on WhatsApp</span>
                  </a>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-transparent hover:bg-white/5 text-[#39A1FF] font-bold uppercase text-[10px] tracking-widest py-3 px-5 border border-[#168BFF]/40 hover:border-[#39A1FF] transition-colors cursor-pointer"
                  >
                    New Request
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
