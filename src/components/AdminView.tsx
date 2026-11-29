import React, { useState, useEffect } from "react";
import {
  Page,
  CarouselSlide,
  HeaderConfig,
  NewsPost,
  GalleryItem,
  ProductItem,
  ProductCategory,
} from "../types";
import {
  Lock,
  Layout,
  Phone,
  Image as ImageIcon,
  FileText,
  CheckCircle,
  Trash2,
  Edit3,
  ArrowUp,
  ArrowDown,
  Save,
  Eye,
  EyeOff,
  ShieldAlert,
  Activity,
  LogOut,
  Clock,
  ShieldCheck,
  RefreshCw,
  AlertCircle,
  HelpCircle,
  Package,
} from "lucide-react";

interface AdminViewProps {
  setCurrentPage: (page: Page) => void;
}

const SPLINT_IMAGE_SUGGESTIONS = [
  { name: "Studio Mixing Console", url: "/src/assets/images/splint_studio_console_1795982222700.jpg" },
  { name: "IT & Computer Lab", url: "/src/assets/images/splint_it_workstation_1795982223206.jpg" },
  { name: "Pro Audio & PA Gear", url: "/src/assets/images/splint_pro_audio_gear_1795982223983.jpg" },
  { name: "Live Event & Concert Stage", url: "/src/assets/images/splint_live_stage_1795982222716.jpg" },
  { name: "Video & Livestream Switcher", url: "/src/assets/images/splint_video_production_1795982223519.jpg" },
  { name: "Studio Mic & Interface", url: "/src/assets/images/splint_mic_interface_1795982224324.jpg" },
];

