import {
  ServiceDivision,
  ProductItem,
  EquipmentHirePackage,
  GalleryItem,
  Testimonial,
  CarouselSlide,
} from "./types";

export const DEFAULT_SLIDES: CarouselSlide[] = [
  {
    id: "slide-1",
    title: "TECHNOLOGY MEETS CREATIVITY.",
    subtitle:
      "From professional music production and sound engineering to computer solutions, equipment sales, sound system hire and event production, SPLINT MEDIA delivers the technology, creativity and expertise that bring ideas to life.",
    imageUrl: "/src/assets/images/splint_studio_console_1795982222700.jpg",
    ctaText: "EXPLORE OUR SERVICES",
    ctaPage: "services",
    secondaryCtaText: "GET A QUOTE",
    secondaryCtaPage: "contact",
  },
  {
    id: "slide-2",
    title: "MUSIC, LIVE RECORDING & MEDIA PRODUCTION",
    subtitle:
      "Studio vocal and music recording, mixing and mastering paired with live multitrack concert, church and conference recording, video production, and livestreaming.",
    imageUrl: "/src/assets/images/splint_mic_interface_1795982224324.jpg",
    ctaText: "EXPLORE OUR SERVICES",
    ctaPage: "services",
  },
  {
    id: "slide-3",
    title: "COMPUTER SOLUTIONS & IT",
    subtitle:
      "Desktop and laptop repairs, hardware upgrades, OS and software installation, structured networking, computer sales, and dedicated IT consultancy.",
    imageUrl: "/src/assets/images/splint_it_workstation_1795982223206.jpg",
    ctaText: "VIEW OUR PRODUCTS",
    ctaPage: "products",
  },
  {
    id: "slide-4",
    title: "SOUND SYSTEMS & PRO AUDIO",
    subtitle:
      "Professional sound system hire, pro audio equipment sales, PA installations, digital mixing consoles, speakers, amplifiers, and wireless systems.",
    imageUrl: "/src/assets/images/splint_pro_audio_gear_1795982223983.jpg",
    ctaText: "EQUIPMENT HIRE",
    ctaPage: "products",
  },
  {
    id: "slide-5",
    title: "EVENT MANAGEMENT & PRODUCTION",
    subtitle:
      "End-to-end technical event production, stage management, sound and lighting coordination for corporate events, concerts, conferences, and launches.",
    imageUrl: "/src/assets/images/splint_live_stage_1795982222716.jpg",
    ctaText: "OUR PORTFOLIO",
    ctaPage: "portfolio",
  },
  {
    id: "slide-6",
    title: "GRAPHIC & WEB DESIGN, PRINTING & PUBLISHING",
    subtitle:
      "Brand identity, responsive web design, corporate publications, brochures, large-format banners, commercial printing, and full-service publishing.",
    imageUrl: "/src/assets/images/splint_design_printing_1795987282930.jpg",
    ctaText: "EXPLORE OUR SERVICES",
    ctaPage: "services",
  },
];

