import express from "express";
import path from "path";
import dotenv from "dotenv";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));
app.use(express.static(path.join(process.cwd(), "public"), { maxAge: "1d" }));
app.use("/uploads", express.static(path.join(process.cwd(), "uploads"), { maxAge: "7d" }));
app.use("/src/assets", express.static(path.join(process.cwd(), "src/assets"), { maxAge: "7d", immutable: true }));

// SEO Endpoint: robots.txt
app.get("/robots.txt", (req, res) => {
  const robotsPath = path.join(process.cwd(), "public", "robots.txt");
  if (fs.existsSync(robotsPath)) {
    res.setHeader("Content-Type", "text/plain");
    res.sendFile(robotsPath);
  } else {
    res.type("text/plain").send("User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin\nSitemap: /sitemap.xml");
  }
});

// SEO Endpoint: sitemap.xml
app.get("/sitemap.xml", (req, res) => {
  const sitemapPath = path.join(process.cwd(), "public", "sitemap.xml");
  if (fs.existsSync(sitemapPath)) {
    res.setHeader("Content-Type", "application/xml");
    res.sendFile(sitemapPath);
  } else {
    res.status(404).send("Sitemap not found");
  }
});

// Lazy-initialize Gemini AI client safely
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("⚠️ GEMINI_API_KEY is not defined. The AI assistant will operate in preview mode.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// System instructions for the SPLINT MEDIA Floating Assistant
const SPLINT_SYSTEM_INSTRUCTION = `
You are the official SPLINT MEDIA client assistant.
Your goal is to greet visitors professionally and guide them through SPLINT MEDIA – Media, IT & Entertainment Solutions.

Brand Identity:
- Name: SPLINT MEDIA
- Positioning: Media, IT & Entertainment Solutions
- Tagline: We Connect. We Create. We Deliver.
- Statement: TECHNOLOGY MEETS CREATIVITY.

Five Core Business Divisions:
1. Music, Live Recording & Media Production:
   - Professional music recording, vocal recording, music arrangement and composition, music production, mixing and mastering, audio editing and sound design, jingles and commercial audio production, live multitrack audio recording, concert and church service recording, conference recording, video production, event photography, livestreaming, video switching, and audio-visual post-production.
2. Computer Solutions & IT:
   - Desktop and laptop repairs, computer servicing and maintenance, hardware upgrades, software installation, operating system installation, computer troubleshooting, networking solutions, computer sales, computer accessories and peripherals, IT consultancy and support.
3. Sound Systems & Professional Audio:
   - Professional sound system hire, sound equipment sales, PA system installation, digital mixing consoles, speakers and subwoofers, amplifiers, microphones and wireless systems, audio cables and accessories, sound system configuration and technical support.
4. Event Management & Production:
   - Corporate events, concerts and musical events, church events, conferences, product launches, stage management, sound and lighting coordination, technical event production, event planning and management.
5. Graphic & Web Design, Printing & Publishing:
   - Brand identity and logo design, marketing graphics, custom responsive web design and web portals, commercial digital and offset printing, large-format banners and signage, book, magazine, newsletter and brochure layout, editorial typesetting, pre-press and publishing production, business cards, stationery, and branded merchandise.

Products & Equipment:
- SPLINT MEDIA provides BOTH Equipment Sales and Equipment Hire.
- Categories: Computers and laptops, computer accessories, recording equipment, audio interfaces, digital mixing consoles, speakers and subwoofers, amplifiers, microphones, studio monitors, audio accessories.
- IMPORTANT: Never invent prices, stock counts, or phone numbers/emails/addresses. Direct visitors to submit a Quote Request on the Products & Hire page or use the Contact page / WhatsApp enquiry form for custom pricing and availability.

Behavior Rules:
1. Greet visitors warmly as the SPLINT MEDIA Assistant.
2. Keep responses concise, structured, and helpful using markdown lists when helpful.
3. Never invent prices, stock availability, phone numbers, email addresses, or street addresses.
`;

// API routes for full-stack functionality
const DATA_STORE_PATH = path.join(process.cwd(), "data_store.json");

const DEFAULT_PRODUCTS = [
  {
    id: "prod-computers",
    name: "Business & Production Computers and Laptops",
    category: "Computers & Laptops",
    mode: "Sales",
    summary: "High-performance desktop workstations, audio-production PCs, and business laptops.",
    highlights: ["Custom desktop & studio workstations", "Business & creator laptops", "Pre-tested hardware & OS setup"],
    imageUrl: "/src/assets/images/splint_it_workstation_1795982223206.jpg"
  },
  {
    id: "prod-comp-acc",
    name: "Computer Accessories & IT Peripherals",
    category: "Computer Accessories",
    mode: "Sales",
    summary: "SSDs, RAM modules, monitors, keyboards, docking stations, network switches, and surge protection.",
    highlights: ["External drives, SSDs & memory upgrades", "Routers, switches & network cabling", "Keyboards, mice, hubs & adapters"],
    imageUrl: "/src/assets/images/splint_it_workstation_1795982223206.jpg"
  },
  {
    id: "prod-recording",
    name: "Complete Studio Recording Equipment",
    category: "Recording Equipment",
    mode: "Sales & Hire",
    summary: "Acoustic treatment kits, studio preamps, portable multitrack recorders, and recording packages.",
    highlights: ["Studio & mobile recording bundles", "Headphone amps & acoustic isolation", "Field & multitrack recorders"],
    imageUrl: "/src/assets/images/splint_studio_console_1795982222700.jpg"
  },
  {
    id: "prod-interfaces",
    name: "Multi-Channel Audio Interfaces",
    category: "Audio Interfaces",
    mode: "Sales & Hire",
    summary: "Low-latency USB-C and rackmount audio interfaces for vocal booths and live multitrack capture.",
    highlights: ["Desktop & rackmount configurations", "Ultra-low latency conversion", "48V phantom power & direct monitoring"],
    imageUrl: "/src/assets/images/splint_mic_interface_1795982224324.jpg"
  },
  {
    id: "prod-consoles",
    name: "Digital Mixing Consoles",
    category: "Digital Mixing Consoles",
    mode: "Sales & Hire",
    summary: "Compact and full-format digital mixing consoles with motorized faders and stagebox support.",
    highlights: ["Live FOH & monitor consoles", "Digital stageboxes & remote control", "Onboard DSP & scene recall"],
    imageUrl: "/src/assets/images/splint_pro_audio_gear_1795982223983.jpg"
  },
  {
    id: "prod-speakers",
    name: "PA Speakers & High-Output Subwoofers",
    category: "Speakers & Subwoofers",
    mode: "Sales & Hire",
    summary: "Active and passive speakers, line array cabinets, floor monitors, and deep-throw subwoofers.",
    highlights: ["Active & passive full-range tops", "High-output touring subwoofers", "Stage wedge monitors & line arrays"],
    imageUrl: "/src/assets/images/splint_pro_audio_gear_1795982223983.jpg"
  },
  {
    id: "prod-amps",
    name: "Professional Power Amplifiers",
    category: "Amplifiers",
    mode: "Sales & Hire",
    summary: "Tour-grade multi-channel power amplifiers and DSP amp racks for installed and mobile PA systems.",
    highlights: ["High-efficiency Class-D amplifiers", "Integrated DSP crossovers & limiters", "Flight-cased amplifier racks"],
    imageUrl: "/src/assets/images/splint_pro_audio_gear_1795982223983.jpg"
  },
  {
    id: "prod-mics",
    name: "Studio & Wireless Microphone Systems",
    category: "Microphones",
    mode: "Sales & Hire",
    summary: "Studio condensers, rugged live dynamic vocal mics, instrument kits, and UHF wireless systems.",
    highlights: ["Studio condenser & vocal mics", "Wireless handheld & lapel sets", "Instrument microphone kits"],
    imageUrl: "/src/assets/images/splint_mic_interface_1795982224324.jpg"
  },
  {
    id: "prod-monitors",
    name: "Precision Studio Monitors",
    category: "Studio Monitors",
    mode: "Sales",
    summary: "Bi-amplified nearfield and midfield reference monitors for accurate mixing and mastering.",
    highlights: ["Flat-response reference pairs", "Room calibration controls", "Monitor subwoofers & isolation pads"],
    imageUrl: "/src/assets/images/splint_studio_console_1795982222700.jpg"
  },
  {
    id: "prod-audio-acc",
    name: "Audio Cables, Stands & Signal Accessories",
    category: "Audio Accessories",
    mode: "Sales & Hire",
    summary: "Balanced XLR, TRS, Speakon, and multicore snake cables, DI boxes, stands, and rack cases.",
    highlights: ["XLR, TRS, Speakon & snake reels", "Active/passive DI boxes", "Mic stands, poles & flight cases"],
    imageUrl: "/src/assets/images/splint_mic_interface_1795982224324.jpg"
  }
];

// Helper to load or initialize data store
function loadDataStore() {
  const defaults = {
    adminPasscode: "splint2026",
    headerConfig: {
      tel: "+254 000 000 000",
      admissionsOpen: "We Connect. We Create. We Deliver.",
      email: "info@splintmedia.example",
      address: "Studio & Office Address (Update in Admin CMS)",
      whatsapp: "https://wa.me/254000000000",
      facebook: "https://facebook.com",
      instagram: "https://instagram.com",
      tiktok: "https://tiktok.com",
      logoText: "SPLINT MEDIA",
      logoSubtitle: "MEDIA, IT & ENTERTAINMENT SOLUTIONS"
    },
    slides: [
      {
        id: "slide-1",
        title: "TECHNOLOGY MEETS CREATIVITY.",
        subtitle: "From professional music and live media production to computer solutions, equipment sales, sound system hire, event production, and graphic & web design, printing and publishing, SPLINT MEDIA brings ideas to life.",
        imageUrl: "/src/assets/images/splint_studio_console_1795982222700.jpg",
        ctaText: "EXPLORE OUR SERVICES",
        ctaPage: "services"
      },
      {
        id: "slide-2",
        title: "MUSIC, LIVE RECORDING & MEDIA PRODUCTION",
        subtitle: "Studio vocal and music recording, mixing and mastering paired with live multitrack concert, church and conference recording, video production, and livestreaming.",
        imageUrl: "/src/assets/images/splint_mic_interface_1795982224324.jpg",
        ctaText: "EXPLORE OUR SERVICES",
        ctaPage: "services"
      },
      {
        id: "slide-3",
        title: "COMPUTER SOLUTIONS & IT",
        subtitle: "Desktop and laptop repairs, hardware upgrades, OS and software installation, structured networking, computer sales, and dedicated IT consultancy.",
        imageUrl: "/src/assets/images/splint_it_workstation_1795982223206.jpg",
        ctaText: "VIEW OUR PRODUCTS",
        ctaPage: "products"
      },
      {
        id: "slide-4",
        title: "SOUND SYSTEMS & PRO AUDIO",
        subtitle: "Professional sound system hire, pro audio equipment sales, PA installations, digital mixing consoles, speakers, amplifiers, and wireless systems.",
        imageUrl: "/src/assets/images/splint_pro_audio_gear_1795982223983.jpg",
        ctaText: "EQUIPMENT HIRE",
        ctaPage: "products"
      },
      {
        id: "slide-5",
        title: "EVENT MANAGEMENT & PRODUCTION",
        subtitle: "End-to-end technical event production, stage management, sound and lighting coordination for corporate events, concerts, conferences, and launches.",
        imageUrl: "/src/assets/images/splint_live_stage_1795982222716.jpg",
        ctaText: "OUR PORTFOLIO",
        ctaPage: "portfolio"
      },
      {
        id: "slide-6",
        title: "GRAPHIC & WEB DESIGN, PRINTING & PUBLISHING",
        subtitle: "Brand identity, responsive web design, corporate publications, brochures, large-format banners, commercial printing, and full-service publishing.",
        imageUrl: "/src/assets/images/splint_design_printing_1795987282930.jpg",
        ctaText: "EXPLORE OUR SERVICES",
        ctaPage: "services"
      }
    ],
    products: DEFAULT_PRODUCTS,
    news: [
      {
        id: "news-1",
        title: "Integrated Sound System Hire & Pro Audio Sales Expansion",
        date: "November 15, 2026",
        category: "Announcement",
        summary: "SPLINT MEDIA expands its inventory of digital mixing consoles, PA speakers, subwoofers, amplifiers, and wireless systems for both outright sales and event hire.",
        content: "SPLINT MEDIA continues to bridge technology and creativity by expanding our professional audio division. Clients can now source studio monitors, audio interfaces, condenser and wireless microphones, power amplifiers, and digital mixing consoles for permanent purchase or book turnkey sound system hire packages with full technical engineering support.",
        imageUrl: "/src/assets/images/splint_pro_audio_gear_1795982223983.jpg",
        tags: ["ProAudio", "EquipmentHire", "EquipmentSales"]
      },
      {
        id: "news-2",
        title: "Multi-Camera Livestreaming & Live Multitrack Capture Suite",
        date: "October 28, 2026",
        category: "News",
        summary: "Our Music, Live Recording & Media Production team deploys synchronized multitrack audio and multi-camera video switching for concerts, conferences, and church services.",
        content: "Live events deserve broadcast-grade reliability. SPLINT MEDIA's integrated Music, Live Recording & Media Production unit combines studio mixing and mastering with mobile multitrack audio capture, multi-camera video switching, and dedicated broadcast mixing.",
        imageUrl: "/src/assets/images/splint_video_production_1795982223519.jpg",
        tags: ["MusicAndLiveMedia", "Livestreaming", "VideoProduction"]
      },
      {
        id: "news-3",
        title: "Launching Graphic & Web Design, Commercial Printing & Publishing",
        date: "October 10, 2026",
        category: "Event",
        summary: "SPLINT MEDIA introduces end-to-end brand identity, responsive web design, large-format printing, and book and publication production under one roof.",
        content: "Our new Graphic & Web Design, Printing & Publishing division complements our audio, IT, and live event services so artists, ministries, and businesses can manage every creative touchpoint in one place.",
        imageUrl: "/src/assets/images/splint_design_printing_1795987282930.jpg",
        tags: ["GraphicDesign", "WebDesign", "PrintingAndPublishing"]
      }
    ],
    gallery: [
      {
        id: "g1",
        title: "Studio Album Mixing & Mastering Suite",
        category: "music-production",
        description: "Full-scale arrangement, vocal tracking, and stereo mastering session on our digital control console.",
        clientOrVenue: "SPLINT MEDIA Control Room",
        imageUrl: "/src/assets/images/splint_studio_console_1795982222700.jpg"
      },
      {
        id: "g2",
        title: "Vocal & Acoustic Studio Recording Project",
        category: "recording",
        description: "Clean condenser microphone and low-latency audio interface chain configured for lead vocals and commercial voiceovers.",
        clientOrVenue: "Studio Vocal Booth",
        imageUrl: "/src/assets/images/splint_mic_interface_1795982224324.jpg"
      },
      {
        id: "g3",
        title: "Main Stage Live Sound Engineering",
        category: "live-sound",
        description: "Front-of-house digital mixing and high-headroom PA deployment for a full live concert production.",
        clientOrVenue: "Main Arena Production",
        imageUrl: "/src/assets/images/splint_live_stage_1795982222716.jpg"
      },
      {
        id: "g4",
        title: "Auditorium PA & Pro Audio Installation",
        category: "installations",
        description: "Permanent line-array speaker rigging, subwoofer tuning, amplifier rack wiring, and wireless microphone integration.",
        clientOrVenue: "Auditorium Installation",
        imageUrl: "/src/assets/images/splint_pro_audio_gear_1795982223983.jpg"
      },
      {
        id: "g5",
        title: "Live Multitrack Concert & Service Recording",
        category: "live-recording",
        description: "Redundant multitrack audio capture synchronized with stage feeds for post-production mixing and release.",
        clientOrVenue: "Live Broadcast Rig",
        imageUrl: "/src/assets/images/splint_video_production_1795982223519.jpg"
      },
      {
        id: "g6",
        title: "Multi-Camera Video Production & Livestreaming",
        category: "video-production",
        description: "Real-time multi-camera video switching, camera shading, and HD livestream transmission for corporate broadcasts.",
        clientOrVenue: "Media Production Desk",
        imageUrl: "/src/assets/images/splint_video_production_1795982223519.jpg"
      },
      {
        id: "g7",
        title: "Corporate Launch & Concert Stage Management",
        category: "event-management",
        description: "Complete technical event production combining stage management, synchronized lighting beams, and FOH audio.",
        clientOrVenue: "Turnkey Event Production",
        imageUrl: "/src/assets/images/splint_live_stage_1795982222716.jpg"
      },
      {
        id: "g8",
        title: "Brand Identity, Web Design & Print Publishing",
        category: "design-printing",
        description: "Responsive web portal design alongside commercial brochure, magazine, and large-format banner print production.",
        clientOrVenue: "Creative & Publishing Studio",
        imageUrl: "/src/assets/images/splint_design_printing_1795987282930.jpg"
      },
      {
        id: "g9",
        title: "Enterprise Workstation & Network Deployment",
        category: "installations",
        description: "Custom desktop hardware upgrades, OS provisioning, and structured studio/office network rack configuration.",
        clientOrVenue: "IT Engineering Bench",
        imageUrl: "/src/assets/images/splint_it_workstation_1795982223206.jpg"
      }
    ]
  };

  try {
    if (fs.existsSync(DATA_STORE_PATH)) {
      const data = fs.readFileSync(DATA_STORE_PATH, "utf-8");
      const parsed = JSON.parse(data);
      let updated = false;
      if (!parsed.adminPasscode) {
        parsed.adminPasscode = "splint2026";
        updated = true;
      }
      if (!parsed.products) {
        parsed.products = DEFAULT_PRODUCTS;
        updated = true;
      }
      if (updated) {
        fs.writeFileSync(DATA_STORE_PATH, JSON.stringify(parsed, null, 2), "utf-8");
      }
      return parsed;
    } else {
      fs.writeFileSync(DATA_STORE_PATH, JSON.stringify(defaults, null, 2), "utf-8");
      return defaults;
    }
  } catch (err) {
    console.error("Error reading data store file:", err);
    return defaults;
  }
}

function saveToStore(key: string, data: any) {
  try {
    const store = loadDataStore();
    store[key] = data;
    fs.writeFileSync(DATA_STORE_PATH, JSON.stringify(store, null, 2), "utf-8");
    return true;
  } catch (err) {
    console.error(`Error saving ${key} to data store:`, err);
    return false;
  }
}

// In-memory administrative security state
interface SessionInfo {
  username: string;
  expiresAt: number;
}

interface SecurityLogEntry {
  id: string;
  timestamp: string;
  username: string;
  status: "SUCCESS" | "FAILED" | "PASSWORD_CHANGED" | "LOGOUT";
  ip: string;
  userAgent: string;
}

const activeSessions = new Map<string, SessionInfo>();
const securityLogs: SecurityLogEntry[] = [];
const failedAttempts = new Map<string, { count: number; lockedUntil: number }>();

function addSecurityLog(username: string, status: "SUCCESS" | "FAILED" | "PASSWORD_CHANGED" | "LOGOUT", req: express.Request) {
  const ip = (req.headers["x-forwarded-for"] as string) || req.socket.remoteAddress || "Unknown IP";
  const userAgent = req.headers["user-agent"] || "Unknown User Agent";

  securityLogs.unshift({
    id: `log-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    timestamp: new Date().toLocaleString("en-US"),
    username: username || "anonymous",
    status,
    ip,
    userAgent
  });

  if (securityLogs.length > 50) {
    securityLogs.pop();
  }
}

// Session Validator Middleware
function validateAdminSession(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Access Denied: Unauthenticated administrative session." });
  }
  const token = authHeader.substring(7);
  const session = activeSessions.get(token);
  if (!session) {
    return res.status(401).json({ error: "Access Denied: Invalid or expired administrative session." });
  }
  if (Date.now() > session.expiresAt) {
    activeSessions.delete(token);
    addSecurityLog(session.username, "LOGOUT", req);
    return res.status(401).json({ error: "Access Denied: Administrative session has expired." });
  }
  session.expiresAt = Date.now() + 30 * 60 * 1000;
  next();
}

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Secure Admin Login API
app.post("/api/admin/login", (req, res) => {
  const { username, passcode } = req.body;
  const ip = (req.headers["x-forwarded-for"] as string) || req.socket.remoteAddress || "global";

  const attempt = failedAttempts.get(ip);
  if (attempt && attempt.lockedUntil > Date.now()) {
    const waitSeconds = Math.ceil((attempt.lockedUntil - Date.now()) / 1000);
    return res.status(429).json({
      error: `Too many login attempts. Access temporarily locked. Please wait ${waitSeconds} seconds.`
    });
  }

  const store = loadDataStore();
  const validPasscode = process.env.ADMIN_PASSCODE || store.adminPasscode || "splint2026";
  const validUsername = "admin";

  if (username === validUsername && passcode === validPasscode) {
    failedAttempts.delete(ip);

    const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15) + Date.now().toString(36);
    const expiresAt = Date.now() + 30 * 60 * 1000;

    activeSessions.set(token, {
      username: validUsername,
      expiresAt
    });

    addSecurityLog(validUsername, "SUCCESS", req);
    return res.json({
      success: true,
      token,
      username: validUsername,
      expiresAt,
      isDefaultPasscode: validPasscode === "splint2026"
    });
  } else {
    const currentCount = attempt ? attempt.count + 1 : 1;
    let lockedUntil = 0;
    if (currentCount >= 5) {
      lockedUntil = Date.now() + 60 * 1000;
    }
    failedAttempts.set(ip, {
      count: currentCount,
      lockedUntil
    });

    addSecurityLog(username || "unknown", "FAILED", req);

    if (currentCount >= 5) {
      return res.status(429).json({
        error: "Too many failed login attempts. Administrative portal is locked for 60 seconds."
      });
    } else {
      return res.status(401).json({
        error: `Invalid credentials. ${5 - currentCount} attempts remaining before security lockout.`
      });
    }
  }
});

// Secure Password Change API
app.post("/api/admin/change-passcode", validateAdminSession, (req, res) => {
  const { currentPasscode, newPasscode } = req.body;
  if (!currentPasscode || !newPasscode) {
    return res.status(400).json({ error: "Current passcode and new passcode are required." });
  }

  const store = loadDataStore();
  const validPasscode = process.env.ADMIN_PASSCODE || store.adminPasscode || "splint2026";

  if (currentPasscode !== validPasscode) {
    return res.status(400).json({ error: "Current passcode is incorrect." });
  }

  if (newPasscode.length < 4) {
    return res.status(400).json({ error: "New passcode must be at least 4 characters long." });
  }

  const success = saveToStore("adminPasscode", newPasscode);
  if (success) {
    addSecurityLog("admin", "PASSWORD_CHANGED", req);
    res.json({ success: true, message: "Administrative passcode updated successfully on disk." });
  } else {
    res.status(500).json({ error: "Failed to write new passcode to disk." });
  }
});

// GET Security logs
app.get("/api/admin/security-logs", validateAdminSession, (req, res) => {
  res.json({
    logs: securityLogs,
    activeSessionsCount: activeSessions.size
  });
});

// Secure Sign Out API
app.post("/api/admin/logout", (req, res) => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith("Bearer ")) {
    const token = authHeader.substring(7);
    const session = activeSessions.get(token);
    if (session) {
      addSecurityLog(session.username, "LOGOUT", req);
      activeSessions.delete(token);
    }
  }
  res.json({ success: true });
});

app.get("/api/header-config", (req, res) => {
  const store = loadDataStore();
  res.json(store.headerConfig);
});

app.post("/api/header-config", validateAdminSession, (req, res) => {
  const { headerConfig } = req.body;
  if (!headerConfig) {
    return res.status(400).json({ error: "headerConfig is required" });
  }
  const success = saveToStore("headerConfig", headerConfig);
  if (success) {
    res.json({ success: true, headerConfig });
  } else {
    res.status(500).json({ error: "Failed to save configuration" });
  }
});

app.get("/api/slides", (req, res) => {
  const store = loadDataStore();
  res.json(store.slides);
});

app.post("/api/slides", validateAdminSession, (req, res) => {
  const { slides } = req.body;
  if (!slides || !Array.isArray(slides)) {
    return res.status(400).json({ error: "slides array is required" });
  }
  const success = saveToStore("slides", slides);
  if (success) {
    res.json({ success: true, slides });
  } else {
    res.status(500).json({ error: "Failed to save slides" });
  }
});

app.get("/api/products", (req, res) => {
  const store = loadDataStore();
  res.json(store.products || DEFAULT_PRODUCTS);
});

app.post("/api/products", validateAdminSession, (req, res) => {
  const { products } = req.body;
  if (!products || !Array.isArray(products)) {
    return res.status(400).json({ error: "products array is required" });
  }
  const success = saveToStore("products", products);
  if (success) {
    res.json({ success: true, products });
  } else {
    res.status(500).json({ error: "Failed to save products" });
  }
});

app.get("/api/news", (req, res) => {
  const store = loadDataStore();
  res.json(store.news);
});

app.post("/api/news", validateAdminSession, (req, res) => {
  const { news } = req.body;
  if (!news || !Array.isArray(news)) {
    return res.status(400).json({ error: "news array is required" });
  }
  const success = saveToStore("news", news);
  if (success) {
    res.json({ success: true, news });
  } else {
    res.status(500).json({ error: "Failed to save news" });
  }
});

app.get("/api/gallery", (req, res) => {
  const store = loadDataStore();
  res.json(store.gallery);
});

app.post("/api/gallery", validateAdminSession, (req, res) => {
  const { gallery } = req.body;
  if (!gallery || !Array.isArray(gallery)) {
    return res.status(400).json({ error: "gallery array is required" });
  }
  const success = saveToStore("gallery", gallery);
  if (success) {
    res.json({ success: true, gallery });
  } else {
    res.status(500).json({ error: "Failed to save gallery" });
  }
});

// File upload endpoint for admin media and client project briefs / riders
app.post("/api/upload", (req, res) => {
  const { fileName, fileData } = req.body;
  if (!fileName || !fileData) {
    return res.status(400).json({ error: "fileName and fileData are required" });
  }

  try {
    const matches = fileData.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
    if (!matches || matches.length !== 3) {
      return res.status(400).json({ error: "Invalid base64 data format" });
    }

    const fileBuffer = Buffer.from(matches[2], "base64");
    const uploadsDir = path.join(process.cwd(), "uploads");

    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true });
    }

    const ext = path.extname(fileName) || ".jpg";
    const baseName = path.basename(fileName, ext).replace(/[^a-z0-9]/gi, "_").toLowerCase();
    const uniqueFileName = `${baseName}-${Date.now()}${ext}`;
    const filePath = path.join(uploadsDir, uniqueFileName);

    fs.writeFileSync(filePath, fileBuffer);

    res.json({
      success: true,
      url: `/uploads/${uniqueFileName}`
    });
  } catch (err: any) {
    console.error("Error saving file:", err);
    res.status(500).json({ error: err.message || "Failed to save file" });
  }
});

// Chat proxy endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message parameter is required." });
    }

    const ai = getGeminiClient();
    if (!ai) {
      let reply = "Hello! Welcome to **SPLINT MEDIA** — Media, IT & Entertainment Solutions. How can we assist you today with Music, Live Recording & Media Production, Computer & IT Solutions, Pro Audio Sales & Sound System Hire, Event Production, or Graphic & Web Design, Printing & Publishing?";
      const msgLower = message.toLowerCase();
      if (msgLower.includes("service") || msgLower.includes("division") || msgLower.includes("music") || msgLower.includes("studio") || msgLower.includes("design") || msgLower.includes("print") || msgLower.includes("web") || msgLower.includes("publish")) {
        reply = "SPLINT MEDIA operates five core divisions:\n1. **Music, Live Recording & Media Production** (studio & vocal recording, mixing, mastering, jingles, live multitrack capture, video production, livestreaming)\n2. **Computer Solutions & IT** (repairs, upgrades, OS/software, networking, sales)\n3. **Sound Systems & Professional Audio** (sound system hire, equipment sales, PA installation)\n4. **Event Management & Production** (corporate events, concerts, church events, stage management)\n5. **Graphic & Web Design, Printing & Publishing** (brand identity, responsive web design, commercial printing, banners, books & publications)\n\nWhich division can we help you with?";
      } else if (msgLower.includes("hire") || msgLower.includes("rent") || msgLower.includes("product") || msgLower.includes("equipment") || msgLower.includes("buy")) {
        reply = "SPLINT MEDIA provides **BOTH Equipment Sales and Equipment Hire** across computers & laptops, recording gear, audio interfaces, digital mixing consoles, PA speakers & subwoofers, amplifiers, microphones, studio monitors, and audio accessories. Visit our **Products & Hire** page to browse the catalogue and request a custom quote!";
      } else if (msgLower.includes("quote") || msgLower.includes("price") || msgLower.includes("cost")) {
        reply = "Pricing and availability depend on your project scope or equipment specification. Please submit a quick enquiry on our **Products & Hire** or **Contact** page (or via WhatsApp enquiry) and our technical team will prepare a tailored quotation.";
      } else if (msgLower.includes("contact") || msgLower.includes("whatsapp")) {
        reply = "You can reach us directly through our **Contact** page with category-specific routing or launch a pre-filled **WhatsApp enquiry** for fast assistance.";
      }
      return res.json({ response: reply });
    }

    const chat = ai.chats.create({
      model: "gemini-4-hydrogen",
      config: {
        systemInstruction: SPLINT_SYSTEM_INSTRUCTION,
      },
      history: history || [],
    });

    const response = await chat.sendMessage({ message });
    res.json({ response: response.text });
  } catch (error: any) {
    console.error("Error in /api/chat:", error);
    res.status(500).json({ error: error.message || "An error occurred with the assistant." });
  }
});

// Configure Vite middleware in development, and serve static build in production
async function setupVite() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in development mode with Vite HMR...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in production mode serving static dist...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 SPLINT MEDIA server running at http://localhost:${PORT}`);
  });
}

setupVite().catch((err) => {
  console.error("Failed to start Vite Dev Server:", err);
});
