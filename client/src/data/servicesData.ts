export interface ServiceDetailItem {
  slug: string;
  number: string;
  title: string;
  tagline: string;
  heroImage: string;
  caseStudyImage: string;
  relatedProjectName: string;
  relatedProjectLink: string;
  description: string;
  overview: string;
  impactMetrics: { value: string; label: string }[];
  deliverables: string[];
  pillars: { title: string; detail: string }[];
  roadmap: { phase: string; title: string; timeline: string; detail: string }[];
  techStack: string[];
  guarantees: string[];
}

export const servicesData: ServiceDetailItem[] = [
  {
    slug: "web-development",
    number: "01",
    title: "Web Development",
    tagline: "High-performance websites, scalable SaaS platforms & enterprise client portals engineered with clean code.",
    heroImage: "/assets/service-web-dev.jpg",
    caseStudyImage: "/assets/project-velearn.jpg",
    relatedProjectName: "VeLearn Education Platform",
    relatedProjectLink: "https://velearn.in",
    description: "Custom web applications, responsive customer portals, and high-concurrency SaaS platforms built with modern TypeScript and reactive frameworks.",
    overview: "Mizira Digital engineers bespoke web applications that blend consumer-grade beauty with enterprise resilience. From client-facing customer portals to complex SaaS platforms, we architect scalable microservices, high-speed single page applications (SPAs), and server-side rendered (SSR) web experiences that handle traffic spikes with zero lag.",
    impactMetrics: [
      { value: "99.99%", label: "Production Uptime" },
      { value: "< 0.8s", label: "Core Web Vitals LCP" },
      { value: "10k+", label: "Concurrent Users Tested" },
      { value: "100%", label: "Full Code Ownership" },
    ],
    deliverables: [
      "Custom SaaS platforms & customer portals",
      "React, Next.js & TypeScript frontends",
      "Robust REST & GraphQL APIs and microservices",
      "Sub-second load speeds & 99.9% uptime SLA",
      "Secure user authentication (OAuth, JWT, RBAC)",
      "Automated CI/CD deployment on AWS / Google Cloud",
    ],
    pillars: [
      {
        title: "Modern Frontend Architecture",
        detail: "Next.js, React, and TypeScript frontends engineered with fluid responsive design, sub-second route transitions, and accessible UI components.",
      },
      {
        title: "Resilient Backend & APIs",
        detail: "Clean Node.js, Express, and microservice architectures with documented REST & GraphQL endpoints, rate-limiting, and error handling.",
      },
      {
        title: "High-Throughput Databases",
        detail: "PostgreSQL, MySQL, and Redis caching layers optimized for instant querying, connection pooling, and strict ACID transaction compliance.",
      },
      {
        title: "Cloud Infrastructure & CI/CD",
        detail: "AWS, Google Cloud, and Cloudflare edge deployments containerized with Docker, featuring automated GitHub Actions testing and zero-downtime releases.",
      },
      {
        title: "Enterprise Security by Default",
        detail: "OWASP Top 10 mitigation, CSRF/XSS protection, encrypted environment vaults, and SSL/TLS cipher suites ensuring customer data safety.",
      },
      {
        title: "Full IP Ownership & Documentation",
        detail: "You own 100% of the clean, commented source code, complete Swagger/Postman API documentation, and architecture diagrams with zero lock-in.",
      },
    ],
    roadmap: [
      {
        phase: "Phase 1",
        title: "Architecture & Prototyping",
        timeline: "Weeks 1–2",
        detail: "Requirements discovery, database schema modeling, user journeys, interactive Figma prototypes, and tech stack specification.",
      },
      {
        phase: "Phase 2",
        title: "Sprint-Based Engineering",
        timeline: "Weeks 3–5",
        detail: "Modular component engineering, API integrations, responsive styling across mobile/tablet/desktop, and weekly preview builds.",
      },
      {
        phase: "Phase 3",
        title: "Security & Load Testing",
        timeline: "Week 6",
        detail: "Penetration tests, Lighthouse 95+ score optimization, simulated 10,000-user concurrency stress testing, and cross-browser QA.",
      },
      {
        phase: "Phase 4",
        title: "Cloud Launch & Warranty",
        timeline: "Week 7+",
        detail: "Production domain cutover, Cloudflare SSL setup, Google Search Console indexing, staff onboarding, and 90-day active warranty.",
      },
    ],
    techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Docker", "AWS", "Cloudflare"],
    guarantees: ["Sub-Second Latency Targets", "Zero Per-Seat SaaS Taxes", "90-Day Bug Warranty", "Direct Senior Engineer Access"],
  },
  {
    slug: "mobile-app-development",
    number: "02",
    title: "Mobile App Development",
    tagline: "Intuitive, high-speed iOS and Android applications engineered for fluid 60 FPS performance, offline reliability, and delightful UX.",
    heroImage: "/assets/service-mobile-app.jpg",
    caseStudyImage: "/assets/project-sarah.jpg",
    relatedProjectName: "Sarah Luxury Lifestyle",
    relatedProjectLink: "https://www.sarahluxurylifestyle.com/",
    description: "Native-feel cross-platform mobile apps for iOS and Android with push notifications, offline syncing, biometric security, and app store deployment.",
    overview: "We create mobile applications that users love to open every single day. Using React Native and Flutter, we deliver native performance across iOS and Android with a single clean codebase—reducing time to market by 50% without compromising on buttery-smooth 60 FPS interactions, offline reliability, or biometric security.",
    impactMetrics: [
      { value: "60 FPS", label: "Fluid Gesture Animations" },
      { value: "iOS & Android", label: "Unified Cross-Platform" },
      { value: "Offline-First", label: "Local Database Sync" },
      { value: "100%", label: "App Store Approval Rate" },
    ],
    deliverables: [
      "Cross-platform iOS & Android mobile apps",
      "Native React Native & Flutter architecture",
      "Push notifications, deep links & biometric login",
      "Offline-first local database caching & sync",
      "In-app purchases, payment gateways & subscriptions",
      "End-to-end App Store & Google Play launch",
    ],
    pillars: [
      {
        title: "Cross-Platform Performance",
        detail: "Unified React Native & Flutter architecture with native Swift (iOS) and Kotlin (Android) bridges for seamless hardware acceleration.",
      },
      {
        title: "Offline-First & Local Storage",
        detail: "Instant UI responsiveness with optimistic local updates, SQLite/MMKV storage, and automatic background sync when internet restores.",
      },
      {
        title: "Push Notifications & Deep Links",
        detail: "Firebase Cloud Messaging (FCM) and Apple APNs with rich interactive notifications and marketing deep link routing.",
      },
      {
        title: "Biometric & Secure Vault",
        detail: "Apple Face ID, Touch ID, Android Biometrics, and hardware Keychain/Keystore cryptographic token storage.",
      },
      {
        title: "Payment Gateways & Subscriptions",
        detail: "Apple In-App Purchases, Google Play Billing, Razorpay Mobile SDK, Stripe, and RevenueCat subscription synchronization.",
      },
      {
        title: "Automated Store Publishing",
        detail: "Fastlane automated build pipelines, TestFlight beta distribution, Google Play Internal Testing, and app store review compliance.",
      },
    ],
    roadmap: [
      {
        phase: "Phase 1",
        title: "UX Flows & Touch Prototypes",
        timeline: "Weeks 1–2",
        detail: "Touch targets, gestures, Figma interactive mobile prototypes, native capability requirements, and API contract mapping.",
      },
      {
        phase: "Phase 2",
        title: "Core Mobile App Engineering",
        timeline: "Weeks 3–5",
        detail: "State management, navigation stack, screen layouts, device camera/GPS permissions, and offline database synchronization.",
      },
      {
        phase: "Phase 3",
        title: "Device Lab Testing & Beta",
        timeline: "Week 6",
        detail: "Testing across 20+ physical iOS and Android screen resolutions, battery consumption profiling, and private TestFlight beta testing.",
      },
      {
        phase: "Phase 4",
        title: "App Store Go-Live",
        timeline: "Week 7+",
        detail: "Submission to Apple App Store and Google Play Store, handling compliance requirements, crash analytics setup with Sentry, and updates.",
      },
    ],
    techStack: ["React Native", "Flutter", "Expo", "Swift", "Kotlin", "Firebase", "SQLite", "RevenueCat", "TestFlight"],
    guarantees: ["Native 60 FPS Fluidity", "100% App Store Approval Guarantee", "Offline Caching Built-in", "Crash-Free Rating > 99.8%"],
  },
  {
    slug: "ecommerce-platforms",
    number: "03",
    title: "E-Commerce Platforms",
    tagline: "High-converting online storefronts, multi-vendor marketplaces, frictionless checkouts, and real-time inventory management.",
    heroImage: "/assets/service-ecommerce.jpg",
    caseStudyImage: "/assets/project-blueberries.jpg",
    relatedProjectName: "Blueberries Clothing",
    relatedProjectLink: "https://www.blueberriesclothing.com/",
    description: "High-converting D2C and B2B e-commerce stores featuring instant search, frictionless checkout, automated inventory sync, and WhatsApp order tracking.",
    overview: "Modern e-commerce requires far more than listing products. Mizira Digital designs high-velocity shopping experiences that eliminate checkout friction, recover abandoned carts, and turn first-time visitors into repeat brand advocates. From custom headless Shopify stores to bespoke multi-vendor marketplaces, our commerce builds drive immediate revenue.",
    impactMetrics: [
      { value: "+38%", label: "Average Checkout Conversion" },
      { value: "< 1.2s", label: "Catalog Filter Response" },
      { value: "Multi-Gateway", label: "Razorpay, Stripe & UPI" },
      { value: "Automated", label: "WhatsApp Order Updates" },
    ],
    deliverables: [
      "Custom D2C storefronts & Shopify Plus",
      "Razorpay, Stripe, Cashfree & UPI checkouts",
      "Automated inventory, order & warehouse sync",
      "Abandoned cart recovery & WhatsApp updates",
      "Instant faceted search, filters & product reviews",
      "Shiprocket & courier logistics integration",
    ],
    pillars: [
      {
        title: "Frictionless Checkout Funnel",
        detail: "1-step checkout, UPI QR & intent, credit/debit cards, net banking, COD with OTP verification, and instant auto-fill addresses.",
      },
      {
        title: "Instant Faceted Search & Filters",
        detail: "Sub-second filtering by category, size, price, color, and availability with instant responsive drawer updates.",
      },
      {
        title: "Automated Multi-Warehouse Inventory",
        detail: "Real-time stock reservation, backorder controls, and automatic synchronization with offline retail counters or warehouses.",
      },
      {
        title: "Cart Recovery & WhatsApp Automation",
        detail: "Triggered WhatsApp, SMS, and email automations with recovery discount links sent to shoppers who abandon cart.",
      },
      {
        title: "Logistics & Shipping Aggregators",
        detail: "Automatic courier dispatch with Shiprocket, Delhivery, and Bluedart, including automated airway bill (AWB) generation.",
      },
      {
        title: "Core Web Vitals & Speed Optimization",
        detail: "Next-gen WebP/AVIF image compression, server-rendered product pages, and edge caching ensuring sub-second page loads.",
      },
    ],
    roadmap: [
      {
        phase: "Phase 1",
        title: "Catalog Architecture & Brand UX",
        timeline: "Weeks 1–2",
        detail: "Category taxonomy, variant attributes, checkout journey mapping, payment gateway merchant setup, and high-conversion wireframes.",
      },
      {
        phase: "Phase 2",
        title: "Storefront Engineering",
        timeline: "Weeks 3–4",
        detail: "Custom product pages, cart drawer, discount coupon engines, dynamic upsells, and payment gateway SDK integrations.",
      },
      {
        phase: "Phase 3",
        title: "Real Transaction Testing",
        timeline: "Week 5",
        detail: "Live test purchases across UPI, cards, and net banking, invoice PDF generation testing, refund flows, and logistics API verification.",
      },
      {
        phase: "Phase 4",
        title: "Go-Live & Growth Launch",
        timeline: "Week 6+",
        detail: "Domain switch, Google Merchant Center product feed integration, Meta Pixel tracking, staff training, and revenue analytics dashboard.",
      },
    ],
    techStack: ["Shopify Plus", "Next.js Commerce", "WooCommerce", "Razorpay", "Stripe", "Shiprocket", "Tailwind CSS", "Algolia"],
    guarantees: ["Zero Checkout Lag", "PCI-DSS Safe Payments", "Sub-Second Product Loads", "Automated WhatsApp Tracking"],
  },
  {
    slug: "custom-crm-systems",
    number: "04",
    title: "Custom CRM & Systems",
    tagline: "Bespoke operations software, visual sales pipelines, staff shift matrices, and workflow automations tailored exactly to your team.",
    heroImage: "/assets/service-crm-systems.jpg",
    caseStudyImage: "/assets/project-arun.jpg",
    relatedProjectName: "Hotel Arun Internationaal PMS",
    relatedProjectLink: "https://www.aruninternationaal.com/",
    description: "Enterprise operations software, PMS hotel booking matrixes, equipment dispatch registers, and tailored staff CRM with zero per-seat licensing fees.",
    overview: "Off-the-shelf software forces your business to adapt to someone else's rigid rules while charging you expensive monthly per-seat licensing fees. Mizira Digital builds custom CRM, ERP, and operations management software designed 100% around your team's exact workflow—giving you full control, absolute data privacy, and zero monthly SaaS taxes.",
    impactMetrics: [
      { value: "100%", label: "Custom to Your Exact Flow" },
      { value: "₹0", label: "Zero Per-Seat Monthly Fees" },
      { value: "Multi-Role", label: "Granular RBAC Security" },
      { value: "Real-Time", label: "Live Room & Asset Matrix" },
    ],
    deliverables: [
      "Tailored CRM & internal business software",
      "Role-based access control (Admin, Staff, Manager)",
      "Live room, equipment & inventory matrices",
      "Automated WhatsApp, SMS & email workflows",
      "Daily revenue telemetry & shift closing reports",
      "GST-compliant automated invoice PDF generator",
    ],
    pillars: [
      {
        title: "Tailored Workflow Engine",
        detail: "Engineered specifically for your industry—hotel room status matrices, rental dispatch registers, hospital patient folios, or lead pipelines.",
      },
      {
        title: "Granular RBAC Security",
        detail: "Strict permission matrices for Super Admin, General Managers, Front Desk, Cashiers, and Accountants with tamper-proof activity logs.",
      },
      {
        title: "Live Operational Dashboard",
        detail: "At-a-glance telemetry: today's occupancy, pending check-outs, cash drawer balance, uncleared receivables, and vendor orders.",
      },
      {
        title: "Automated GST Billing & PDF Generation",
        detail: "Instant tax calculation, customized invoice generation, automatic print drivers, and email/WhatsApp dispatch to guests in one click.",
      },
      {
        title: "Audit Trail & Daily Cash Reconciliations",
        detail: "Detailed audit logs recording every rate change, discount override, manual check-in, and shift handover to prevent financial leakage.",
      },
      {
        title: "Private Cloud or Local Deployment",
        detail: "Deploy on your own private cloud or local studio servers with automated encrypted daily backups and complete data sovereignty.",
      },
    ],
    roadmap: [
      {
        phase: "Phase 1",
        title: "Workflow Audit & Data Modeling",
        timeline: "Weeks 1–2",
        detail: "On-site or virtual operational walkthrough, mapping existing Excel/paper processes, user roles, permission requirements, and database architecture.",
      },
      {
        phase: "Phase 2",
        title: "Core CRM & Matrix Engineering",
        timeline: "Weeks 3–5",
        detail: "Building the visual grid status, booking/order creation flows, payment reconciliation, and automated notification triggers.",
      },
      {
        phase: "Phase 3",
        title: "Staff Dual-Run Pilot",
        timeline: "Week 6",
        detail: "Running parallel with your existing workflow to verify financial balances, stress-test peak hours, and gather team feedback.",
      },
      {
        phase: "Phase 4",
        title: "Deployment & Staff Training",
        timeline: "Week 7+",
        detail: "Production deployment, recorded video training for all team shifts, printed quick-reference cards, and 24/7 dedicated support.",
      },
    ],
    techStack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Docker", "Redis", "Tailwind CSS", "PDFKit", "WhatsApp Business API"],
    guarantees: ["Zero Per-Seat Monthly Licensing Fees", "100% Data Sovereignty", "Tailored to Your Operations", "Staff Video Training Included"],
  },
  {
    slug: "digital-marketing-seo",
    number: "05",
    title: "Digital Marketing & SEO",
    tagline: "Data-backed search rankings, ROI-driven Google & Meta advertising campaigns, conversion rate optimization, and brand scaling.",
    heroImage: "/assets/service-digital-marketing.jpg",
    caseStudyImage: "/assets/project-dashboard.jpg",
    relatedProjectName: "Mizira Growth Engineering",
    relatedProjectLink: "#contact",
    description: "Performance marketing, technical SEO, Google Search Ads, Meta funnels, and conversion rate optimization designed to generate profitable inbound customer inquiries.",
    overview: "Building a world-class digital product is only half the battle; the other half is getting it in front of customers who are ready to buy. Mizira Digital combines deep technical SEO with high-conversion Google and Meta advertising funnels. We do not focus on vanity impressions; we optimize for customer acquisition cost (CAC), qualified inbound phone calls, and revenue growth.",
    impactMetrics: [
      { value: "3.8x", label: "Average Paid Media ROAS" },
      { value: "Top 3", label: "Google Local & Organic Rank" },
      { value: "100%", label: "Transparent Ad Telemetry" },
      { value: "+64%", label: "Organic Inbound Lead Growth" },
    ],
    deliverables: [
      "Technical, on-page & local Google SEO ranking",
      "High-ROAS Google Search & Performance Max ads",
      "Meta (Instagram & Facebook) paid customer funnels",
      "Conversion rate optimization (CRO) & GA4 analytics",
      "Google Business Profile local dominance",
      "Transparent weekly spend & ROI reporting",
    ],
    pillars: [
      {
        title: "Technical & Core Web Vitals SEO",
        detail: "Eliminating crawl errors, schema markup implementation, lightning-fast Core Web Vitals, and keyword cluster site architecture.",
      },
      {
        title: "High-Intent Google Ads Management",
        detail: "Capturing ready-to-buy customers through tightly budgeted Search and Performance Max campaigns with aggressive negative keyword filtering.",
      },
      {
        title: "Meta (Instagram & Facebook) Funnels",
        detail: "High-impact visual creative testing, Lookalike audience targeting, and custom retargeting sequences that drive inbound inquiries.",
      },
      {
        title: "Google Business Profile & Regional Ranking",
        detail: "Dominating local search in Coimbatore, Tamil Nadu, and pan-India with optimized listings, geotagged proof, and review systems.",
      },
      {
        title: "Conversion Rate Optimization (CRO)",
        detail: "Landing page heatmaps, form optimization, instant WhatsApp call buttons, and A/B copy tests that extract maximum revenue from existing visitors.",
      },
      {
        title: "Transparent Attribution Analytics",
        detail: "Google Analytics 4 (GA4), Google Tag Manager, Meta Conversions API (CAPI), and weekly executive dashboards showing exact cost per acquisition.",
      },
    ],
    roadmap: [
      {
        phase: "Phase 1",
        title: "Technical Audit & Target Modeling",
        timeline: "Week 1",
        detail: "Competitor gap analysis, high-value keyword discovery, conversion tracking health check, and target cost-per-lead modeling.",
      },
      {
        phase: "Phase 2",
        title: "Campaign Setup & Landing Pages",
        timeline: "Weeks 2–3",
        detail: "Creating high-converting landing pages, writing compelling ad copy, designing visual creatives, and configuring conversion tracking.",
      },
      {
        phase: "Phase 3",
        title: "Live Launch & Search Pruning",
        timeline: "Weeks 4–6",
        detail: "Launching campaigns, daily search term negative filtering, algorithmic bid optimization, and initial ranking momentum.",
      },
      {
        phase: "Phase 4",
        title: "Scaling & ROAS Maximization",
        timeline: "Week 7+",
        detail: "Scaling budgets into proven winning keyword clusters, expanding retargeting audiences, and continuous weekly ROI reporting.",
      },
    ],
    techStack: ["Google Ads", "Meta Ads Manager", "Google Analytics 4", "Google Tag Manager", "Ahrefs", "Semrush", "Hotjar", "Looker Studio"],
    guarantees: ["100% Transparent Ad Accounts", "Direct Lead Telemetry", "No Vanity Metrics", "Weekly Performance Calls"],
  },
];