const PRODUCT_CATEGORIES: ProductCategory[] = [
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

const PORTFOLIO_CATEGORIES = [
  { value: "music-production", label: "Music Production" },
  { value: "recording", label: "Recording Sessions" },
  { value: "live-sound", label: "Live Sound Setups" },
  { value: "installations", label: "Equipment Installations" },
  { value: "live-recording", label: "Live Recording Events" },
  { value: "video-production", label: "Video & Livestreaming" },
  { value: "event-management", label: "Event Management" },
];

export default function AdminView({ setCurrentPage }: AdminViewProps) {
  // Admin Login & Advanced Security State
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [forcePasswordChange, setForcePasswordChange] = useState(false);
  const [username, setUsername] = useState("admin");
  const [passcode, setPasscode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [cooldownTime, setCooldownTime] = useState(0);

  // Session inactivity auto-logout tracking
  const [sessionExpiry, setSessionExpiry] = useState<number | null>(null);
  const [secondsRemaining, setSecondsRemaining] = useState<number | null>(null);

  // Security Audit Records & active sessions
  const [securityLogs, setSecurityLogs] = useState<any[]>([]);
  const [activeSessionsCount, setActiveSessionsCount] = useState(1);

  // Passcode change Form State
  const [passwordForm, setPasswordForm] = useState({
    currentPasscode: "",
    newPasscode: "",
    confirmNewPasscode: "",
  });

  // Content States
  const [slides, setSlides] = useState<CarouselSlide[]>([]);
  const [headerConfig, setHeaderConfig] = useState<HeaderConfig>({
    tel: "",
    admissionsOpen: "",
    email: "",
    address: "",
    facebook: "",
    instagram: "",
    whatsapp: "",
    tiktok: "",
    logoText: "",
    logoSubtitle: "",
  });
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [news, setNews] = useState<NewsPost[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);

  // UI Active states
  const [activeTab, setActiveTab] = useState<
    "slides" | "products" | "info" | "gallery" | "news" | "security"
  >("slides");
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<{
    type: "slide" | "product" | "gallery" | "news";
    id: string;
  } | null>(null);

  // Forms editing states
  const [editingSlideId, setEditingSlideId] = useState<string | null>(null);
  const [slideForm, setSlideForm] = useState<Partial<CarouselSlide>>({
    title: "",
    subtitle: "",
    imageUrl: "",
    ctaText: "",
    ctaPage: "services",
  });

  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [productForm, setProductForm] = useState<Partial<ProductItem>>({
    name: "",
    category: "Computers & Laptops",
    mode: "Sales & Hire",
    summary: "",
    highlights: [],
    imageUrl: "",
  });
  const [productHighlightsText, setProductHighlightsText] = useState("");

  const [editingNewsId, setEditingNewsId] = useState<string | null>(null);
  const [newsForm, setNewsForm] = useState<Partial<NewsPost>>({
    title: "",
    category: "News",
    summary: "",
    content: "",
    imageUrl: "",
    tags: [],
  });
  const [newsTagsString, setNewsTagsString] = useState("");

  const [editingGalleryId, setEditingGalleryId] = useState<string | null>(null);
  const [galleryForm, setGalleryForm] = useState<Partial<GalleryItem>>({
    title: "",
    category: "music-production",
    description: "",
    clientOrVenue: "",
    imageUrl: "",
  });

  const [isUploadingImage, setIsUploadingImage] = useState<
    "slide" | "product" | "gallery" | "news" | null
  >(null);

  const handleImageLocalUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    type: "slide" | "product" | "gallery" | "news"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingImage(type);
    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        const base64Data = reader.result as string;
        const res = await fetch("/api/upload", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            fileName: file.name,
            fileData: base64Data,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload failed");

        if (type === "slide") {
          setSlideForm((prev) => ({ ...prev, imageUrl: data.url }));
        } else if (type === "product") {
          setProductForm((prev) => ({ ...prev, imageUrl: data.url }));
        } else if (type === "gallery") {
          setGalleryForm((prev) => ({ ...prev, imageUrl: data.url }));
        } else if (type === "news") {
          setNewsForm((prev) => ({ ...prev, imageUrl: data.url }));
        }
        triggerStatus("success", `Image "${file.name}" uploaded and linked successfully.`);
      } catch (err: any) {
        triggerStatus("error", err.message || "Failed to upload image.");
      } finally {
        setIsUploadingImage(null);
      }
    };
    reader.readAsDataURL(file);
  };

  // Load session tokens if already authenticated in this session tab
  useEffect(() => {
    const token = sessionStorage.getItem("splint_admin_token");
    const expiresAt = sessionStorage.getItem("splint_admin_expires");
    const storedUsername = sessionStorage.getItem("splint_admin_username") || "admin";
    const isDefault = sessionStorage.getItem("splint_admin_is_default") === "true";

    if (token && expiresAt) {
      const expiryNum = parseInt(expiresAt, 10);
      if (expiryNum > Date.now()) {
        setIsAuthenticated(true);
        setSessionExpiry(expiryNum);
        setUsername(storedUsername);
        if (isDefault) {
          setForcePasswordChange(true);
        }
      } else {
        sessionStorage.clear();
      }
    }
  }, []);

  // Cooldown rate-limiting timer countdown
  useEffect(() => {
    if (cooldownTime <= 0) return;
    const timer = setInterval(() => {
      setCooldownTime((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldownTime]);

  // Handle active session timeout countdown
  useEffect(() => {
    if (!isAuthenticated || !sessionExpiry) {
      setSecondsRemaining(null);
      return;
    }

    const interval = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((sessionExpiry - Date.now()) / 1000));
      setSecondsRemaining(remaining);

      if (remaining <= 0) {
        handleLogout();
        triggerStatus(
          "error",
          "Your session has expired due to 30 minutes of inactivity. Please sign in again."
        );
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [isAuthenticated, sessionExpiry]);

  const getAuthHeaders = () => {
    const token = sessionStorage.getItem("splint_admin_token");
    return {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };
  };

  const refreshSecurityLogs = () => {
    const token = sessionStorage.getItem("splint_admin_token");
    if (!token) return;
    fetch("/api/admin/security-logs", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => {
        if (res.ok) return res.json();
      })
      .then((data) => {
        if (data) {
          setSecurityLogs(data.logs || []);
          setActiveSessionsCount(data.activeSessionsCount || 1);
        }
      })
      .catch((err) => console.warn("Could not load security records:", err));
  };

  // Fetch all backend dynamic configurations
  useEffect(() => {
    if (!isAuthenticated) return;
    const token = sessionStorage.getItem("splint_admin_token");
    if (!token) return;

    const headers = {
      Authorization: `Bearer ${token}`,
    };

    fetch("/api/slides")
      .then((res) => {
        if (res.status === 401) {
          handleLogout();
          return;
        }
        return res.json();
      })
      .then((data) => {
        if (data) setSlides(data);
      })
      .catch((err) => console.error("Error loading slides in admin panel:", err));

    fetch("/api/products")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setProducts(data);
      })
      .catch((err) => console.error("Error loading products in admin panel:", err));

    fetch("/api/header-config")
      .then((res) => res.json())
      .then((data) => setHeaderConfig(data))
      .catch((err) => console.error("Error loading header config in admin panel:", err));

    fetch("/api/news")
      .then((res) => res.json())
      .then((data) => setNews(data))
      .catch((err) => console.error("Error loading news in admin panel:", err));

    fetch("/api/gallery")
      .then((res) => res.json())
      .then((data) => setGallery(data))
      .catch((err) => console.error("Error loading gallery in admin panel:", err));

    fetch("/api/admin/security-logs", { headers })
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Failed to fetch logs");
      })
      .then((data) => {
        setSecurityLogs(data.logs || []);
        setActiveSessionsCount(data.activeSessionsCount || 1);
      })
      .catch((err) => console.warn("Could not load security records:", err));
  }, [isAuthenticated]);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cooldownTime > 0) return;

    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, passcode }),
      });
      const data = await res.json();

      if (!res.ok) {
        if (res.status === 429) {
          setCooldownTime(60);
        }
        throw new Error(data.error || "Login failed");
      }

      sessionStorage.setItem("splint_admin_token", data.token);
      sessionStorage.setItem("splint_admin_expires", data.expiresAt.toString());
      sessionStorage.setItem("splint_admin_username", data.username);

      if (data.isDefaultPasscode) {
        sessionStorage.setItem("splint_admin_is_default", "true");
        setForcePasswordChange(true);
      } else {
        sessionStorage.removeItem("splint_admin_is_default");
        setForcePasswordChange(false);
      }

      setIsAuthenticated(true);
      setSessionExpiry(data.expiresAt);
      setPasscode("");
      setLoginError("");
    } catch (err: any) {
      setLoginError(err.message || "An error occurred during authentication.");
    }
  };

  const handleLogout = async () => {
    const token = sessionStorage.getItem("splint_admin_token");
    if (token) {
      try {
        await fetch("/api/admin/logout", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
      } catch (e) {
        console.warn("Logout request failed:", e);
      }
    }
    setIsAuthenticated(false);
    setSessionExpiry(null);
    setSecondsRemaining(null);
    sessionStorage.clear();
  };

  const handlePasscodeChangeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordForm.newPasscode !== passwordForm.confirmNewPasscode) {
      triggerStatus("error", "New passcode and confirmation do not match.");
      return;
    }
    if (passwordForm.newPasscode.length < 4) {
      triggerStatus("error", "New passcode must be at least 4 characters long.");
      return;
    }
    setIsSaving(true);
    try {
      const res = await fetch("/api/admin/change-passcode", {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({
          currentPasscode: passwordForm.currentPasscode,
          newPasscode: passwordForm.newPasscode,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update passcode");

      triggerStatus(
        "success",
        "Administrative security passcode changed and written to backend disk successfully."
      );
      setPasswordForm({ currentPasscode: "", newPasscode: "", confirmNewPasscode: "" });
      refreshSecurityLogs();
    } catch (err: any) {
      triggerStatus("error", err.message || "Failed to change passcode.");
    } finally {
      setIsSaving(false);
    }
  };

  const triggerStatus = (type: "success" | "error", text: string) => {
    setStatusMessage({ type, text });
    setTimeout(() => setStatusMessage(null), 5000);
  };

  // --- SLIDE CRUD HANDLERS ---
  const handleSaveSlidesBackend = async (updatedSlides: CarouselSlide[]) => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/slides", {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ slides: updatedSlides }),
      });
      if (!res.ok) {
        if (res.status === 401) {
          handleLogout();
          throw new Error("Session expired. Please log in again.");
        }
        throw new Error("Failed to save slides to server");
      }
      const data = await res.json();
      setSlides(data.slides);
      triggerStatus("success", "Hero slides synchronized successfully with backend disk storage.");
      refreshSecurityLogs();
    } catch (err: any) {
      triggerStatus("error", err.message || "Failed to update slides.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleSlideFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!slideForm.title || !slideForm.imageUrl || !slideForm.subtitle) {
      triggerStatus("error", "Please fill in slide Title, Subtitle, and Image URL.");
      return;
    }

    let updatedList = [...slides];
    if (editingSlideId) {
      updatedList = updatedList.map((s) =>
        s.id === editingSlideId
          ? ({ ...(s as CarouselSlide), ...slideForm, id: editingSlideId } as CarouselSlide)
          : s
      );
      setEditingSlideId(null);
    } else {
      const newSlide: CarouselSlide = {
        id: `slide-${Date.now()}`,
        title: slideForm.title.toUpperCase(),
        subtitle: slideForm.subtitle,
        imageUrl: slideForm.imageUrl,
        ctaText: (slideForm.ctaText || "EXPLORE OUR SERVICES").toUpperCase(),
        ctaPage: (slideForm.ctaPage || "services") as Page,
      };
      updatedList.push(newSlide);
    }

    setSlideForm({
      title: "",
      subtitle: "",
      imageUrl: "",
      ctaText: "",
      ctaPage: "services",
    });
    handleSaveSlidesBackend(updatedList);
  };

  const handleEditSlideInit = (slide: CarouselSlide) => {
    setEditingSlideId(slide.id);
    setSlideForm(slide);
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  const handleConfirmDelete = () => {
    if (!pendingDelete) return;
    const { type, id } = pendingDelete;
    setPendingDelete(null);

    if (type === "slide") {
      handleSaveSlidesBackend(slides.filter((s) => s.id !== id));
    } else if (type === "product") {
      handleSaveProductsBackend(products.filter((p) => p.id !== id));
    } else if (type === "gallery") {
      handleSaveGalleryBackend(gallery.filter((item) => item.id !== id));
    } else if (type === "news") {
      handleSaveNewsBackend(news.filter((post) => post.id !== id));
    }
  };

  const handleMoveSlide = (idx: number, direction: "up" | "down") => {
    const updated = [...slides];
    const targetIdx = direction === "up" ? idx - 1 : idx + 1;
    if (targetIdx < 0 || targetIdx >= updated.length) return;

    const temp = updated[idx];
    updated[idx] = updated[targetIdx];
    updated[targetIdx] = temp;

    handleSaveSlidesBackend(updated);
  };

  // --- PRODUCTS & EQUIPMENT CRUD HANDLERS ---
  const handleSaveProductsBackend = async (updatedProducts: ProductItem[]) => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ products: updatedProducts }),
      });
      if (!res.ok) {
        if (res.status === 401) {
          handleLogout();
          throw new Error("Session expired. Please log in again.");
        }
        throw new Error("Failed to save products catalogue to server");
      }
      const data = await res.json();
      setProducts(data.products);
      triggerStatus(
        "success",
        "Products & Equipment catalogue updated and persisted to server storage."
      );
      refreshSecurityLogs();
    } catch (err: any) {
      triggerStatus("error", err.message || "Failed to update products.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleProductFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!productForm.name || !productForm.summary || !productForm.imageUrl) {
      triggerStatus("error", "Please fill in Product Name, Summary, and Image URL.");
      return;
    }

    const highlightsArray = productHighlightsText
      .split(",")
      .map((h) => h.trim())
      .filter((h) => h.length > 0);

    let updatedList = [...products];
    if (editingProductId) {
      updatedList = updatedList.map((prod) =>
        prod.id === editingProductId
          ? ({
              ...prod,
              ...productForm,
              highlights: highlightsArray.length > 0 ? highlightsArray : prod.highlights,
              id: editingProductId,
            } as ProductItem)
          : prod
      );
      setEditingProductId(null);
    } else {
      const newProduct: ProductItem = {
        id: `prod-${Date.now()}`,
        name: productForm.name,
        category: (productForm.category || "Computers & Laptops") as ProductCategory,
        mode: (productForm.mode || "Sales & Hire") as "Sales" | "Hire" | "Sales & Hire",
        summary: productForm.summary,
        highlights: highlightsArray,
        imageUrl: productForm.imageUrl,
      };
      updatedList.unshift(newProduct);
    }

    setProductForm({
      name: "",
      category: "Computers & Laptops",
      mode: "Sales & Hire",
      summary: "",
      highlights: [],
      imageUrl: "",
    });
    setProductHighlightsText("");
    handleSaveProductsBackend(updatedList);
  };

  const handleEditProductInit = (prod: ProductItem) => {
    setEditingProductId(prod.id);
    setProductForm(prod);
    setProductHighlightsText(prod.highlights ? prod.highlights.join(", ") : "");
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  // --- GENERAL INFO HANDLER ---
  const handleSaveInfoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const res = await fetch("/api/header-config", {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ headerConfig }),
      });
      if (!res.ok) {
        if (res.status === 401) {
          handleLogout();
          throw new Error("Session expired. Please log in again.");
        }
        throw new Error("Failed to save header configuration");
      }
      const data = await res.json();
      setHeaderConfig(data.headerConfig);
      triggerStatus("success", "SPLINT MEDIA contacts and brand details updated successfully.");
      refreshSecurityLogs();
    } catch (err: any) {
      triggerStatus("error", err.message || "Failed to update configuration.");
    } finally {
      setIsSaving(false);
    }
  };

  // --- PORTFOLIO / GALLERY CRUD HANDLERS ---
  const handleSaveGalleryBackend = async (updatedGallery: GalleryItem[]) => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/gallery", {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ gallery: updatedGallery }),
      });
      if (!res.ok) {
        if (res.status === 401) {
          handleLogout();
          throw new Error("Session expired. Please log in again.");
        }
        throw new Error("Failed to save portfolio to database file");
      }
      const data = await res.json();
      setGallery(data.gallery);
      triggerStatus("success", "Portfolio project showcase updated and saved successfully.");
      refreshSecurityLogs();
    } catch (err: any) {
      triggerStatus("error", err.message || "Failed to sync portfolio.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleGalleryFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!galleryForm.title || !galleryForm.imageUrl || !galleryForm.description) {
      triggerStatus("error", "Please provide a Project Title, Description, and Image URL.");
      return;
    }

    let updatedList = [...gallery];
    if (editingGalleryId) {
      updatedList = updatedList.map((item) =>
        item.id === editingGalleryId
          ? ({ ...item, ...galleryForm, id: editingGalleryId } as GalleryItem)
          : item
      );
      setEditingGalleryId(null);
    } else {
      const newItem: GalleryItem = {
        id: `p-${Date.now()}`,
        title: galleryForm.title,
        category: (galleryForm.category || "music-production") as string,
        description: galleryForm.description,
        clientOrVenue: galleryForm.clientOrVenue || "",
        imageUrl: galleryForm.imageUrl,
      };
      updatedList.unshift(newItem);
    }

    setGalleryForm({
      title: "",
      category: "music-production",
      description: "",
      clientOrVenue: "",
      imageUrl: "",
    });
    handleSaveGalleryBackend(updatedList);
  };

  const handleEditGalleryInit = (item: GalleryItem) => {
    setEditingGalleryId(item.id);
    setGalleryForm(item);
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  // --- NEWS CRUD HANDLERS ---
  const handleSaveNewsBackend = async (updatedNews: NewsPost[]) => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/news", {
        method: "POST",
        headers: getAuthHeaders(),
        body: JSON.stringify({ news: updatedNews }),
      });
      if (!res.ok) {
        if (res.status === 401) {
          handleLogout();
          throw new Error("Session expired. Please log in again.");
        }
        throw new Error("Failed to save news to server storage file");
      }
      const data = await res.json();
      setNews(data.news);
      triggerStatus("success", "News & Showcases database synchronized successfully.");
      refreshSecurityLogs();
    } catch (err: any) {
      triggerStatus("error", err.message || "Failed to update news posts.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleNewsFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsForm.title || !newsForm.summary || !newsForm.content || !newsForm.imageUrl) {
      triggerStatus(
        "error",
        "Please fill in the Article Title, Cover Image, Summary, and Full Article Content."
      );
      return;
    }

    const tagsArray = newsTagsString
      .split(",")
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    let updatedList = [...news];
    if (editingNewsId) {
      updatedList = updatedList.map((post) =>
        post.id === editingNewsId
          ? ({
              ...post,
              ...newsForm,
              tags: tagsArray,
              id: editingNewsId,
              date: newsForm.date || post.date,
            } as NewsPost)
          : post
      );
      setEditingNewsId(null);
    } else {
      const dateOptions: Intl.DateTimeFormatOptions = {
        year: "numeric",
        month: "long",
        day: "numeric",
      };
      const todayString = new Date().toLocaleDateString("en-US", dateOptions);

      const newPost: NewsPost = {
        id: `news-${Date.now()}`,
        title: newsForm.title,
        date: todayString,
        category: (newsForm.category || "News") as any,
        summary: newsForm.summary,
        content: newsForm.content,
        imageUrl: newsForm.imageUrl,
        tags: tagsArray,
      };
      updatedList.unshift(newPost);
    }

    setNewsForm({
      title: "",
      category: "News",
      summary: "",
      content: "",
      imageUrl: "",
      tags: [],
    });
    setNewsTagsString("");
    handleSaveNewsBackend(updatedList);
  };

  const handleEditNewsInit = (post: NewsPost) => {
    setEditingNewsId(post.id);
    setNewsForm(post);
    setNewsTagsString(post.tags ? post.tags.join(", ") : "");
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  // Render Login Panel
  if (!isAuthenticated) {
    return (
      <div className="w-full page-enter py-20 bg-[#111722] flex items-center justify-center min-h-[75vh] px-4">
        <div className="max-w-md w-full bg-[#080B10] border border-[#168BFF]/40 rounded-xl p-8 shadow-2xl text-left relative overflow-hidden">
          {cooldownTime > 0 && (
            <div className="absolute inset-0 bg-[#080B10]/95 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center z-50 animate-fade-in">
              <ShieldAlert size={48} className="text-red-500 animate-bounce mb-4" />
              <h3 className="font-sans font-bold text-lg text-white uppercase tracking-wider mb-2">
                Security Lockout Active
              </h3>
              <p className="text-xs text-[#E8EDF4]/75 max-w-xs leading-relaxed mb-6">
                Too many consecutive failed administrative authentication attempts have triggered an automated security block.
              </p>
              <div className="bg-[#111722] border border-red-500/30 px-6 py-3 rounded-lg font-mono text-[#39A1FF] font-bold">
                Retry available in: <span className="text-white text-lg">{cooldownTime}s</span>
              </div>
            </div>
          )}

          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
            <div className="p-3 bg-[#168BFF]/15 text-[#39A1FF] rounded-lg">
              <Lock size={24} />
            </div>
            <div>
              <h1 className="font-sans font-bold text-lg text-white uppercase tracking-wider flex items-center gap-2">
                <span>SECURE CMS ACCESS</span>
                <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded tracking-widest uppercase">
                  SSL
                </span>
              </h1>
              <p className="text-[11px] text-[#E8EDF4]/60 uppercase tracking-widest font-semibold mt-0.5">
                SPLINT MEDIA Portal
              </p>
            </div>
          </div>

          <p className="text-xs text-[#E8EDF4]/75 leading-relaxed mb-6 font-light">
            Access to this portal requires validated administrator credentials. All session activity is recorded inside the security logs.
          </p>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1.5">
                Staff Username
              </label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. admin"
                className="w-full bg-[#111722] border border-white/15 focus:border-[#168BFF] text-white text-xs px-4 py-3 rounded-lg focus:outline-none placeholder-white/35 font-mono"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1.5">
                Administrative Security Passcode
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter secure passcode..."
                  className="w-full bg-[#111722] border border-white/15 focus:border-[#168BFF] text-white text-xs px-4 py-3 rounded-lg focus:outline-none pr-10 placeholder-white/35 font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-white/50 hover:text-white cursor-pointer"
                  title={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {loginError && (
              <div className="flex items-start gap-2 text-[11px] text-red-400 bg-red-950/20 border border-red-900/35 p-3 rounded">
                <AlertCircle size={14} className="flex-shrink-0 mt-0.5 animate-pulse" />
                <span>{loginError}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[#168BFF] hover:bg-[#39A1FF] text-white font-bold text-xs uppercase tracking-widest py-3.5 transition-all duration-300 shadow-lg cursor-pointer flex items-center justify-center gap-2 rounded-lg"
            >
              <ShieldCheck size={14} />
              <span>Authenticate Session</span>
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full page-enter bg-[#111722] min-h-screen">
      {/* Inline Delete Confirmation Banner Modal */}
      {pendingDelete && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4">
          <div className="max-w-sm w-full bg-[#080B10] border border-[#168BFF]/50 rounded-xl p-6 shadow-2xl space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider">
              Confirm Removal
            </h3>
            <p className="text-xs text-[#E8EDF4]/80 leading-relaxed">
              Are you sure you want to remove this {pendingDelete.type} entry? This change is saved directly to the backend store.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white/80 hover:text-white border border-white/15 rounded cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-red-600 hover:bg-red-500 text-white rounded cursor-pointer"
              >
                Delete Entry
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Admin Header */}
      <section className="bg-[#080B10] border-b border-white/10 py-10 px-4 md:px-8 text-left relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#168BFF]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6 z-10 relative">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[#39A1FF] font-bold uppercase tracking-widest text-[10px] bg-[#168BFF]/15 px-2.5 py-0.5 border border-[#168BFF]/30">
                Authorized Mode
              </span>
              <span className="text-emerald-400 font-bold uppercase tracking-widest text-[10px] bg-emerald-500/10 px-2.5 py-0.5 border border-emerald-500/25">
                ● Connected to server disk
              </span>
            </div>
            <h1 className="font-sans font-bold text-2xl sm:text-3xl text-white tracking-tight leading-none uppercase">
              SPLINT MEDIA CONTENT MANAGER (CMS)
            </h1>
            <p className="text-xs text-[#E8EDF4]/65 font-light mt-1 max-w-2xl">
              Manage hero slides, equipment & product catalogue items, company contact settings, portfolio showcases, and news posts.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {secondsRemaining !== null && (
              <div className="flex items-center gap-2 bg-[#111722] border border-white/15 px-3.5 py-2 rounded text-[11px] text-white/80 font-mono">
                <Clock size={12} className="text-[#39A1FF] animate-pulse" />
                <span>
                  Session Expiry: {Math.floor(secondsRemaining / 60)}:
                  {(secondsRemaining % 60).toString().padStart(2, "0")}
                </span>
              </div>
            )}
            <button
              onClick={() => {
                setCurrentPage("home");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="px-4 py-2.5 bg-white/5 border border-white/15 hover:border-[#168BFF] hover:text-[#39A1FF] text-white text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
            >
              Back to Live Site
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2.5 bg-red-950/40 border border-red-900/30 hover:bg-red-900/30 text-red-200 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5"
            >
              <LogOut size={12} />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main CMS Layout */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-10">
        {statusMessage && (
          <div
            className={`mb-8 p-4 rounded-lg flex items-start gap-3 border ${
              statusMessage.type === "success"
                ? "bg-emerald-950/30 border-emerald-500/30 text-emerald-200"
                : "bg-red-950/30 border-red-500/30 text-red-200"
            }`}
          >
            <CheckCircle className="flex-shrink-0 mt-0.5 text-[#39A1FF]" size={16} />
            <p className="text-xs leading-relaxed font-semibold">{statusMessage.text}</p>
          </div>
        )}

        {forcePasswordChange ? (
          <div className="max-w-md mx-auto bg-[#080B10] border border-[#168BFF] p-8 rounded-xl space-y-6 shadow-2xl">
            <div className="text-center space-y-2">
              <div className="mx-auto w-12 h-12 rounded-full bg-[#168BFF]/15 text-[#39A1FF] flex items-center justify-center">
                <ShieldAlert size={24} />
              </div>
              <h2 className="text-[#39A1FF] font-extrabold text-lg uppercase tracking-wider">
                First-time Login Security Requirement
              </h2>
              <p className="text-xs text-[#E8EDF4]/75 leading-relaxed font-light">
                For administrative safety, please replace the default administrative security passcode (
                <code className="bg-black/40 px-1 py-0.5 rounded text-[#39A1FF]">splint2026</code>) with a custom passcode before accessing the CMS portal.
              </p>
            </div>

            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (passwordForm.newPasscode !== passwordForm.confirmNewPasscode) {
                  triggerStatus("error", "New passcode and confirmation do not match.");
                  return;
                }
                if (passwordForm.newPasscode.length < 4) {
                  triggerStatus("error", "New passcode must be at least 4 characters long.");
                  return;
                }
                if (passwordForm.newPasscode === "splint2026") {
                  triggerStatus(
                    "error",
                    "You cannot reuse the default passcode. Please specify a new secure one."
                  );
                  return;
                }
                setIsSaving(true);
                try {
                  const res = await fetch("/api/admin/change-passcode", {
                    method: "POST",
                    headers: getAuthHeaders(),
                    body: JSON.stringify({
                      currentPasscode: passwordForm.currentPasscode,
                      newPasscode: passwordForm.newPasscode,
                    }),
                  });
                  const data = await res.json();
                  if (!res.ok) throw new Error(data.error || "Failed to update passcode");

                  triggerStatus(
                    "success",
                    "Passcode updated successfully! You can now access the CMS portal."
                  );
                  setPasswordForm({ currentPasscode: "", newPasscode: "", confirmNewPasscode: "" });
                  sessionStorage.removeItem("splint_admin_is_default");
                  setForcePasswordChange(false);
                  refreshSecurityLogs();
                } catch (err: any) {
                  triggerStatus("error", err.message || "Failed to change passcode.");
                } finally {
                  setIsSaving(false);
                }
              }}
              className="space-y-4 text-left"
            >
              <div>
                <label className="block text-[10px] font-bold text-white/60 uppercase tracking-widest mb-1">
                  Current Default Passcode
                </label>
                <input
                  type="password"
                  required
                  value={passwordForm.currentPasscode}
                  onChange={(e) =>
                    setPasswordForm({ ...passwordForm, currentPasscode: e.target.value })
                  }
                  placeholder="e.g. splint2026"
                  className="w-full bg-[#111722] border border-white/15 text-xs px-3 py-3 rounded-lg focus:border-[#168BFF] focus:outline-none text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-white/60 uppercase tracking-widest mb-1">
                  New Custom Passcode
                </label>
                <input
                  type="password"
                  required
                  value={passwordForm.newPasscode}
                  onChange={(e) =>
                    setPasswordForm({ ...passwordForm, newPasscode: e.target.value })
                  }
                  placeholder="Choose at least 4 characters..."
                  className="w-full bg-[#111722] border border-white/15 text-xs px-3 py-3 rounded-lg focus:border-[#168BFF] focus:outline-none text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-white/60 uppercase tracking-widest mb-1">
                  Confirm New Passcode
                </label>
                <input
                  type="password"
                  required
                  value={passwordForm.confirmNewPasscode}
                  onChange={(e) =>
                    setPasswordForm({ ...passwordForm, confirmNewPasscode: e.target.value })
                  }
                  placeholder="Verify new passcode..."
                  className="w-full bg-[#111722] border border-white/15 text-xs px-3 py-3 rounded-lg focus:border-[#168BFF] focus:outline-none text-white font-mono"
                />
              </div>

              <button
                type="submit"
                disabled={isSaving}
                className="w-full py-3 bg-[#168BFF] hover:bg-[#39A1FF] text-white font-bold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-1.5 cursor-pointer mt-6 rounded-lg"
              >
                <Save size={14} />
                <span>{isSaving ? "SAVING NEW PASSCODE..." : "UPDATE & ACTIVATE CMS"}</span>
              </button>
            </form>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Side Menu Tab Controls */}
            <div className="w-full lg:w-64 flex-shrink-0 flex flex-row lg:flex-col gap-1 overflow-x-auto bg-[#080B10] border border-white/10 p-2 rounded-xl lg:overflow-x-visible">
              {[
                { id: "slides", label: "Hero Carousel Slides", icon: Layout },
                { id: "products", label: "Products & Equipment", icon: Package },
                { id: "info", label: "Contact & Brand Info", icon: Phone },
                { id: "gallery", label: "Portfolio Projects", icon: ImageIcon },
                { id: "news", label: "News & Showcases", icon: FileText },
                { id: "security", label: "Security & Portal Logs", icon: ShieldAlert },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-wider text-left transition-all rounded-lg cursor-pointer flex-shrink-0 lg:flex-shrink-1 ${
                      activeTab === tab.id
                        ? "bg-[#168BFF] text-white shadow-md"
                        : "text-[#E8EDF4]/70 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <Icon size={14} className="flex-shrink-0" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* CMS Workspace Panel */}
            <div className="flex-grow bg-[#080B10] border border-white/10 p-6 sm:p-8 rounded-xl text-left relative min-h-[500px]">
              {isSaving && (
                <div className="absolute inset-0 bg-[#080B10]/70 backdrop-blur-xs flex items-center justify-center z-40 rounded-xl">
                  <div className="flex flex-col items-center gap-3 text-[#39A1FF]">
                    <RefreshCw className="animate-spin" size={32} />
                    <p className="text-xs uppercase tracking-widest font-bold">
                      Synchronizing disk storage...
                    </p>
                  </div>
                </div>
              )}

              {/* TAB 1: HERO CAROUSEL SLIDES */}
              {activeTab === "slides" && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-[#39A1FF] font-bold text-lg uppercase tracking-wide flex items-center gap-2">
                      <span>Hero Slides Manager</span>
                      <span className="text-[10px] text-white/40 normal-case font-light">
                        ({slides.length} slides loaded)
                      </span>
                    </h2>
                    <p className="text-[11px] text-[#E8EDF4]/60 font-light mt-1">
                      Slides rotate on the home page hero carousel. Each slide contains a background visual, headline, supporting narrative, and CTA link.
                    </p>
                  </div>

                  <form
                    onSubmit={handleSlideFormSubmit}
                    className="bg-[#111722] border border-white/10 p-6 rounded-lg space-y-4"
                  >
                    <h3 className="text-xs font-bold uppercase tracking-widest text-white border-b border-white/10 pb-2">
                      {editingSlideId ? "Edit Existing Slide" : "Add New Hero Slide"}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Slide Heading / Title (All Caps)
                        </label>
                        <input
                          type="text"
                          value={slideForm.title || ""}
                          onChange={(e) => setSlideForm({ ...slideForm, title: e.target.value })}
                          placeholder="e.g. TECHNOLOGY MEETS CREATIVITY."
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          CTA Button Label
                        </label>
                        <input
                          type="text"
                          value={slideForm.ctaText || ""}
                          onChange={(e) => setSlideForm({ ...slideForm, ctaText: e.target.value })}
                          placeholder="e.g. EXPLORE OUR SERVICES"
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                        Supporting Subtitle
                      </label>
                      <textarea
                        value={slideForm.subtitle || ""}
                        onChange={(e) => setSlideForm({ ...slideForm, subtitle: e.target.value })}
                        placeholder="Brief summary of the division, capability, or showcase..."
                        rows={2}
                        className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-light"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Slide Image URL
                        </label>
                        <div className="space-y-2">
                          <input
                            type="text"
                            value={slideForm.imageUrl || ""}
                            onChange={(e) =>
                              setSlideForm({ ...slideForm, imageUrl: e.target.value })
                            }
                            placeholder="/src/assets/images/splint_studio_console_1795982222700.jpg"
                            className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-mono"
                          />
                          <div className="relative border border-dashed border-white/20 hover:border-[#168BFF] rounded p-2 text-center transition-colors cursor-pointer flex items-center justify-center gap-2">
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleImageLocalUpload(e, "slide")}
                              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                            />
                            <span className="text-[10px] text-white/70">
                              {isUploadingImage === "slide"
                                ? "Uploading..."
                                : "Choose Local File to Upload"}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Button Target Page
                        </label>
                        <select
                          value={slideForm.ctaPage || "services"}
                          onChange={(e) =>
                            setSlideForm({ ...slideForm, ctaPage: e.target.value as any })
                          }
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-semibold"
                        >
                          <option value="services">Services & Business Divisions</option>
                          <option value="products">Products, Equipment Sales & Hire</option>
                          <option value="portfolio">Our Portfolio</option>
                          <option value="about">About SPLINT MEDIA</option>
                          <option value="news">News & Showcases</option>
                          <option value="contact">Contact / Get a Quote</option>
                          <option value="faq">FAQ</option>
                        </select>
                      </div>
                    </div>

                    <div className="border border-white/10 rounded p-3 bg-black/20">
                      <span className="text-[9px] font-bold text-[#39A1FF] uppercase tracking-widest mb-2 flex items-center gap-1">
                        <HelpCircle size={10} />
                        <span>Quick Media Assets: Select a SPLINT MEDIA studio/production asset:</span>
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {SPLINT_IMAGE_SUGGESTIONS.map((img, i) => (
                          <button
                            type="button"
                            key={i}
                            onClick={() => setSlideForm({ ...slideForm, imageUrl: img.url })}
                            className="bg-[#080B10] hover:bg-[#168BFF] hover:text-white text-[9px] text-white border border-white/15 px-2 py-1 select-none font-semibold transition-colors cursor-pointer"
                          >
                            {img.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-white/10 justify-end">
                      {editingSlideId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingSlideId(null);
                            setSlideForm({
                              title: "",
                              subtitle: "",
                              imageUrl: "",
                              ctaText: "",
                              ctaPage: "services",
                            });
                          }}
                          className="px-4 py-2 bg-transparent text-white hover:bg-white/5 border border-white/15 text-xs font-semibold uppercase tracking-wider cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        type="submit"
                        className="px-6 py-2 bg-[#168BFF] hover:bg-[#39A1FF] text-white font-bold text-xs uppercase tracking-widest transition-colors flex items-center gap-1.5 cursor-pointer rounded"
                      >
                        <Save size={12} />
                        <span>{editingSlideId ? "Update Slide" : "Add Slide"}</span>
                      </button>
                    </div>
                  </form>

                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[#39A1FF]">
                      Active Slide Lineup
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {slides.map((slide, index) => (
                        <div
                          key={slide.id}
                          className="bg-[#111722] border border-white/10 rounded overflow-hidden flex flex-col justify-between"
                        >
                          <div className="relative h-28 bg-black/30 overflow-hidden">
                            <img
                              src={slide.imageUrl}
                              alt={slide.title}
                              className="w-full h-full object-cover filter brightness-[0.75] select-none pointer-events-none"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute top-2 left-2 bg-[#080B10]/95 border border-[#168BFF]/40 text-[#39A1FF] font-mono text-[9px] px-2 py-0.5 rounded">
                              Pos: {index + 1}
                            </div>
                            <div className="absolute bottom-2 left-3 right-3 text-left">
                              <span className="text-[#39A1FF] text-[8px] uppercase tracking-wider block font-semibold">
                                CTA: {slide.ctaPage}
                              </span>
                              <h4 className="font-sans font-bold text-xs text-white uppercase line-clamp-1 leading-tight">
                                {slide.title}
                              </h4>
                            </div>
                          </div>

                          <div className="p-3 flex items-center justify-between gap-1 border-t border-white/10 bg-[#080B10]">
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleMoveSlide(index, "up")}
                                disabled={index === 0}
                                className="p-1.5 border border-white/10 text-white/60 hover:text-[#39A1FF] hover:border-[#168BFF] rounded disabled:opacity-20 cursor-pointer"
                                title="Move Up"
                              >
                                <ArrowUp size={12} />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleMoveSlide(index, "down")}
                                disabled={index === slides.length - 1}
                                className="p-1.5 border border-white/10 text-white/60 hover:text-[#39A1FF] hover:border-[#168BFF] rounded disabled:opacity-20 cursor-pointer"
                                title="Move Down"
                              >
                                <ArrowDown size={12} />
                              </button>
                            </div>

                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => handleEditSlideInit(slide)}
                                className="p-1.5 border border-white/10 text-emerald-400 hover:bg-emerald-500/10 hover:border-emerald-500 rounded flex items-center gap-1 text-[10px] uppercase font-bold cursor-pointer"
                              >
                                <Edit3 size={12} />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => setPendingDelete({ type: "slide", id: slide.id })}
                                className="p-1.5 border border-white/10 text-red-400 hover:bg-red-500/10 hover:border-red-500 rounded flex items-center gap-1 text-[10px] uppercase font-bold cursor-pointer"
                              >
                                <Trash2 size={12} />
                                <span>Delete</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 2: PRODUCTS & EQUIPMENT CATALOGUE MANAGER */}
              {activeTab === "products" && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-[#39A1FF] font-bold text-lg uppercase tracking-wide flex items-center gap-2">
                      <span>Products & Equipment Catalogue</span>
                      <span className="text-[10px] text-white/40 normal-case font-light">
                        ({products.length} listings configured)
                      </span>
                    </h2>
                    <p className="text-[11px] text-[#E8EDF4]/60 font-light mt-1">
                      Manage equipment available for Sales, Hire, or Sales & Hire across all 10 SPLINT MEDIA product categories. Pricing and live availability remain quote-based.
                    </p>
                  </div>

                  <form
                    onSubmit={handleProductFormSubmit}
                    className="bg-[#111722] border border-white/10 p-6 rounded-lg space-y-4"
                  >
                    <h3 className="text-xs font-bold uppercase tracking-widest text-white border-b border-white/10 pb-2">
                      {editingProductId ? "Edit Product Listing" : "Add Product / Equipment Item"}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Equipment / Product Name
                        </label>
                        <input
                          type="text"
                          value={productForm.name || ""}
                          onChange={(e) => setProductForm({ ...productForm, name: e.target.value })}
                          placeholder="e.g. Digital Mixing Console Package"
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Product Category
                        </label>
                        <select
                          value={productForm.category || "Computers & Laptops"}
                          onChange={(e) =>
                            setProductForm({
                              ...productForm,
                              category: e.target.value as ProductCategory,
                            })
                          }
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-semibold"
                        >
                          {PRODUCT_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Service Mode
                        </label>
                        <select
                          value={productForm.mode || "Sales & Hire"}
                          onChange={(e) =>
                            setProductForm({
                              ...productForm,
                              mode: e.target.value as "Sales" | "Hire" | "Sales & Hire",
                            })
                          }
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-semibold"
                        >
                          <option value="Sales">Sales</option>
                          <option value="Hire">Hire</option>
                          <option value="Sales & Hire">Sales & Hire</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                        Summary Description
                      </label>
                      <textarea
                        value={productForm.summary || ""}
                        onChange={(e) => setProductForm({ ...productForm, summary: e.target.value })}
                        placeholder="Describe technical specifications or ideal applications..."
                        rows={2}
                        className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-light"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Key Highlights (Comma-separated)
                        </label>
                        <input
                          type="text"
                          value={productHighlightsText}
                          onChange={(e) => setProductHighlightsText(e.target.value)}
                          placeholder="e.g. Digital stagebox ready, Onboard DSP, Quote on request"
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Product Image URL
                        </label>
                        <div className="space-y-2">
                          <input
                            type="text"
                            value={productForm.imageUrl || ""}
                            onChange={(e) =>
                              setProductForm({ ...productForm, imageUrl: e.target.value })
                            }
                            placeholder="/src/assets/images/splint_pro_audio_gear_1795982223983.jpg"
                            className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-mono"
                          />
                          <div className="relative border border-dashed border-white/20 hover:border-[#168BFF] rounded p-2 text-center transition-colors cursor-pointer flex items-center justify-center gap-2">
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleImageLocalUpload(e, "product")}
                              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                            />
                            <span className="text-[10px] text-white/70">
                              {isUploadingImage === "product"
                                ? "Uploading..."
                                : "Choose Local File to Upload"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="border border-white/10 rounded p-3 bg-black/20">
                      <span className="text-[9px] font-bold text-[#39A1FF] uppercase tracking-widest mb-2 flex items-center gap-1">
                        <HelpCircle size={10} />
                        <span>Quick Media Assets:</span>
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {SPLINT_IMAGE_SUGGESTIONS.map((img, i) => (
                          <button
                            type="button"
                            key={i}
                            onClick={() => setProductForm({ ...productForm, imageUrl: img.url })}
                            className="bg-[#080B10] hover:bg-[#168BFF] hover:text-white text-[9px] text-white border border-white/15 px-2 py-1 select-none font-semibold transition-colors cursor-pointer"
                          >
                            {img.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-white/10 justify-end">
                      {editingProductId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProductId(null);
                            setProductForm({
                              name: "",
                              category: "Computers & Laptops",
                              mode: "Sales & Hire",
                              summary: "",
                              highlights: [],
                              imageUrl: "",
                            });
                            setProductHighlightsText("");
                          }}
                          className="px-4 py-2 bg-transparent text-white hover:bg-white/5 border border-white/15 text-xs font-semibold uppercase tracking-wider cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        type="submit"
                        className="px-6 py-2 bg-[#168BFF] hover:bg-[#39A1FF] text-white font-bold text-xs uppercase tracking-widest transition-colors flex items-center gap-1.5 cursor-pointer rounded"
                      >
                        <Save size={12} />
                        <span>{editingProductId ? "Update Listing" : "Add Product"}</span>
                      </button>
                    </div>
                  </form>

                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[#39A1FF]">
                      Active Equipment & Product Listings
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {products.map((item) => (
                        <div
                          key={item.id}
                          className="bg-[#111722] border border-white/10 rounded p-4 flex items-center justify-between gap-4"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={item.imageUrl}
                              alt={item.name}
                              className="w-14 h-14 object-cover rounded border border-white/10 flex-shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-[9px] bg-[#168BFF]/15 text-[#39A1FF] px-2 py-0.5 rounded font-bold uppercase">
                                  {item.mode}
                                </span>
                                <span className="text-[9px] text-white/50 truncate">
                                  {item.category}
                                </span>
                              </div>
                              <h4 className="font-sans font-bold text-xs text-white mt-1 truncate">
                                {item.name}
                              </h4>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 flex-shrink-0">
                            <button
                              type="button"
                              onClick={() => handleEditProductInit(item)}
                              className="p-1.5 border border-white/10 text-emerald-400 hover:bg-emerald-500/10 rounded text-[10px] uppercase font-bold cursor-pointer"
                            >
                              <Edit3 size={12} />
                            </button>
                            <button
                              type="button"
                              onClick={() => setPendingDelete({ type: "product", id: item.id })}
                              className="p-1.5 border border-white/10 text-red-400 hover:bg-red-500/10 rounded text-[10px] uppercase font-bold cursor-pointer"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: GENERAL CONTACT & HEADER INFO */}
              {activeTab === "info" && (
                <form onSubmit={handleSaveInfoSubmit} className="space-y-8">
                  <div>
                    <h2 className="text-[#39A1FF] font-bold text-lg uppercase tracking-wide flex items-center gap-2">
                      <span>Contact & Brand Core Settings</span>
                    </h2>
                    <p className="text-[11px] text-[#E8EDF4]/60 font-light mt-1">
                      Update official phone numbers, WhatsApp enquiry link, email address, studio address, and social links shown across the site.
                    </p>
                  </div>

                  <div className="bg-[#111722] border border-white/10 p-6 rounded-lg space-y-6">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-white border-b border-white/10 pb-2">
                      Contact Details & Tagline Ribbon
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Top Bar Tagline Ribbon Text
                        </label>
                        <input
                          type="text"
                          value={headerConfig.admissionsOpen || ""}
                          onChange={(e) =>
                            setHeaderConfig({ ...headerConfig, admissionsOpen: e.target.value })
                          }
                          placeholder="e.g. WE CREATE. WE CONNECT. WE DELIVER."
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-semibold"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Official Telephone Number
                        </label>
                        <input
                          type="text"
                          value={headerConfig.tel || ""}
                          onChange={(e) => setHeaderConfig({ ...headerConfig, tel: e.target.value })}
                          placeholder="+254 000 000 000"
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Official Enquiry Email Address
                        </label>
                        <input
                          type="email"
                          value={headerConfig.email || ""}
                          onChange={(e) =>
                            setHeaderConfig({ ...headerConfig, email: e.target.value })
                          }
                          placeholder="info@splintmedia.example"
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          WhatsApp Enquiry Direct Link
                        </label>
                        <input
                          type="text"
                          value={headerConfig.whatsapp || ""}
                          onChange={(e) =>
                            setHeaderConfig({ ...headerConfig, whatsapp: e.target.value })
                          }
                          placeholder="https://wa.me/..."
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-mono"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                        Studio & Office Physical Address
                      </label>
                      <input
                        type="text"
                        value={headerConfig.address || ""}
                        onChange={(e) =>
                          setHeaderConfig({ ...headerConfig, address: e.target.value })
                        }
                        placeholder="Studio & Office Address"
                        className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white"
                      />
                    </div>

                    <h3 className="text-xs font-bold uppercase tracking-widest text-white border-b border-white/10 pt-4 pb-2">
                      Social Media Links
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Facebook Page URL
                        </label>
                        <input
                          type="text"
                          value={headerConfig.facebook || ""}
                          onChange={(e) =>
                            setHeaderConfig({ ...headerConfig, facebook: e.target.value })
                          }
                          placeholder="https://facebook.com/..."
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Instagram Account URL
                        </label>
                        <input
                          type="text"
                          value={headerConfig.instagram || ""}
                          onChange={(e) =>
                            setHeaderConfig({ ...headerConfig, instagram: e.target.value })
                          }
                          placeholder="https://instagram.com/..."
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          TikTok Profile URL
                        </label>
                        <input
                          type="text"
                          value={headerConfig.tiktok || ""}
                          onChange={(e) =>
                            setHeaderConfig({ ...headerConfig, tiktok: e.target.value })
                          }
                          placeholder="https://tiktok.com/..."
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-mono"
                        />
                      </div>
                    </div>

                    <h3 className="text-xs font-bold uppercase tracking-widest text-white border-b border-white/10 pt-4 pb-2">
                      Brand Identity & Header Text
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Primary Logo Text
                        </label>
                        <input
                          type="text"
                          value={headerConfig.logoText || ""}
                          onChange={(e) =>
                            setHeaderConfig({ ...headerConfig, logoText: e.target.value })
                          }
                          placeholder="SPLINT MEDIA"
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-bold"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Logo Subtitle Text
                        </label>
                        <input
                          type="text"
                          value={headerConfig.logoSubtitle || ""}
                          onChange={(e) =>
                            setHeaderConfig({ ...headerConfig, logoSubtitle: e.target.value })
                          }
                          placeholder="MEDIA, IT & ENTERTAINMENT SOLUTIONS"
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-semibold"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-end">
                    <button
                      type="submit"
                      className="px-8 py-3.5 bg-[#168BFF] hover:bg-[#39A1FF] text-white font-bold text-xs tracking-widest uppercase transition-colors duration-300 shadow-xl flex items-center gap-1.5 cursor-pointer rounded"
                    >
                      <Save size={14} />
                      <span>Synchronize Brand & Contact Settings</span>
                    </button>
                  </div>
                </form>
              )}

              {/* TAB 4: PORTFOLIO PROJECTS */}
              {activeTab === "gallery" && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-[#39A1FF] font-bold text-lg uppercase tracking-wide flex items-center gap-2">
                      <span>Portfolio & Project Showcase Manager</span>
                      <span className="text-[10px] text-white/40 normal-case font-light">
                        ({gallery.length} projects saved)
                      </span>
                    </h2>
                    <p className="text-[11px] text-[#E8EDF4]/60 font-light mt-1">
                      Publish studio production sessions, live sound deployments, permanent audio installations, livestreaming setups, and event productions.
                    </p>
                  </div>

                  <form
                    onSubmit={handleGalleryFormSubmit}
                    className="bg-[#111722] border border-white/10 p-6 rounded-lg space-y-4"
                  >
                    <h3 className="text-xs font-bold uppercase tracking-widest text-white border-b border-white/10 pb-2">
                      {editingGalleryId ? "Edit Portfolio Project" : "Add Portfolio Project"}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Project Title
                        </label>
                        <input
                          type="text"
                          value={galleryForm.title || ""}
                          onChange={(e) =>
                            setGalleryForm({ ...galleryForm, title: e.target.value })
                          }
                          placeholder="e.g. Live Multitrack Concert Recording"
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Portfolio Category
                        </label>
                        <select
                          value={galleryForm.category || "music-production"}
                          onChange={(e) =>
                            setGalleryForm({ ...galleryForm, category: e.target.value })
                          }
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-semibold"
                        >
                          {PORTFOLIO_CATEGORIES.map((cat) => (
                            <option key={cat.value} value={cat.value}>
                              {cat.label}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Project Scope / Venue Type (Optional)
                        </label>
                        <input
                          type="text"
                          value={galleryForm.clientOrVenue || ""}
                          onChange={(e) =>
                            setGalleryForm({ ...galleryForm, clientOrVenue: e.target.value })
                          }
                          placeholder="e.g. Auditorium / Studio Session"
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                        Project Description
                      </label>
                      <input
                        type="text"
                        value={galleryForm.description || ""}
                        onChange={(e) =>
                          setGalleryForm({ ...galleryForm, description: e.target.value })
                        }
                        placeholder="Describe the technical setup, production workflow, and outcome..."
                        className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-light"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                        Project Image URL
                      </label>
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={galleryForm.imageUrl || ""}
                          onChange={(e) =>
                            setGalleryForm({ ...galleryForm, imageUrl: e.target.value })
                          }
                          placeholder="/src/assets/images/splint_live_stage_1795982222716.jpg"
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-mono"
                        />
                        <div className="relative border border-dashed border-white/20 hover:border-[#168BFF] rounded p-2 text-center transition-colors cursor-pointer flex items-center justify-center gap-2">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => handleImageLocalUpload(e, "gallery")}
                            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                          />
                          <span className="text-[10px] text-white/70">
                            {isUploadingImage === "gallery"
                              ? "Uploading..."
                              : "Choose Local File to Upload"}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="border border-white/10 rounded p-3 bg-black/20">
                      <span className="text-[9px] font-bold text-[#39A1FF] uppercase tracking-widest mb-2 flex items-center gap-1">
                        <HelpCircle size={10} />
                        <span>Quick Media Assets:</span>
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {SPLINT_IMAGE_SUGGESTIONS.map((img, i) => (
                          <button
                            type="button"
                            key={i}
                            onClick={() => setGalleryForm({ ...galleryForm, imageUrl: img.url })}
                            className="bg-[#080B10] hover:bg-[#168BFF] hover:text-white text-[9px] text-white border border-white/15 px-2 py-1 select-none font-semibold transition-colors cursor-pointer"
                          >
                            {img.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-white/10 justify-end">
                      {editingGalleryId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingGalleryId(null);
                            setGalleryForm({
                              title: "",
                              category: "music-production",
                              description: "",
                              clientOrVenue: "",
                              imageUrl: "",
                            });
                          }}
                          className="px-4 py-2 bg-transparent text-white hover:bg-white/5 border border-white/15 text-xs font-semibold uppercase tracking-wider cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        type="submit"
                        className="px-6 py-2 bg-[#168BFF] hover:bg-[#39A1FF] text-white font-bold text-xs uppercase tracking-widest transition-colors flex items-center gap-1.5 cursor-pointer rounded"
                      >
                        <Save size={12} />
                        <span>{editingGalleryId ? "Update Project" : "Add to Portfolio"}</span>
                      </button>
                    </div>
                  </form>

                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[#39A1FF]">
                      Live Portfolio Entries
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {gallery.map((item) => (
                        <div
                          key={item.id}
                          className="bg-[#111722] border border-white/10 rounded overflow-hidden flex flex-col justify-between group"
                        >
                          <div className="relative aspect-square bg-black/20 overflow-hidden">
                            <img
                              src={item.imageUrl}
                              alt={item.title}
                              className="w-full h-full object-cover filter brightness-90"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute top-2 left-2 bg-[#080B10]/90 text-[#39A1FF] text-[8px] font-semibold uppercase px-2 py-0.5 rounded border border-[#168BFF]/30">
                              {item.category}
                            </div>
                          </div>
                          <div className="p-2 bg-[#080B10] flex flex-col gap-2">
                            <p className="text-[10px] text-white font-semibold truncate leading-tight">
                              {item.title}
                            </p>
                            <div className="flex items-center gap-1 mt-1 justify-end border-t border-white/10 pt-2">
                              <button
                                type="button"
                                onClick={() => handleEditGalleryInit(item)}
                                className="p-1 border border-white/10 text-emerald-400 hover:bg-emerald-500/10 hover:border-emerald-500 rounded text-[9px] uppercase font-bold cursor-pointer flex-1 py-1"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => setPendingDelete({ type: "gallery", id: item.id })}
                                className="p-1 border border-red-500/20 text-red-400 hover:bg-red-500/10 hover:border-red-500 rounded text-[9px] uppercase font-bold cursor-pointer flex-1 py-1"
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 5: NEWS & SHOWCASES */}
              {activeTab === "news" && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-[#39A1FF] font-bold text-lg uppercase tracking-wide flex items-center gap-2">
                      <span>News & Showcase Publisher</span>
                      <span className="text-[10px] text-white/40 normal-case font-light">
                        ({news.length} posts published)
                      </span>
                    </h2>
                    <p className="text-[11px] text-[#E8EDF4]/60 font-light mt-1">
                      Publish studio updates, new equipment arrivals, sound system installations, and live production spotlights.
                    </p>
                  </div>

                  <form
                    onSubmit={handleNewsFormSubmit}
                    className="bg-[#111722] border border-white/10 p-6 rounded-lg space-y-4"
                  >
                    <h3 className="text-xs font-bold uppercase tracking-widest text-white border-b border-white/10 pb-2">
                      {editingNewsId ? "Edit Existing Post" : "Draft & Publish Update"}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Headline / Title
                        </label>
                        <input
                          type="text"
                          value={newsForm.title || ""}
                          onChange={(e) => setNewsForm({ ...newsForm, title: e.target.value })}
                          placeholder="e.g. Digital Console & PA Lineup Expanded for Live Hire"
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Category
                        </label>
                        <select
                          value={newsForm.category || "News"}
                          onChange={(e) =>
                            setNewsForm({ ...newsForm, category: e.target.value as any })
                          }
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-semibold"
                        >
                          <option value="News">News</option>
                          <option value="Event">Event</option>
                          <option value="Announcement">Announcement</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                        Brief Summary (Shown on cards list)
                      </label>
                      <input
                        type="text"
                        value={newsForm.summary || ""}
                        onChange={(e) => setNewsForm({ ...newsForm, summary: e.target.value })}
                        placeholder="Short overview for the news feed card..."
                        className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-light"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Cover Image URL
                        </label>
                        <div className="space-y-2">
                          <input
                            type="text"
                            value={newsForm.imageUrl || ""}
                            onChange={(e) =>
                              setNewsForm({ ...newsForm, imageUrl: e.target.value })
                            }
                            placeholder="/src/assets/images/splint_video_production_1795982223519.jpg"
                            className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-mono"
                          />
                          <div className="relative border border-dashed border-white/20 hover:border-[#168BFF] rounded p-2 text-center transition-colors cursor-pointer flex items-center justify-center gap-2">
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) => handleImageLocalUpload(e, "news")}
                              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                            />
                            <span className="text-[10px] text-white/70">
                              {isUploadingImage === "news"
                                ? "Uploading..."
                                : "Choose Local File to Upload"}
                            </span>
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                          Tags (Comma-separated)
                        </label>
                        <input
                          type="text"
                          value={newsTagsString}
                          onChange={(e) => setNewsTagsString(e.target.value)}
                          placeholder="e.g. Pro Audio, Live Sound, Studio"
                          className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white"
                        />
                      </div>
                    </div>

                    <div className="border border-white/10 rounded p-3 bg-black/20">
                      <span className="text-[9px] font-bold text-[#39A1FF] uppercase tracking-widest mb-2 flex items-center gap-1">
                        <HelpCircle size={10} />
                        <span>Quick Media Assets:</span>
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {SPLINT_IMAGE_SUGGESTIONS.map((img, i) => (
                          <button
                            type="button"
                            key={i}
                            onClick={() => setNewsForm({ ...newsForm, imageUrl: img.url })}
                            className="bg-[#080B10] hover:bg-[#168BFF] hover:text-white text-[9px] text-white border border-white/15 px-2 py-1 select-none font-semibold transition-colors cursor-pointer"
                          >
                            {img.name}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-[#39A1FF] uppercase tracking-widest mb-1">
                        Full Article Content
                      </label>
                      <textarea
                        value={newsForm.content || ""}
                        onChange={(e) => setNewsForm({ ...newsForm, content: e.target.value })}
                        placeholder="Enter full update details..."
                        rows={6}
                        className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-light font-mono leading-relaxed"
                      />
                    </div>

                    <div className="flex items-center gap-2 pt-2 border-t border-white/10 justify-end">
                      {editingNewsId && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingNewsId(null);
                            setNewsForm({
                              title: "",
                              category: "News",
                              summary: "",
                              content: "",
                              imageUrl: "",
                              tags: [],
                            });
                            setNewsTagsString("");
                          }}
                          className="px-4 py-2 bg-transparent text-white hover:bg-white/5 border border-white/15 text-xs font-semibold uppercase tracking-wider cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                      <button
                        type="submit"
                        className="px-6 py-2 bg-[#168BFF] hover:bg-[#39A1FF] text-white font-bold text-xs uppercase tracking-widest transition-colors flex items-center gap-1.5 cursor-pointer rounded"
                      >
                        <Save size={12} />
                        <span>{editingNewsId ? "Update Article" : "Publish Article"}</span>
                      </button>
                    </div>
                  </form>

                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-[#39A1FF]">
                      Published Updates Feed
                    </h3>
                    <div className="space-y-3">
                      {news.map((post) => (
                        <div
                          key={post.id}
                          className="bg-[#111722] border border-white/10 rounded p-4 flex flex-col md:flex-row justify-between gap-4 items-start md:items-center"
                        >
                          <div className="flex items-center gap-4 text-left">
                            <img
                              src={post.imageUrl}
                              alt={post.title}
                              className="w-16 h-16 object-cover rounded border border-white/10 flex-shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <span className="text-[8px] bg-[#168BFF]/15 text-[#39A1FF] font-bold px-2 py-0.5 rounded border border-[#168BFF]/30 uppercase tracking-wider">
                                {post.category}
                              </span>
                              <h4 className="font-sans font-bold text-xs text-white uppercase mt-1 leading-tight">
                                {post.title}
                              </h4>
                              <p className="text-[10px] text-white/50 mt-0.5">
                                Published: {post.date}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 w-full md:w-auto justify-end border-t md:border-t-0 border-white/10 pt-3 md:pt-0">
                            <button
                              type="button"
                              onClick={() => handleEditNewsInit(post)}
                              className="p-2 px-3 border border-white/10 text-emerald-400 hover:bg-emerald-500/10 hover:border-emerald-500 rounded text-[10px] uppercase font-bold cursor-pointer flex items-center gap-1"
                            >
                              <Edit3 size={11} />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setPendingDelete({ type: "news", id: post.id })}
                              className="p-2 px-3 border border-white/10 text-red-400 hover:bg-red-500/10 hover:border-red-500 rounded text-[10px] uppercase font-bold cursor-pointer flex items-center gap-1"
                            >
                              <Trash2 size={11} />
                              <span>Delete</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 6: SECURITY & PORTAL LOGS */}
              {activeTab === "security" && (
                <div className="space-y-8">
                  <div>
                    <h2 className="text-[#39A1FF] font-bold text-lg uppercase tracking-wide flex items-center gap-2">
                      <ShieldCheck size={18} />
                      <span>Administrative Security Center</span>
                      <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 border border-emerald-500/20 uppercase font-bold rounded">
                        Active Protection
                      </span>
                    </h2>
                    <p className="text-[11px] text-[#E8EDF4]/60 font-light mt-1">
                      Manage admin login settings, monitor active sessions, and review security log history.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="bg-[#111722] border border-white/10 p-5 rounded-lg space-y-4 lg:col-span-1">
                      <h3 className="text-xs font-bold uppercase tracking-widest text-white border-b border-white/10 pb-2 flex items-center gap-1.5">
                        <Lock size={12} className="text-[#39A1FF]" />
                        <span>Change Passcode</span>
                      </h3>

                      <form onSubmit={handlePasscodeChangeSubmit} className="space-y-3">
                        <div>
                          <label className="block text-[9px] font-bold text-white/60 uppercase tracking-widest mb-1">
                            Current Passcode
                          </label>
                          <input
                            type="password"
                            required
                            value={passwordForm.currentPasscode}
                            onChange={(e) =>
                              setPasswordForm({ ...passwordForm, currentPasscode: e.target.value })
                            }
                            placeholder="Current..."
                            className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-[9px] font-bold text-white/60 uppercase tracking-widest mb-1">
                            New Passcode
                          </label>
                          <input
                            type="password"
                            required
                            value={passwordForm.newPasscode}
                            onChange={(e) =>
                              setPasswordForm({ ...passwordForm, newPasscode: e.target.value })
                            }
                            placeholder="At least 4 chars..."
                            className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-[9px] font-bold text-white/60 uppercase tracking-widest mb-1">
                            Confirm New Passcode
                          </label>
                          <input
                            type="password"
                            required
                            value={passwordForm.confirmNewPasscode}
                            onChange={(e) =>
                              setPasswordForm({
                                ...passwordForm,
                                confirmNewPasscode: e.target.value,
                              })
                            }
                            placeholder="Verify..."
                            className="w-full bg-[#080B10] border border-white/15 text-xs px-3 py-2 rounded focus:border-[#168BFF] focus:outline-none text-white font-mono"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full py-2 bg-[#168BFF] hover:bg-[#39A1FF] text-white font-bold text-xs uppercase tracking-widest transition-colors flex items-center justify-center gap-1.5 cursor-pointer mt-4 rounded"
                        >
                          <Save size={12} />
                          <span>Update Passcode</span>
                        </button>
                      </form>
                    </div>

                    <div className="space-y-6 lg:col-span-2">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="bg-[#111722] border border-white/10 p-4 rounded-lg flex items-center gap-4">
                          <div className="p-3 bg-[#168BFF]/15 text-[#39A1FF] rounded-md">
                            <Activity size={20} />
                          </div>
                          <div>
                            <p className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">
                              Active Sessions
                            </p>
                            <p className="text-xl font-bold text-white font-mono">
                              {activeSessionsCount}
                            </p>
                          </div>
                        </div>

                        <div className="bg-[#111722] border border-white/10 p-4 rounded-lg flex items-center gap-4">
                          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-md">
                            <ShieldCheck size={20} />
                          </div>
                          <div>
                            <p className="text-[10px] text-white/40 uppercase tracking-wider font-semibold">
                              Security System
                            </p>
                            <p className="text-xs font-bold text-emerald-400 font-mono uppercase">
                              Validated (SSL)
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="bg-[#111722] border border-white/10 p-5 rounded-lg">
                        <div className="flex justify-between items-center border-b border-white/10 pb-3 mb-4">
                          <h3 className="text-xs font-bold uppercase tracking-widest text-white flex items-center gap-1.5">
                            <Activity size={12} className="text-[#39A1FF]" />
                            <span>Audit & Security Logs</span>
                          </h3>
                          <button
                            type="button"
                            onClick={refreshSecurityLogs}
                            className="text-[9px] uppercase tracking-wider text-[#39A1FF] hover:text-white cursor-pointer font-bold flex items-center gap-1"
                          >
                            <RefreshCw size={10} />
                            <span>Refresh Logs</span>
                          </button>
                        </div>

                        <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                          {securityLogs.length === 0 ? (
                            <p className="text-[10px] text-white/40 italic py-4">
                              No audit logging events recorded yet in this container session.
                            </p>
                          ) : (
                            securityLogs.map((log) => (
                              <div
                                key={log.id}
                                className="text-left bg-black/20 border border-white/10 p-2 rounded flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2"
                              >
                                <div className="space-y-0.5">
                                  <div className="flex items-center gap-2">
                                    <span
                                      className={`text-[8px] font-bold px-1.5 py-0.5 rounded uppercase ${
                                        log.status === "SUCCESS"
                                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                                          : log.status === "FAILED"
                                          ? "bg-red-500/10 text-red-400 border border-red-500/20 animate-pulse"
                                          : log.status === "PASSWORD_CHANGED"
                                          ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                                          : "bg-white/10 text-white/70"
                                      }`}
                                    >
                                      {log.status}
                                    </span>
                                    <span className="text-[10px] text-white font-mono">
                                      User: {log.username}
                                    </span>
                                  </div>
                                  <p className="text-[8px] text-white/40 font-mono">
                                    IP: {log.ip} | Agent: {log.userAgent?.substring(0, 45)}...
                                  </p>
                                </div>
                                <span className="text-[9px] text-[#39A1FF] font-mono whitespace-nowrap">
                                  {log.timestamp}
                                </span>
                              </div>
                            ))
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