export const DIVISIONS_DATA: ServiceDivision[] = [
  {
    id: "music-production",
    code: "DIVISION A",
    name: "Music, Live Recording & Media Production",
    category: "Division A • Studio, Live Audio & Visuals",
    tagline: "Studio Music Production, Live Multitrack Capture, Video & Livestreaming",
    summary:
      "Studio music and vocal recording, mixing and mastering, live multitrack concert and church recording, video production, and livestreaming.",
    overview:
      "SPLINT MEDIA unites our studio recording control room and mobile live media unit into one comprehensive audio-visual powerhouse. From intimate vocal sessions, arrangement, mixing, mastering, and commercial jingles to multi-camera video switching, live multitrack recording, event photography, and HD livestreaming, we capture and master every sound and frame.",
    services: [
      "Professional music & vocal recording",
      "Music arrangement, composition & production",
      "Mixing, mastering, audio editing & sound design",
      "Jingles and commercial audio production",
      "Live multitrack audio recording",
      "Concert, church service & conference recording",
      "Video production, video switching & livestreaming",
      "Event photography & audio-visual post-production",
    ],
    deliverables: [
      "Studio Tracking, Mixing & Broadcast-Ready Masters",
      "Isolated Multitrack Live Audio Capture & Post-Mixing",
      "Multi-Camera Live Video Switching & HD Livestreams",
      "Commercial Jingles, Voiceovers & Sound Design",
      "Event Photography & Full Media Coverage Archives",
    ],
    imageUrl: "/src/assets/images/splint_studio_console_1795982222700.jpg",
  },
  {
    id: "computer-it",
    code: "DIVISION B",
    name: "Computer Solutions & IT",
    category: "Division B • Systems & Hardware",
    tagline: "Reliable Hardware Repairs, Networking, Sales & IT Support",
    summary:
      "Desktop and laptop repairs, servicing, hardware upgrades, OS installation, networking solutions, computer sales, and IT consultancy.",
    overview:
      "Technology keeps modern studios, offices, and creators running without downtime. SPLINT MEDIA provides end-to-end computer hardware diagnostics, component upgrades, operating system deployments, structured office networking, and curated computer and peripheral sales backed by responsive IT consultancy.",
    services: [
      "Desktop and laptop repairs",
      "Computer servicing and maintenance",
      "Hardware upgrades",
      "Software installation",
      "Operating system installation",
      "Computer troubleshooting",
      "Networking solutions",
      "Computer sales",
      "Computer accessories and peripherals",
      "IT consultancy and support",
    ],
    deliverables: [
      "Certified Hardware Diagnostics & Component Repair",
      "RAM, SSD & Workstation Performance Upgrades",
      "Clean OS & Productivity / Studio Software Setup",
      "Wired & Wireless LAN / Office Networking",
      "Business & Creator Laptops, Desktops & Peripherals",
    ],
    imageUrl: "/src/assets/images/splint_it_workstation_1795982223206.jpg",
  },
  {
    id: "sound-systems",
    code: "DIVISION C",
    name: "Sound Systems & Professional Audio",
    category: "Division C • Pro Audio Sales & Hire",
    tagline: "Turnkey Sound System Hire, Sales, Installation & Engineering",
    summary:
      "Professional sound system hire, equipment sales, PA installation, digital consoles, speakers, amplifiers, microphones, and technical support.",
    overview:
      "SPLINT MEDIA provides BOTH equipment sales and professional equipment hire for venues, churches, corporate auditoriums, and live events. From acoustic system design and permanent PA installations to touring digital mixing consoles, subwoofers, and wireless microphone racks, our audio specialists configure and support every detail.",
    services: [
      "Professional sound system hire",
      "Sound equipment sales",
      "PA system installation",
      "Digital mixing consoles",
      "Speakers and subwoofers",
      "Amplifiers",
      "Microphones and wireless systems",
      "Audio cables and accessories",
      "Sound system configuration and technical support",
    ],
    deliverables: [
      "Full PA System Design & Venue Installation",
      "Event-Ready Sound System Hire Packages",
      "Pro Audio Equipment Supply & Warranted Sales",
      "Digital Console Programming & Acoustic Tuning",
      "On-Site Sound Engineering & Technical Support",
    ],
    imageUrl: "/src/assets/images/splint_pro_audio_gear_1795982223983.jpg",
  },
  {
    id: "event-management",
    code: "DIVISION D",
    name: "Event Management & Production",
    category: "Division D • Live Stage & Events",
    tagline: "Complete Technical Production, Stage Management & Event Delivery",
    summary:
      "Corporate events, concerts, church events, conferences, product launches, stage management, and sound and lighting coordination.",
    overview:
      "Great events depend on seamless coordination between creative vision and technical execution. SPLINT MEDIA handles complete event planning, stage management, sound and lighting coordination, and technical production so corporate leaders, artists, ministries, and brands can step onto the stage with confidence.",
    services: [
      "Corporate events",
      "Concerts and musical events",
      "Church events",
      "Conferences",
      "Product launches",
      "Stage management",
      "Sound and lighting coordination",
      "Technical event production",
      "Event planning and management",
    ],
    deliverables: [
      "End-to-End Event Planning & Run-of-Show Management",
      "Stage Design, Rigging & Lighting Coordination",
      "Integrated Audio, Visual & Stage Production",
      "Artist, Speaker & Technical Cue Management",
      "Turnkey Corporate, Concert & Launch Execution",
    ],
    imageUrl: "/src/assets/images/splint_live_stage_1795982222716.jpg",
  },
  {
    id: "design-printing",
    code: "DIVISION E",
    name: "Graphic & Web Design, Printing & Publishing",
    category: "Division E • Branding, Web & Print",
    tagline: "Creative Visual Identity, Web Platforms, Commercial Printing & Publishing",
    summary:
      "Brand identity and graphic design, modern web design and development, large-format and commercial printing, and book and magazine publishing.",
    overview:
      "SPLINT MEDIA extends creative craftsmanship into print and digital publishing. From logos, event branding, and responsive websites to corporate brochures, magazines, books, large-format banners, and high-resolution print finishing, we equip artists, churches, and businesses with cohesive visual communication.",
    services: [
      "Brand identity, logo design & visual guidelines",
      "Graphic design for events, campaigns & social media",
      "Custom web design, responsive websites & digital portals",
      "Commercial digital & offset printing",
      "Large-format banners, roll-up stands, posters & signage",
      "Book, magazine, newsletter & brochure layout",
      "Editorial typesetting, pre-press & publishing production",
      "Business cards, stationery, packaging & branded merchandise",
    ],
    deliverables: [
      "Complete Brand Identity Kits & Marketing Collateral",
      "Responsive Mobile-Friendly Websites & Web Experiences",
      "High-Resolution Banners, Posters & Event Signage",
      "Professionally Typeset Books, Magazines & Brochures",
      "Print-Ready Artwork, Pre-Press Proofing & Finishing",
    ],
    imageUrl: "/src/assets/images/splint_design_printing_1795987282930.jpg",
  },
];

