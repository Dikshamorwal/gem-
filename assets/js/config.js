/**
 * ============================================================================
 * SALIENT SYSTEMS PVT LTD - SINGLE CONFIGURATION & DATA FILE
 * ============================================================================
 */

const APP_CONFIG = {
  // --------------------------------------------------------------------------
  // 1. COMPANY INFORMATION
  // --------------------------------------------------------------------------
  company: {
    name: "Salient Systems Pvt Ltd",
    legalName: "Salient Systems Private Limited",
    tagline: "Information || Transactional || Transformation",
    shortDescription: "Salient Systems Pvt Ltd is a trusted IT solutions and services provider, committed to delivering innovative, reliable and AI-driven solutions that empower businesses to grow, transform and lead in the digital era.",
    aboutText: "Established with a vision to deliver end-to-end IT solutions, Salient Systems Pvt Ltd helps organizations streamline operations, enhance security, automate processes and make smarter decisions using technology and AI. With a team of skilled professionals and technology experts, we provide a wide range of IT services including infrastructure, networking, security, AI & automation, and comprehensive AMC support.",
    
    // Core Metrics
    yearsOfExperience: 5,
    establishedYear: 2016,

    // Credentials & Registration Numbers
    gemSellerId: "GEM-SEL-88745210",
    gemCategory: "OEM & Primary Supplier (IT Hardware & AI Solutions)",
    msmeUdyam: "UDYAM-UP-03-0098765",
    gstin: "09AABCS1234F1Z5",
    panNumber: "AABCS1234F",
    cinNumber: "U72900UP2016PTC234567",
    isoCertifications: ["ISO 9001:2015 (Quality Management)", "ISO 27001:2013 (Information Security)"],
    startupIndiaReg: "DIPP88765",

    // Contact Information
    phonePrimary: "+91 80772 01234",
    phoneSecondary: "+91 120 2890 1234",
    whatsappNumber: "918077201234",
    emailPrimary: "info@salientsystems.in",
    emailSupport: "support@salientsystems.in",
    
    // Address Details
    address: {
      building: "Salient Tech Tower",
      street: "Vasundhara",
      city: "Ghaziabad",
      state: "Uttar Pradesh",
      pincode: "201012",
      country: "India",
      fullAddress: "Ghaziabad, Uttar Pradesh, India"
    },

    // Embedded Map URL
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.7437637812586!2d77.3487!3d28.6657!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM5JzU2LjUiTiA3N8KwMjAnMDcuMyJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",

    social: {
      twitter: "https://twitter.com/salient_systems",
      instagram: "https://instagram.com/salientsystems",
      youtube: "https://youtube.com/c/salientsystems"
    },

    mission: "To deliver innovative and reliable IT solutions that drive efficiency, productivity and growth.",
    vision: "To be a leading IT solutions partner, empowering businesses with AI-driven transformation.",
    purpose: "To simplify technology and create value for businesses and communities.",
    team: "A team of experienced and certified professionals dedicated to your success.",
    approach: "Client-first approach with quality, security, transparency and continuous improvement.",
    promise: "Reliable solutions, timely delivery and 24/7 support you can always count on.",
    
    whyChooseUsPoints: [
      {
        title: "Experienced & Certified Professionals",
        desc: "Our team of highly skilled and industry-certified engineers ensure world-class solution design and seamless implementation."
      },
      {
        title: "Tailored Solutions for Your Business",
        desc: "We understand that one size doesn't fit all. We craft bespoke IT and AI solutions aligned with your unique business goals."
      },
      {
        title: "Reliable Support & Quick Response",
        desc: "With 24/7 technical helpdesk and proactive maintenance, we resolve issues rapidly to guarantee zero downtime."
      },
      {
        title: "Quality, Security & Compliance Assured",
        desc: "Adherence to international standards (ISO 9001, ISO 27001) guarantees robust, secure, and compliant deployments."
      }
    ],

    coreValues: [
      {
        title: "INTEGRITY",
        desc: "We believe in honesty, transparency and ethical business."
      },
      {
        title: "CUSTOMER FOCUS",
        desc: "Our customers' success is at the heart of everything we do."
      },
      {
        title: "INNOVATION",
        desc: "We embrace new technologies to deliver smarter solutions."
      },
      {
        title: "QUALITY",
        desc: "We are committed to excellence in service and support."
      },
      {
        title: "TEAMWORK",
        desc: "We collaborate, support and grow together as one team."
      }
    ]
  },

  // --------------------------------------------------------------------------
  // 2. HERO SECTION
  // --------------------------------------------------------------------------
  hero: {
    badgeText: "Trusted IT Solutions Partner | ISO 9001 & 27001 Certified",
    headingMain: "SMARTER IT SOLUTIONS",
    headingGradient: "STRONGER BUSINESSES",
    subheading: "Empowering Organizations with Innovative IT Solutions & Services",
    primaryCtaText: "EXPLORE OUR SOLUTIONS",
    secondaryCtaText: "GET IN TOUCH",
    downloadProfileText: "Download Profile",
    downloadCatalogText: "Product Catalogue",
    
    quickPills: [
      { icon: "users", text: "Expert Team" },
      { icon: "shield", text: "Reliable Solutions" },
      { icon: "support", text: "End-to-End Support" },
      { icon: "lock", text: "Secure & Scalable" },
      { icon: "smile", text: "Customer First" }
    ]
  },

  // --------------------------------------------------------------------------
  // 3. STATISTICAL ACHIEVEMENTS (Animated Counters)
  // --------------------------------------------------------------------------
  stats: [
    { label: "YEARS OF EXPERIENCE", count: 5, suffix: "+", description: "In IT & AI solutions industry" },
    { label: "HAPPY CLIENTS", count: 50, suffix: "+", description: "Corporates, government & institutions" },
    { label: "PROJECTS COMPLETED", count: 155, suffix: "+", description: "Successful deployments nationwide" },
    { label: "SUPPORT AVAILABLE", count: 24, suffix: "/7", description: "Round-the-clock proactive helpdesk" },
    { label: "AMC CONTRACTS", count: 500, suffix: "+", description: "Active system maintenance SLA agreements" }
  ],

  // --------------------------------------------------------------------------
  // 4. GeM REGISTRATION & GOVERNMENT CREDENTIALS
  // --------------------------------------------------------------------------
  credentials: [
    {
      id: "gem",
      title: "GeM Verified Seller",
      badge: "Active Vendor",
      code: "GEM-SEL-88745210",
      description: "Registered OEM & primary seller category for IT Hardware, Office Automation & Networking Equipment.",
      icon: "gem-seal"
    },
    {
      id: "msme",
      title: "MSME Udyam Registered",
      badge: "Micro & Small Enterprise",
      code: "UDYAM-UP-03-0098765",
      description: "Eligible for tender fee waiver, EMD exemptions, and priority procurement benefits under Govt rules.",
      icon: "building-library"
    },
    {
      id: "gstin",
      title: "GST Compliant",
      badge: "Verified Regular",
      code: "09AABCS1234F1Z5",
      description: "Instant tax invoice generation with E-Way Bill support for all shipments.",
      icon: "receipt-tax"
    },
    {
      id: "iso9001",
      title: "ISO 9001:2015",
      badge: "Quality Management",
      code: "Cert No: QMS-2026-9901",
      description: "Certified operational processes ensuring top-tier product delivery, warranty compliance, and post-sales SLA.",
      icon: "award"
    }
  ],

  // --------------------------------------------------------------------------
  // 5. PRODUCT CATEGORIES & ITEMS
  // --------------------------------------------------------------------------
  productCategories: [
    { id: "all", name: "All Products" },
    { id: "computing", name: "Laptops & Desktops" },
    { id: "enterprise", name: "Servers & Storage" },
    { id: "printing", name: "Printers & Scanners" },
    { id: "networking", name: "Networking & Fiber" },
    { id: "security", name: "CCTV & Biometrics" },
    { id: "power", name: "UPS & Power Backups" }
  ],

  products: [
    {
      id: "prod-1",
      name: "Enterprise Commercial Laptops",
      category: "computing",
      brands: ["HP", "Dell", "Lenovo", "ASUS"],
      shortDesc: "High-durability Intel Core i5/i7/i9 & AMD Ryzen Pro laptops designed for government and enterprise power users.",
      features: [
        "Intel Core i5 / i7 / i9 or AMD Ryzen 7 PRO",
        "16GB / 32GB DDR5 RAM, 512GB / 1TB NVMe SSD",
        "Military Grade Durability & High Reliability",
        "TPM 2.0 Security Chip & Fingerprint Reader"
      ],
      gemCategory: "Laptops (Q3 / Q4 Standards)",
      image: "laptop.svg",
      inStock: true
    },
    {
      id: "prod-2",
      name: "All-in-One & Desktop Computers",
      category: "computing",
      brands: ["Dell", "HP", "Lenovo", "ASUS"],
      shortDesc: "Space-saving All-in-One PCs and mini/tower desktops for administrative offices, bank counters, and computer labs.",
      features: [
        "21.5 / 23.8-inch Full HD Anti-Glare IPS Display",
        "Intel Core i3 / i5 / i7 Processor Options",
        "Dual Storage support: SSD + High-capacity HDD",
        "Internal Speakers, HD Webcam & Dual Mics"
      ],
      gemCategory: "Desktop Computers & AIOs",
      image: "desktop.svg",
      inStock: true
    },
    {
      id: "prod-3",
      name: "Rack & Tower Servers",
      category: "enterprise",
      brands: ["Dell PowerEdge", "HPE ProLiant", "Lenovo ThinkSystem"],
      shortDesc: "Scalable rack servers designed for data centers, databases, virtualization, and ERP deployments.",
      features: [
        "Dual Intel Xeon Scalable or AMD EPYC Processors",
        "Hot-swappable SAS/SATA/NVMe SSD Drives with Hardware RAID",
        "Redundant Hot-Plug Power Supplies (1+1)",
        "Out-of-band management (iDRAC / iLO)"
      ],
      gemCategory: "Servers (Rack / Tower)",
      image: "server.svg",
      inStock: true
    },
    {
      id: "prod-4",
      name: "Multi-Function Printers & Scanners",
      category: "printing",
      brands: ["Canon", "HP", "Epson", "Brother"],
      shortDesc: "Heavy-duty monochrome & color laser printers, duplex scanners, and high-speed network MFP devices.",
      features: [
        "Print, Scan, Copy & Fax Multi-Functionality",
        "High print speeds up to 45 PPM with Auto Duplex",
        "Network Ethernet & Wireless Printing support",
        "High yield original toner cartridges"
      ],
      gemCategory: "Multi-Function Machines (Printers)",
      image: "printer.svg",
      inStock: true
    },
    {
      id: "prod-5",
      name: "Managed Switches & Routers",
      category: "networking",
      brands: ["Cisco", "D-Link", "TP-Link"],
      shortDesc: "Layer 2 / Layer 3 managed PoE+ Gigabit switches, core routers, and outdoor Wi-Fi access points.",
      features: [
        "24 / 48 Port Gigabit PoE+ with 10G SFP+ Uplinks",
        "High PoE Power Budget (Up to 740W)",
        "VLAN, QoS, IGMP Snooping & Hardware Security",
        "Centralized Cloud & CLI Management"
      ],
      gemCategory: "Network Switches & Routers",
      image: "networking.svg",
      inStock: true
    },
    {
      id: "prod-6",
      name: "IP CCTV & Video Surveillance",
      category: "security",
      brands: ["Hikvision", "CP Plus", "Dahua"],
      shortDesc: "High-definition 4K IP Dome & Bullet cameras, NVR recorders, and perimeter surveillance systems.",
      features: [
        "4MP / 8MP 4K Night-Vision Ultra HD Optics",
        "AI Motion Detection, Facial Recognition & Perimeter Alarm",
        "Weatherproof IP67 & Vandal-proof IK10 Enclosures",
        "H.265+ High Efficiency Video Compression"
      ],
      gemCategory: "CCTV Surveillance Systems",
      image: "cctv.svg",
      inStock: true
    }
  ],

  // --------------------------------------------------------------------------
  // 6. BRANDS WE DEAL IN
  // --------------------------------------------------------------------------
  brands: [
    { name: "Dell Technologies", category: "Laptops, Servers & Workstations", logoText: "DELL", color: "#0076CE" },
    { name: "HP", category: "Laptops, Desktops & Printers", logoText: "HP", color: "#0096D6" },
    { name: "Lenovo", category: "ThinkPad, Desktops & Servers", logoText: "Lenovo", color: "#E2231A" },
    { name: "ASUS", category: "Laptops & Monitors", logoText: "ASUS", color: "#00539B" },
    { name: "Epson", category: "EcoTank Printers & Projectors", logoText: "EPSON", color: "#003399" },
    { name: "Dahua", category: "IP Surveillance Solutions", logoText: "dahua", color: "#E2231A" },
    { name: "CP Plus", category: "Security Systems", logoText: "CP PLUS", color: "#D32F2F" },
    { name: "Zebronics", category: "Accessories & Peripherals", logoText: "ZEBRONICS", color: "#000000" }
  ],

  // --------------------------------------------------------------------------
  // 7. SOLUTIONS GRID (12 solutions as shown in Ref Image 3)
  // --------------------------------------------------------------------------
  solutions: [
    {
      id: "sol-1",
      title: "IT INFRASTRUCTURE SOLUTIONS",
      shortDesc: "End-to-end infrastructure planning, implementation & support.",
      longDesc: "End-to-end infrastructure design, deployment and support including servers, storage, virtualization and cloud infrastructure.",
      icon: "server",
      color: "blue"
    },
    {
      id: "sol-2",
      title: "NETWORKING SOLUTIONS",
      shortDesc: "Structured cabling, network setup, wireless solutions & maintenance.",
      longDesc: "Structured cabling, wireless networks, switches, firewalls, load balancing and network security solutions.",
      icon: "network-wired",
      color: "emerald"
    },
    {
      id: "sol-3",
      title: "COMMUNICATION SOLUTIONS",
      shortDesc: "EPABX systems, VoIP, intercom & unified communication.",
      longDesc: "EPABX systems, VoIP, video conferencing, intercom and unified communication solutions.",
      icon: "phone",
      color: "purple"
    },
    {
      id: "sol-4",
      title: "CCTV & SECURITY SOLUTIONS",
      shortDesc: "Advanced surveillance, access control & security management.",
      longDesc: "Advanced surveillance systems, access control, biometric solutions and integrated security management.",
      icon: "cctv",
      color: "orange"
    },
    {
      id: "sol-5",
      title: "CLOUD & DATA CENTER SOLUTIONS",
      shortDesc: "Cloud migration, data center setup, disaster recovery & backup.",
      longDesc: "Cloud migration, data center setup, disaster recovery, backup and high availability solutions.",
      icon: "cloud",
      color: "cyan"
    },
    {
      id: "sol-6",
      title: "MANAGED IT SERVICES",
      shortDesc: "AMC, remote monitoring, helpdesk support & proactive maintenance.",
      longDesc: "Remote monitoring, helpdesk support, system maintenance and proactive IT management services.",
      icon: "support",
      color: "blue"
    },
    {
      id: "sol-7",
      title: "AI & AUTOMATION SOLUTIONS",
      shortDesc: "AI-powered automation, machine learning & analytics.",
      longDesc: "AI-powered automation, machine learning, intelligent analytics and process automation to improve efficiency and decision-making.",
      icon: "cpu",
      color: "indigo"
    },
    {
      id: "sol-8",
      title: "DIGITAL WORKPLACE SOLUTIONS",
      shortDesc: "Smart office solutions, collaboration tools & productivity systems.",
      longDesc: "Modern workplace solutions including collaboration tools, endpoint management and productivity solutions.",
      icon: "desktop",
      color: "purple"
    },
    {
      id: "sol-9",
      title: "DATA MANAGEMENT SOLUTIONS",
      shortDesc: "Database design, data integration & business intelligence.",
      longDesc: "Database design, data integration, database management and business intelligence solutions.",
      icon: "database",
      color: "emerald"
    },
    {
      id: "sol-10",
      title: "PRINT & DOCUMENT SOLUTIONS",
      shortDesc: "Printers, MFPs, document management & digitization solutions.",
      longDesc: "Printers, MFPs, document management, scanning and digitization solutions for businesses.",
      icon: "printer",
      color: "orange"
    },
    {
      id: "sol-11",
      title: "CYBER SECURITY SOLUTIONS",
      shortDesc: "Endpoint security, threat detection & compliance driven security.",
      longDesc: "Endpoint security, threat detection, vulnerability assessment and compliance driven security solutions.",
      icon: "shield",
      color: "blue"
    },
    {
      id: "sol-12",
      title: "IT EVENT & SUPPORT SOLUTIONS",
      shortDesc: "IT support for events, system setup & technical resources.",
      longDesc: "IT support for events, system setup, on-site support and technical resources on demand.",
      icon: "calendar",
      color: "purple"
    }
  ],

  // --------------------------------------------------------------------------
  // 8. OUR APPROACH (Methodology timeline from Image 3)
  // --------------------------------------------------------------------------
  approach: [
    { step: 1, name: "CONSULT", desc: "Understanding your business needs", icon: "chat" },
    { step: 2, name: "PLAN", desc: "Designing the right solution architecture", icon: "document" },
    { step: 3, name: "IMPLEMENT", desc: "Seamless deployment with best practices", icon: "cog" },
    { step: 4, name: "MANAGE", desc: "Proactive monitoring and management", icon: "monitor" },
    { step: 5, name: "IMPROVE", desc: "Continuous optimization for better results", icon: "chart" }
  ],

  // --------------------------------------------------------------------------
  // 9. WHY PARTNER WITH US? / WHY CHOOSE US?
  // --------------------------------------------------------------------------
  partnerPoints: [
    { title: "Experienced Team", desc: "Skilled & certified professionals", icon: "users" },
    { title: "Customized Solutions", desc: "Tailored solutions for your unique needs", icon: "settings" },
    { title: "Reliable Support", desc: "24/7 support for uninterrupted operations", icon: "clock" },
    { title: "Cost Effective", desc: "Optimal solutions that deliver maximum value", icon: "rupee" },
    { title: "Proven Track Record", desc: "155+ successful projects across industries", icon: "badge" }
  ],

  // --------------------------------------------------------------------------
  // 10. FAQs
  // --------------------------------------------------------------------------
  faqs: [
    {
      q: "How can I purchase IT hardware or solutions from Salient Systems Pvt Ltd?",
      a: "You can purchase directly on the Government e-Marketplace (GeM) portal by searching for our GeM Seller ID 'GEM-SEL-88745210' or by sending us an inquiry to info@salientsystems.in. We offer both custom layouts, public tenders, and offline direct supplies."
    },
    {
      q: "Do you provide comprehensive Annual Maintenance Contracts (AMC)?",
      a: "Yes! We specialize in comprehensive and non-comprehensive AMC contracts with guaranteed SLAs, resident engineer services, and round-the-clock proactive helpdesk support."
    },
    {
      q: "Are your solutions compliant with national and international standards?",
      a: "Absolutely. We are certified under ISO 9001:2015 for quality operations and ISO 27001 for data and information security management."
    }
  ],

  // --------------------------------------------------------------------------
  // 11. SEO METADATA
  // --------------------------------------------------------------------------
  seo: {
    metaTitle: "Salient Systems Pvt Ltd | Smarter IT Solutions, Stronger Businesses",
    metaDescription: "Salient Systems Pvt Ltd is a trusted IT solutions and services provider offering networking, infrastructure, cyber security, AI solutions, AMC, and CCTV surveillance systems.",
    keywords: "Salient Systems, IT Infrastructure, Cyber Security, Managed IT Services, AI Solutions Ghaziabad, AMC services India",
    ogTitle: "Salient Systems Pvt Ltd - Smarter IT Solutions",
    ogDescription: "Empowering Organizations with Innovative IT Solutions & Services.",
    ogImage: "assets/images/og-banner.jpg",
    siteUrl: "https://www.salientsystems.in"
  }
};

// Make accessible globally
if (typeof window !== "undefined") {
  window.APP_CONFIG = APP_CONFIG;
}
