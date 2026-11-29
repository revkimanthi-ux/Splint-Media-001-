import {
  ServiceDivision,
  ProductItem,
  EquipmentHirePackage,
  NewsPost,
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
    title: "MUSIC RECORDING & PRODUCTION",
    subtitle:
      "Precision vocal recording, music arrangement, mixing, mastering, sound design, and commercial jingles engineered for broadcast-ready impact.",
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
    title: "LIVE RECORDING & MEDIA PRODUCTION",
    subtitle:
      "Live multitrack audio recording, concert and church service capture, video production, multi-camera switching, livestreaming, and event photography.",
    imageUrl: "/src/assets/images/splint_video_production_1795982223519.jpg",
    ctaText: "OUR PORTFOLIO",
    ctaPage: "portfolio",
  },
  {
    id: "slide-6",
    title: "EVENT MANAGEMENT & PRODUCTION",
    subtitle:
      "End-to-end technical event production, stage management, sound and lighting coordination for corporate events, concerts, conferences, and launches.",
    imageUrl: "/src/assets/images/splint_live_stage_1795982222716.jpg",
    ctaText: "GET A QUOTE",
    ctaPage: "contact",
  },
];

export const DIVISIONS_DATA: ServiceDivision[] = [
  {
    id: "music-production",
    code: "DIVISION A",
    name: "Music Recording & Production",
    category: "Division A • Studio & Audio",
    tagline: "Studio-Grade Recording, Mixing, Mastering & Sound Design",
    summary:
      "Professional music and vocal recording, arrangement, mixing, mastering, sound design, and commercial audio production.",
    overview:
      "SPLINT MEDIA operates a dedicated studio production environment engineered for clarity, depth, and artistic precision. Whether capturing solo vocalists, full instrumental arrangements, or commercial brand jingles, our engineers combine acoustic excellence with modern digital workflows to deliver release-ready masters.",
    services: [
      "Professional music recording",
      "Vocal recording",
      "Music arrangement and composition",
      "Music production",
      "Mixing and mastering",
      "Audio editing and sound design",
      "Jingles and commercial audio production",
    ],
    deliverables: [
      "Studio Recording & Tracking Sessions",
      "Broadcast-Ready Stereo & Stem Masters",
      "Commercial Radio & Brand Audio Jingles",
      "Podcast, Voiceover & Sound Design Packages",
      "Custom Beat & Instrumental Arrangement",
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
    id: "live-recording",
    code: "DIVISION D",
    name: "Live Recording & Media Production",
    category: "Division D • Broadcast & Visuals",
    tagline: "Multitrack Live Capture, Video Production & Livestreaming",
    summary:
      "Live multitrack audio recording, concert, church and conference coverage, video production, livestreaming, video switching, and post-production.",
    overview:
      "Capturing live energy requires rock-solid redundancy and synchronized audio-visual precision. SPLINT MEDIA deploys mobile multitrack audio rigs alongside multi-camera video switching and broadcast encoders to deliver crisp livestreams, concert films, conference archives, and polished post-production edits.",
    services: [
      "Live multitrack audio recording",
      "Concert and church service recording",
      "Conference recording",
      "Video production",
      "Event photography",
      "Livestreaming",
      "Video switching",
      "Audio post-production and media coverage",
    ],
    deliverables: [
      "Isolated Multitrack Live Audio Capture & Mixing",
      "Multi-Camera Live Video Switching & Broadcast",
      "High-Definition Livestreaming Production",
      "Event Photography & Highlight Media Coverage",
      "Full Audio & Video Post-Production Editing",
    ],
    imageUrl: "/src/assets/images/splint_video_production_1795982223519.jpg",
  },
  {
    id: "event-management",
    code: "DIVISION E",
    name: "Event Management & Production",
    category: "Division E • Live Stage & Events",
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
    name: "Daniel K.",
    role: "Recording Artist & Producer",
    division: "Music Recording & Production",
    comment:
      "SPLINT MEDIA brought our entire EP to life—from vocal tracking and arrangement to the final master. The acoustic clarity in their studio and the precision of their engineers are unmatched.",
    initials: "DK",
  },
  {
    id: "t2",
    name: "Grace M.",
    role: "Corporate Events Coordinator",
    division: "Sound Hire & Event Production",
    comment:
      "We engaged SPLINT MEDIA for sound system hire, stage management, and live video switching at our annual leadership summit. Setup was punctual, audio was spotless, and the livestream ran without a single hitch.",
    initials: "GM",
  },
  {
    id: "t3",
    name: "Brian O.",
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
    title: "Enterprise Workstation & Network Deployment",
    category: "installations",
    description:
      "Custom desktop hardware upgrades, OS provisioning, and structured studio/office network rack configuration.",
    clientOrVenue: "IT Engineering Bench",
    imageUrl: "/src/assets/images/splint_it_workstation_1795982223206.jpg",
  },
];

export const NEWS_DATA: NewsPost[] = [
  {
    id: "news-1",
    title: "Integrated Sound System Hire & Pro Audio Sales Expansion",
    date: "November 15, 2026",
    category: "Announcement",
    summary:
      "SPLINT MEDIA expands its inventory of digital mixing consoles, PA speakers, subwoofers, amplifiers, and wireless systems for both outright sales and event hire.",
    content:
      "SPLINT MEDIA continues to bridge technology and creativity by expanding our professional audio division. Clients can now source studio monitors, audio interfaces, condenser and wireless microphones, power amplifiers, and digital mixing consoles for permanent purchase or book turnkey sound system hire packages with full technical engineering support.\n\nWhether outfitting a new worship space, upgrading a production studio, or staging an outdoor festival, our team provides tailored equipment recommendations, configuration, and on-site technical support.",
    imageUrl: "/src/assets/images/splint_pro_audio_gear_1795982223983.jpg",
    tags: ["ProAudio", "EquipmentHire", "EquipmentSales"],
  },
  {
    id: "news-2",
    title: "Multi-Camera Livestreaming & Live Multitrack Capture Suite",
    date: "October 28, 2026",
    category: "News",
    summary:
      "Our Live Recording & Media Production team now deploys synchronized multitrack audio and multi-camera video switching for conferences, concerts, and church services.",
    content:
      "Live events deserve broadcast-grade reliability. SPLINT MEDIA's mobile live production rig integrates isolated multitrack audio capture with multi-camera video switching and dedicated broadcast mixing.\n\nFrom corporate summits and product launches to live concert recordings and church services, clients receive both seamless live streams and clean post-production stems ready for archival or release.",
    imageUrl: "/src/assets/images/splint_video_production_1795982223519.jpg",
    tags: ["LiveRecording", "Livestreaming", "VideoProduction"],
  },
  {
    id: "news-3",
    title: "Studio Upgrades, Workstation Servicing & Commercial Audio Production",
    date: "October 10, 2026",
    category: "Event",
    summary:
      "Combining our IT Engineering lab and Music Production studio to keep creators, studios, and businesses operating at peak performance.",
    content:
      "At SPLINT MEDIA, our Computer Solutions & IT division works hand-in-hand with our Music Recording & Production team. Beyond desktop and laptop repairs, SSD/RAM upgrades, OS setup, and office networking, we supply studio-ready computers, accessories, and peripherals.\n\nBook a studio session for vocal tracking, mixing, mastering, or commercial jingles, or schedule hardware diagnostics and IT consultancy for your organization.",
    imageUrl: "/src/assets/images/splint_it_workstation_1795982223206.jpg",
    tags: ["ITSolutions", "MusicProduction", "TechnologyMeetsCreativity"],
  },
];