export const PRODUCTS_DATA: ProductItem[] = [
  {
    id: "prod-computers",
    name: "Business & Production Computers and Laptops",
    category: "Computers & Laptops",
    mode: "Sales",
    summary:
      "High-performance desktop workstations, audio-production PCs, and business laptops configured for creative, studio, and enterprise reliability.",
    highlights: [
      "Custom desktop & studio workstations",
      "Business & creator laptops",
      "Pre-tested hardware & OS setup",
    ],
    imageUrl: "/src/assets/images/splint_it_workstation_1795982223206.jpg",
  },
  {
    id: "prod-comp-acc",
    name: "Computer Accessories & IT Peripherals",
    category: "Computer Accessories",
    mode: "Sales",
    summary:
      "Essential IT peripherals including SSDs, RAM modules, monitors, keyboards, docking stations, networking switches, and surge protection.",
    highlights: [
      "External drives, SSDs & memory upgrades",
      "Routers, switches & network cabling",
      "Keyboards, mice, hubs & adapters",
    ],
    imageUrl: "/src/assets/images/splint_it_workstation_1795982223206.jpg",
  },
  {
    id: "prod-recording",
    name: "Complete Studio Recording Equipment",
    category: "Recording Equipment",
    mode: "Sales & Hire",
    summary:
      "Acoustic treatment kits, studio preamps, portable multitrack recorders, booth hardware, and complete recording packages for studios and mobile rigs.",
    highlights: [
      "Studio & mobile recording bundles",
      "Headphone amps & acoustic isolation",
      "Field & multitrack recorders",
    ],
    imageUrl: "/src/assets/images/splint_studio_console_1795982222700.jpg",
  },
  {
    id: "prod-interfaces",
    name: "Multi-Channel Audio Interfaces",
    category: "Audio Interfaces",
    mode: "Sales & Hire",
    summary:
      "Low-latency USB-C and rackmount audio interfaces with transparent preamps for vocal booths, producer desks, and live multitrack capture.",
    highlights: [
      "2-in/2-out desktop to multi-channel rack units",
      "Ultra-low latency studio conversion",
      "48V phantom power & direct monitoring",
    ],
    imageUrl: "/src/assets/images/splint_mic_interface_1795982224324.jpg",
  },
  {
    id: "prod-consoles",
    name: "Digital Mixing Consoles",
    category: "Digital Mixing Consoles",
    mode: "Sales & Hire",
    summary:
      "Compact and full-format digital mixing consoles with motorized faders, onboard DSP, stagebox compatibility, and multitrack USB/Dante recording.",
    highlights: [
      "Live front-of-house & monitor consoles",
      "Digital stageboxes & remote tablet control",
      "Onboard dynamics, EQ & scene recall",
    ],
    imageUrl: "/src/assets/images/splint_pro_audio_gear_1795982223983.jpg",
  },
  {
    id: "prod-speakers",
    name: "PA Speakers & High-Output Subwoofers",
    category: "Speakers & Subwoofers",
    mode: "Sales & Hire",
    summary:
      "Active and passive point-source speakers, line array cabinets, floor monitors, and deep-throw subwoofers built for clubs, churches, and concerts.",
    highlights: [
      "Active & passive full-range tops",
      "18-inch & dual-18 touring subwoofers",
      "Stage wedge floor monitors & line arrays",
    ],
    imageUrl: "/src/assets/images/splint_pro_audio_gear_1795982223983.jpg",
  },
  {
    id: "prod-amps",
    name: "Professional Power Amplifiers",
    category: "Amplifiers",
    mode: "Sales & Hire",
    summary:
      "Tour-grade multi-channel power amplifiers and DSP amplifier racks delivering clean headroom and speaker protection for installed and mobile PA systems.",
    highlights: [
      "High-efficiency Class-D & rack amplifiers",
      "Integrated DSP crossovers & limiters",
      "Tour-ready flight-cased amp racks",
    ],
    imageUrl: "/src/assets/images/splint_pro_audio_gear_1795982223983.jpg",
  },
  {
    id: "prod-mics",
    name: "Studio & Wireless Microphone Systems",
    category: "Microphones",
    mode: "Sales & Hire",
    summary:
      "Large-diaphragm studio condensers, rugged live dynamic vocal mics, instrument mic kits, and multi-channel UHF wireless handheld & lapel systems.",
    highlights: [
      "Studio condenser & vocal microphones",
      "Handheld, headset & lavalier wireless sets",
      "Drum & instrument microphone kits",
    ],
    imageUrl: "/src/assets/images/splint_mic_interface_1795982224324.jpg",
  },
  {
    id: "prod-monitors",
    name: "Precision Studio Monitors",
    category: "Studio Monitors",
    mode: "Sales",
    summary:
      "Bi-amplified nearfield and midfield reference studio monitors engineered for accurate mixing, mastering, and post-production decisions.",
    highlights: [
      "Flat-response nearfield reference pairs",
      "Acoustic room calibration controls",
      "Studio monitor subwoofers & isolation pads",
    ],
    imageUrl: "/src/assets/images/splint_studio_console_1795982222700.jpg",
  },
  {
    id: "prod-audio-acc",
    name: "Audio Cables, Stands & Signal Accessories",
    category: "Audio Accessories",
    mode: "Sales & Hire",
    summary:
      "Balanced XLR, TRS, Speakon, and multicore snake cables, DI boxes, pop filters, boom stands, rack cases, and power conditioners.",
    highlights: [
      "XLR, TRS, Speakon & digital snake reels",
      "Active/passive DI boxes & splitters",
      "Heavy-duty mic stands, speaker poles & racks",
    ],
    imageUrl: "/src/assets/images/splint_mic_interface_1795982224324.jpg",
  },
];

export const HIRE_PACKAGES_DATA: EquipmentHirePackage[] = [
  {
    id: "hire-conference-pa",
    name: "Corporate & Conference Sound Hire Package",
    category: "Sound System Hire",
    summary:
      "Crystal-clear speech reinforcement engineered for boardrooms, conferences, seminars, and product launches with wireless microphones and technician support.",
    includes: [
      "Full-range PA speakers & speaker stands",
      "Digital mixing console with feedback control",
      "Wireless handheld & lapel/headset microphones",
      "Audio interface for laptop/presentation playback",
      "On-site setup, soundcheck & technical operator",
    ],
    idealFor: "Conferences, Corporate Events, Seminars & Product Launches",
    imageUrl: "/src/assets/images/splint_pro_audio_gear_1795982223983.jpg",
  },
  {
    id: "hire-concert-rig",
    name: "Live Concert & Large Venue Sound & Stage Rig",
    category: "Event Production Equipment",
    summary:
      "High-output touring PA speakers, deep subwoofers, stage monitors, digital FOH console, and coordinated stage lighting for concerts and major gatherings.",
    includes: [
      "High-headroom PA tops & touring subwoofers",
      "Multi-channel digital mixing console & stagebox",
      "Stage monitor wedges & wired/wireless mic kit",
      "Rack amplifiers, cabling & power distribution",
      "Stage lighting coordination & FOH sound engineer",
    ],
    idealFor: "Concerts, Musical Festivals, Church Crusades & Outdoor Events",
    imageUrl: "/src/assets/images/splint_live_stage_1795982222716.jpg",
  },
  {
    id: "hire-live-broadcast",
    name: "Live Multitrack Recording & Livestream Rig",
    category: "Live Recording Rig",
    summary:
      "Synchronized multi-camera video switching, dedicated broadcast audio mix, and multitrack capture for concerts, church services, and hybrid conferences.",
    includes: [
      "Multi-camera cinema/broadcast video setup",
      "Live hardware video switcher & monitoring",
      "Isolated multitrack audio recording rig",
      "Dedicated livestream encoding & backup capture",
      "Technical crew for live switching & audio feed",
    ],
    idealFor: "Church Services, Live Concerts, Hybrid Conferences & Launches",
    imageUrl: "/src/assets/images/splint_video_production_1795982223519.jpg",
  },
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: "t1",
    name: "DR. PETE ODERA.",
    role: "Recording Artist & Producer",
    division: "Music, Live Recording & Media",
    comment:
      "SPLINT MEDIA brought our entire EP and live album shoot to life—from vocal tracking and arrangement to live multitrack capture and the final master. Their precision is unmatched.",
    initials: "DK",
  },
  {
    id: "t2",
    name: "MR. EDWIN MOINDI.",
    role: "Corporate Events Coordinator",
    division: "Sound Hire & Event Production",
    comment:
      "We engaged SPLINT MEDIA for sound system hire, stage management, and live video switching at our annual leadership summit. Setup was punctual, audio was spotless, and the livestream ran without a single hitch.",
    initials: "GM",
  },
  {
    id: "t3",
    name: "PST. JOHNSON KITUKU",
    role: "Operations Lead",
    division: "Computer Solutions & IT",
    comment:
      "Their IT team upgraded our office workstations, resolved persistent network bottlenecks, and supplied reliable laptops and audio peripherals. Having one partner for IT and media saves us immense time.",
    initials: "BO",
  },
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: "g1",
    title: "Studio Album Mixing & Mastering Suite",
    category: "music-production",
    description:
      "Full-scale arrangement, vocal tracking, and stereo mastering session on our digital control console.",
    clientOrVenue: "SPLINT MEDIA Control Room",
    imageUrl: "/src/assets/images/splint_studio_console_1795982222700.jpg",
  },
  {
    id: "g2",
    title: "Vocal & Acoustic Studio Recording Project",
    category: "recording",
    description:
      "Clean condenser microphone and low-latency audio interface chain configured for lead vocals and commercial voiceovers.",
    clientOrVenue: "Studio Vocal Booth",
    imageUrl: "/src/assets/images/splint_mic_interface_1795982224324.jpg",
  },
  {
    id: "g3",
    title: "Main Stage Live Sound Engineering",
    category: "live-sound",
    description:
      "Front-of-house digital mixing and high-headroom PA deployment for a full live concert production.",
    clientOrVenue: "Main Arena Production",
    imageUrl: "/src/assets/images/splint_live_stage_1795982222716.jpg",
  },
  {
    id: "g4",
    title: "Auditorium PA & Pro Audio Installation",
    category: "installations",
    description:
      "Permanent line-array speaker rigging, subwoofer tuning, amplifier rack wiring, and wireless microphone integration.",
    clientOrVenue: "Auditorium Installation",
    imageUrl: "/src/assets/images/splint_pro_audio_gear_1795982223983.jpg",
  },
  {
    id: "g5",
    title: "Live Multitrack Concert & Service Recording",
    category: "live-recording",
    description:
      "Redundant multitrack audio capture synchronized with stage feeds for post-production mixing and release.",
    clientOrVenue: "Live Broadcast Rig",
    imageUrl: "/src/assets/images/splint_video_production_1795982223519.jpg",
  },
  {
    id: "g6",
    title: "Multi-Camera Video Production & Livestreaming",
    category: "video-production",
    description:
      "Real-time multi-camera video switching, camera shading, and HD livestream transmission for corporate broadcasts.",
    clientOrVenue: "Media Production Desk",
    imageUrl: "/src/assets/images/splint_video_production_1795982223519.jpg",
  },
  {
    id: "g7",
    title: "Corporate Launch & Concert Stage Management",
    category: "event-management",
    description:
      "Complete technical event production combining stage management, synchronized lighting beams, and FOH audio.",
    clientOrVenue: "Turnkey Event Production",
    imageUrl: "/src/assets/images/splint_live_stage_1795982222716.jpg",
  },
  {
    id: "g8",
    title: "Brand Identity, Web Design & Print Publishing",
    category: "design-printing",
    description:
      "Responsive web portal design alongside commercial brochure, magazine, and large-format banner print production.",
    clientOrVenue: "Creative & Publishing Studio",
    imageUrl: "/src/assets/images/splint_design_printing_1795987282930.jpg",
  },
  {
    id: "g9",
    title: "Enterprise Workstation & Network Deployment",
    category: "installations",
    description:
      "Custom desktop hardware upgrades, OS provisioning, and structured studio/office network rack configuration.",
    clientOrVenue: "IT Engineering Bench",
    imageUrl: "/src/assets/images/splint_it_workstation_1795982223206.jpg",
  },
];
