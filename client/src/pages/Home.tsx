import { useEffect, useState } from "react";
import { Link } from "wouter";
import { policyData, PolicyKey } from "@/data/policyData";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  Code2,
  Database,
  Download,
  Dribbble,
  ExternalLink,
  Figma,
  FileText,
  Globe2,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  MessageCircle,
  MoveUpRight,
  Phone,
  Send,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Target,
  Users,
  X,
  Zap,
} from "lucide-react";

const heroImage = "/assets/working-laptop.jpg";

const services = [
  {
    slug: "web-development",
    number: "01",
    icon: Globe2,
    title: "Web development",
    description: "High-performance websites, scalable SaaS platforms, and enterprise client portals engineered with clean code and modern frameworks.",
    deliverables: [
      "Custom SaaS platforms & customer portals",
      "React, Next.js & TypeScript frontends",
      "Robust APIs, databases & microservices",
      "Sub-second load speeds & 99.9% uptime"
    ],
    tags: ["React & Next.js", "SaaS Systems", "Client Portals", "APIs & Cloud"],
    detailedScope: {
      headline: "Custom Web Applications, Enterprise SaaS & Client Portals",
      overview: "We design and engineer enterprise-grade web applications from scratch with clean architecture, strict type-safety, and sub-second page loads. You get complete source code ownership with zero proprietary lock-in.",
      capabilities: [
        "Full-stack React, Next.js, and TypeScript web applications with modern design systems",
        "Enterprise multi-tenant SaaS dashboards with real-time analytics, filtering, and charts",
        "Self-service customer portals, client management, and administrative backoffices",
        "Scalable REST and GraphQL APIs backed by PostgreSQL, MySQL, and Redis caching",
        "OAuth2, JWT authentication, and fine-grained Role-Based Access Control (RBAC)",
        "Global edge caching, Core Web Vitals optimization, and 99.9% production uptime"
      ],
      guarantees: ["100% Direct Code Ownership", "Lighthouse 95+ Performance", "OWASP Enterprise Security Standards"]
    }
  },
  {
    slug: "mobile-app-development",
    number: "02",
    icon: Smartphone,
    title: "Mobile app development",
    description: "Intuitive, high-speed iOS and Android applications engineered for fluid 60 FPS performance, offline reliability, and delightful UX.",
    deliverables: [
      "Cross-platform iOS & Android mobile apps",
      "Native React Native & Flutter architecture",
      "Push notifications, deep links & biometric login",
      "End-to-end App Store & Google Play launch"
    ],
    tags: ["iOS & Android", "React Native", "Flutter", "App Store Live"],
    detailedScope: {
      headline: "Native & Cross-Platform iOS & Android Applications",
      overview: "From initial interface prototyping to App Store and Google Play deployment, we build responsive mobile apps that feel fast, work offline, and leverage full native device capabilities.",
      capabilities: [
        "Cross-platform React Native and Flutter mobile development for unified codebases",
        "Biometric security: Face ID, Touch ID, and hardware-backed device keychain encryption",
        "Real-time push notifications, custom notification channels, and deep linking",
        "Offline-first sync with local database caching (SQLite / MMKV)",
        "In-app purchases, digital subscription management, and Stripe mobile checkouts",
        "Complete App Store & Google Play Store submission, compliance, and review management"
      ],
      guarantees: ["60 FPS Fluid Motion", "Offline-Ready Architecture", "Store Approval Guarantee"]
    }
  },
  {
    slug: "ecommerce-platforms",
    number: "03",
    icon: ShoppingBag,
    title: "E-commerce platforms",
    description: "High-converting online storefronts, multi-vendor marketplaces, frictionless checkouts, and real-time inventory management.",
    deliverables: [
      "Custom D2C storefronts & Shopify Plus",
      "Razorpay, Stripe, Cashfree & UPI checkouts",
      "Automated inventory, order & warehouse sync",
      "Abandoned cart recovery & WhatsApp updates"
    ],
    tags: ["D2C Storefronts", "Shopify Plus", "Custom Checkout", "Payments & ERP"],
    detailedScope: {
      headline: "High-Converting D2C Storefronts & Multi-Vendor Marketplaces",
      overview: "We build custom e-commerce experiences engineered to convert traffic into sales. We integrate instant checkout flows, inventory synchronization, and automated order fulfillment.",
      capabilities: [
        "Custom headless commerce storefronts and Shopify Plus store engineering",
        "Instant UPI, credit/debit card, net-banking, and EMI payment integrations (Razorpay, Stripe)",
        "Real-time inventory sync across warehouses, retail POS, and online product catalog",
        "Abandoned cart tracking and automated WhatsApp and email re-engagement alerts",
        "Multi-currency support, localized tax calculations, and automated GST invoicing",
        "Optimized product pages with sub-second image loading and instant filter search"
      ],
      guarantees: ["Sub-Second Product Browsing", "PCI-DSS Compliant Security", "Automated Inventory Sync"]
    }
  },
  {
    slug: "custom-crm-systems",
    number: "04",
    icon: Database,
    title: "Custom CRM & systems",
    description: "Bespoke operations software, visual sales pipelines, staff shift matrices, and workflow automations tailored exactly to your team.",
    deliverables: [
      "Tailored CRM & internal business software",
      "Role-based access control (Admin, Staff, Manager)",
      "Live room, equipment & inventory matrices",
      "Automated WhatsApp, SMS & email workflows"
    ],
    tags: ["Custom CRM", "Role-Based RBAC", "Live Matrix", "Workflow Automation"],
    detailedScope: {
      headline: "Tailor-Made Operations CRM, ERP & Workflow Engines",
      overview: "Stop forcing your business into rigid off-the-shelf software. We engineer custom operational platforms, booking matrices, and dispatch systems designed around how your company operates.",
      capabilities: [
        "Tailored CRM, booking engines, and multi-tenant hotel PMS systems",
        "Strict Role-Based Access Control (Super Admin, Duty Manager, Front Desk, Accounting)",
        "Live interactive resource grids: room occupancy matrix, equipment dispatch, and fleet tracking",
        "Automated business workflows: WhatsApp reminders, digital invoices, and shift handovers",
        "Custom reporting dashboards with real-time revenue, cash registers, and receivables drilldowns",
        "Automated daily database backups and complete audit trail logs for all user actions"
      ],
      guarantees: ["Tailored to Your Exact Workflow", "Multi-User Role Security", "Zero Per-Seat SaaS Taxes"]
    }
  },
  {
    slug: "digital-marketing-seo",
    number: "05",
    icon: Megaphone,
    title: "Digital marketing & SEO",
    description: "Data-backed search rankings, ROI-driven Google & Meta advertising campaigns, conversion rate optimization, and brand scaling.",
    deliverables: [
      "Technical, on-page & local Google SEO ranking",
      "High-ROAS Google Search & Performance Max ads",
      "Meta (Instagram & Facebook) paid customer funnels",
      "Conversion rate optimization (CRO) & GA4 analytics"
    ],
    tags: ["Technical SEO", "Google & Meta Ads", "CRO Funnels", "GA4 & Attribution"],
    detailedScope: {
      headline: "Targeted Customer Acquisition, Top-Rank SEO & Paid Growth",
      overview: "We connect your high-quality digital product with the right audience. Through data-driven search engine optimization and targeted ad funnels, we generate qualified inbound leads and measurable revenue.",
      capabilities: [
        "Comprehensive technical SEO: Core Web Vitals, schema markup, and site structure",
        "Targeted local SEO for Coimbatore, Tamil Nadu, and pan-India keywords",
        "High-intent Google Search, Display, and Performance Max ad management",
        "Meta (Instagram & Facebook) creative funnels with custom audience retargeting",
        "End-to-end conversion tracking: GA4, Google Tag Manager, and Meta Conversions API",
        "A/B split testing on landing pages to maximize conversion rates and reduce acquisition cost"
      ],
      guarantees: ["Transparent Ad Spend", "Measurable Inbound Inquiries", "Data-Driven ROI Tracking"]
    }
  },
];

const reasons = [
  "Full enterprise security: end-to-end encryption, strict role-based access, and safe transactions",
  "High-traffic ready: auto-scaling architecture engineered for thousands of concurrent users",
  "End-to-end delivery across web apps, mobile apps, e-commerce, custom CRM, and digital marketing",
  "Small, senior engineering team with transparent progress, zero downtime, and clean code",
];

const pillars = [
  {
    icon: ShieldCheck,
    title: "Full security by default",
    detail: "SSL/TLS encryption, OAuth/JWT secure session handling, protected API endpoints, and OWASP-compliant standards.",
  },
  {
    icon: Activity,
    title: "High traffic & concurrency",
    detail: "Optimized database caching, CDN delivery, and auto-scaling cloud compute to handle surge traffic smoothly.",
  },
  {
    icon: Zap,
    title: "Sub-second response time",
    detail: "Lightweight frontends, optimized assets, and clean API design so your digital product stays fast under load.",
  },
];

const tools = [
  { name: "React & Next.js", icon: Code2 },
  { name: "iOS & Android", icon: Smartphone },
  { name: "Shopify & Stripe", icon: ShoppingBag },
  { name: "Custom CRM", icon: Database },
  { name: "Figma Systems", icon: Figma },
  { name: "Cloud & Analytics", icon: BarChart3 },
];

interface ProjectItem {
  id: string;
  title: string;
  client: string;
  domain: string;
  category: "Hospitality & Booking" | "E-Commerce" | "Web & Apps" | "Custom CRM";
  link: string;
  isExternal: boolean;
  image: string;
  description: string;
  highlights: string[];
  metrics: string;
  accent: "cobalt" | "cyan" | "lavender";
}

const portfolioCategories = [
  "All",
  "Hospitality & Booking",
  "E-Commerce",
  "Web & Apps",
  "Custom CRM",
] as const;

const projects: ProjectItem[] = [
  {
    id: "hotel-arun",
    title: "Hotel Arun Internationaal",
    client: "Hotel Arun Internationaal",
    domain: "aruninternationaal.com",
    category: "Hospitality & Booking",
    link: "https://www.aruninternationaal.com/",
    isExternal: true,
    image: "/assets/project-arun.jpg",
    description: "Executive hotel room reservation portal and real-time PMS inventory integration with automated guest communication.",
    highlights: ["Live Room Grid Matrix", "POS & In-House Folios", "Direct Reservation Engine"],
    metrics: "Direct Bookings +42%",
    accent: "cobalt",
  },
  {
    id: "blueberries",
    title: "Blueberries Clothing",
    client: "Blueberries Clothing",
    domain: "blueberriesclothing.com",
    category: "E-Commerce",
    link: "https://www.blueberriesclothing.com/",
    isExternal: true,
    image: "/assets/project-blueberries.jpg",
    description: "High-converting D2C apparel storefront featuring responsive collection filtering, instant slide-out cart, and payment gateway.",
    highlights: ["D2C Fashion Store", "Frictionless Checkout", "Mobile-First UX"],
    metrics: "Sub-Second Page Loads",
    accent: "cyan",
  },
  {
    id: "velearn",
    title: "VeLearn Education Platform",
    client: "VeLearn Academy",
    domain: "velearn.in",
    category: "Web & Apps",
    link: "https://www.velearn.in/",
    isExternal: true,
    image: "/assets/project-velearn.jpg",
    description: "Structured career education academy platform with interactive curriculum modules, cohort schedules, and enrollment funnels.",
    highlights: ["Structured Course Tracks", "Automated Lead Funnel", "Career Mentorship Hub"],
    metrics: "2,000+ Enrolled Students",
    accent: "cobalt",
  },
  {
    id: "mmt",
    title: "MMT Enterprises",
    client: "MMT Heavy Machinery & Logistics",
    domain: "mmtenterprises.in",
    category: "Web & Apps",
    link: "https://www.mmtenterprises.in/",
    isExternal: true,
    image: "/assets/project-mmt.jpg",
    description: "Heavy earthmoving and JCB machinery rental platform with equipment catalog, fleet booking, and instant dispatch CTAs.",
    highlights: ["Heavy Machinery Fleet", "Instant Dispatch CTAs", "Industrial B2B Portal"],
    metrics: "Zero Dispatch Latency",
    accent: "lavender",
  },
  {
    id: "sarah",
    title: "Sarah's Cake Kart",
    client: "Sarah's Specialty Baking",
    domain: "sarahscakekart.com",
    category: "E-Commerce",
    link: "https://www.sarahscakekart.com/",
    isExternal: true,
    image: "/assets/project-sarah.jpg",
    description: "Specialty confectionery and baking supplies e-commerce catalog with live product search, taxonomy filters, and cart management.",
    highlights: ["Baking Supplies Shop", "Dynamic Catalog Search", "Automated Order Sync"],
    metrics: "99.9% Uptime on Sales",
    accent: "cyan",
  },
  {
    id: "pulse-crm",
    title: "Pulse CRM & Sales Engine",
    client: "Enterprise Custom Systems",
    domain: "Internal Custom CRM",
    category: "Custom CRM",
    link: "#contact",
    isExternal: false,
    image: "/assets/project-crm.jpg",
    description: "Multi-user enterprise CRM system with custom stage pipelines, automated follow-up sequences, role-based access, and analytics.",
    highlights: ["Visual Sales Pipelines", "Role-Based Permissions", "Live Revenue Analytics"],
    metrics: "Built for High Concurrency",
    accent: "cobalt",
  },
];

const steps = [
  { title: "Align", detail: "We get clear on the business, the audience, and what success needs to feel like." },
  { title: "Shape", detail: "We make the right decisions early through strategy, systems, and focused prototypes." },
  { title: "Build", detail: "We turn the strongest direction into a polished product that is ready to move." },
  { title: "Evolve", detail: "We stay close after launch to learn, improve, and keep the momentum useful." },
];

function useRevealOnScroll() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  useRevealOnScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Web · Mobile Apps · E-Commerce · Custom CRM · Digital Marketing</span>
          <div className="topbar-links">
            <a href="tel:+918270593343"><Phone size={12} /> +91 82705 93343</a>
            <a href="mailto:miziradigital@gmail.com">miziradigital@gmail.com <ArrowUpRight size={13} /></a>
          </div>
        </div>
      </div>

      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="container nav-inner">
          <a className="brand" href="#top" aria-label="Mizira Digital home" onClick={closeMenu}>
            <img src="/assets/mizira-logo.svg" alt="Mizira Digital" />
          </a>

          <nav className={`primary-nav ${menuOpen ? "is-open" : ""}`} aria-label="Primary navigation">
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#work" onClick={closeMenu}>Work</a>
            <a href="#process" onClick={closeMenu}>Process</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a className="nav-mobile-cta" href="#contact" onClick={closeMenu}>Let&apos;s talk <ArrowUpRight size={15} /></a>
          </nav>

          <a className="button button-dark nav-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={16} /></a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((current) => !current)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-grid-line" aria-hidden="true" />
          <div className="container hero-layout">
            <div className="hero-copy reveal">
              <div className="eyebrow">Web, App, E-Commerce, CRM &amp; Marketing <span className="eyebrow-rule" /> Since 2024</div>
              <h1>Make the next<br /><em>move memorable.</em></h1>
              <p className="hero-lede">Mizira Digital partners with ambitious businesses to design, engineer, and scale custom websites, mobile apps, e-commerce stores, CRM platforms, and performance-driven digital marketing campaigns.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contact">Start a project <ArrowUpRight size={17} /></a>
                <a className="text-link" href="#work">See selected work <MoveUpRight size={16} /></a>
              </div>
              <div className="hero-note"><span className="note-line" /> Full security · High concurrency · Zero downtime — Since 2024.</div>
            </div>

            <div className="hero-art reveal reveal-delay-2">
              <div className="hero-art-frame">
                <img src={heroImage} alt="Mizira Digital engineer working on modern laptop developing web, mobile app, CRM software, and digital marketing" />
                <div className="hero-art-label hero-art-label-top"><ShieldCheck size={15} /> Full Security &amp; High Scale</div>
                <div className="hero-art-label hero-art-label-bottom">01 <span /> Mizira / Studio · Since 2024</div>
              </div>
              <div className="hero-orbit orbit-one" aria-hidden="true" />
              <div className="hero-orbit orbit-two" aria-hidden="true" />
            </div>
          </div>
          <div className="hero-scroll"><span>Scroll to explore</span><ChevronDown size={15} /></div>
        </section>

        <section className="pillars-section">
          <div className="container">
            <div className="pillars-grid">
              {pillars.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div className={`pillar-card reveal reveal-delay-${idx + 1}`} key={item.title}>
                    <div className="pillar-icon"><Icon size={22} /></div>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.detail}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="about-section section" id="about">
          <div className="container about-grid">
            <div className="section-kicker reveal"><span>01</span><span className="kicker-line" /><span>Why Mizira</span></div>
            <div className="about-main reveal reveal-delay-1">
              <h2>Good digital work<br /><span>changes the temperature.</span></h2>
              <p className="about-lede">It gives people confidence. It gives teams momentum. It makes the complex feel considered.</p>
              <div className="about-foot">
                <p>We are a compact, senior team for the moments when “good enough” is not enough — and the next version needs to feel obvious in hindsight.</p>
                <a className="text-link" href="#contact">How we work <MoveUpRight size={16} /></a>
              </div>
            </div>
            <div className="about-stat reveal reveal-delay-2"><span className="stat-value">99.9<span>%</span></span><span className="stat-label">uptime &amp; high-traffic<br />reliability since 2024</span></div>
          </div>
        </section>

        <section className="services-section section section-soft" id="services">
          <div className="container">
            <div className="section-heading-row reveal">
              <div><div className="section-kicker"><span>02</span><span className="kicker-line" /><span>What we do</span></div><h2>From first thought<br /><span>to forward motion.</span></h2></div>
              <p>Different disciplines, one shared standard: make it useful, make it beautiful, make it move the business.</p>
            </div>
            <div className="services-grid">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <article className={`service-card reveal reveal-delay-${(index % 4) + 1}`} key={service.number}>
                    <div className="service-card-top">
                      <span className="service-number">{service.number}</span>
                      <Icon size={20} strokeWidth={1.75} />
                    </div>
                    <h3>
                      <Link href={`/services/${service.slug}`} style={{ color: "inherit", textDecoration: "none" }}>
                        {service.title}
                      </Link>
                    </h3>
                    <p>{service.description}</p>

                    <div className="tag-row">
                      {service.tags.slice(0, 3).map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>

                    <div className="service-card-action">
                      <Link
                        href={`/services/${service.slug}`}
                        className="service-scope-btn"
                      >
                        Full Details <ArrowRight size={13} />
                      </Link>
                      <Link
                        className="card-arrow"
                        href={`/services/${service.slug}`}
                        aria-label={`View full details for ${service.title}`}
                      >
                        <ArrowUpRight size={14} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="why-section section">
          <div className="container why-grid">
            <div className="why-visual reveal">
              <img src="/assets/studio-space-clean.jpg" alt="Mizira Digital modern engineering and design studio" />
              <div className="why-visual-stamp"><Target size={17} /><span>Thoughtful<br />by design</span></div>
              <div className="why-visual-caption">Mizira / Studio 04</div>
            </div>
            <div className="why-copy reveal reveal-delay-1">
              <div className="section-kicker"><span>03</span><span className="kicker-line" /><span>Why choose us</span></div>
              <h2>Small team.<br /><span>Big follow-through.</span></h2>
              <p>We keep the team close, the feedback useful, and the work connected to the outcome that matters. No hand-offs into a black box.</p>
              <div className="reason-list">{reasons.map((reason) => <div className="reason-item" key={reason}><span className="check-icon"><Check size={14} /></span><span>{reason}</span></div>)}</div>
              <a className="button button-outline" href="#contact">Meet the team <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="tools-section section section-dark">
          <div className="container tools-layout">
            <div className="reveal"><div className="section-kicker section-kicker-light"><span>04</span><span className="kicker-line" /><span>Our toolkit</span></div><h2>Good tools,<br /><span>better judgment.</span></h2></div>
            <div className="tools-list reveal reveal-delay-1">{tools.map((tool) => { const Icon = tool.icon; return <div className="tool-item" key={tool.name}><Icon size={19} strokeWidth={1.6} /><span>{tool.name}</span></div>; })}</div>
          </div>
        </section>

        <section className="work-section section" id="work">
          <div className="container">
            <div className="section-heading-row reveal">
              <div>
                <div className="section-kicker"><span>05</span><span className="kicker-line" /><span>Selected work</span></div>
                <h2>Proof, not<br /><span>promises.</span></h2>
              </div>
              <p>Explore real live production systems engineered by Mizira Digital across hospitality, fashion e-commerce, EdTech, industrial logistics, and custom CRM platforms.</p>
            </div>

            <div className="portfolio-document-banner reveal">
              <div className="portfolio-doc-left">
                <div className="portfolio-doc-badge">
                  <FileText size={14} /> Client Demo Portfolio · 15 Pages
                </div>
                <h3>Mizira Digital — Verified Client Demo Portfolio</h3>
                <p>
                  Explore complete architectural workflows, hotel PMS room matrixes, D2C fashion storefronts, equipment dispatch engines, and multi-user security benchmarks in our comprehensive portfolio document.
                </p>
                <div className="portfolio-doc-tags">
                  <span>PDF Document</span>
                  <span>15 Pages</span>
                  <span>5 Client Case Studies</span>
                  <span>Since 2024</span>
                </div>
              </div>
              <div className="portfolio-doc-actions">
                <a
                  href="/assets/Mizira_Digital_Client_Demo_Portfolio.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="button button-primary"
                >
                  View Portfolio PDF <ArrowUpRight size={15} />
                </a>
                <a
                  href="/assets/Mizira_Digital_Client_Demo_Portfolio.pdf"
                  download="Mizira_Digital_Client_Demo_Portfolio.pdf"
                  className="button button-outline"
                >
                  <Download size={15} /> Download PDF
                </a>
              </div>
            </div>

            <div className="portfolio-filter-row reveal">
              <div className="portfolio-filters">
                {portfolioCategories.map((cat) => {
                  const count = cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      className={`filter-pill ${selectedCategory === cat ? "is-active" : ""}`}
                      onClick={() => setSelectedCategory(cat)}
                    >
                      <span>{cat}</span>
                      <span className="filter-pill-count">{count}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="projects-grid-modern">
              {projects
                .filter((project) => selectedCategory === "All" || project.category === selectedCategory)
                .map((project, index) => (
                  <article className={`project-showcase-card reveal reveal-delay-${(index % 3) + 1}`} key={project.id}>
                    <div className="project-mockup-browser">
                      <div className="browser-chrome">
                        <div className="browser-dots">
                          <span className="dot dot-red" />
                          <span className="dot dot-yellow" />
                          <span className="dot dot-green" />
                        </div>
                        <div className="browser-url-bar">
                          <Lock size={11} />
                          <span>{project.domain}</span>
                        </div>
                        <div className="browser-action">
                          <span className="badge-category">{project.category}</span>
                        </div>
                      </div>
                      <div className={`project-mockup-frame project-image-${project.accent}`}>
                        <img src={project.image} alt={project.title} loading="lazy" />
                        <div className="project-metric-badge">
                          <Sparkles size={12} /> {project.metrics}
                        </div>
                      </div>
                    </div>

                    <div className="project-showcase-content">
                      <div className="project-header-row">
                        <div>
                          <span className="project-client-name">{project.client}</span>
                          <h3 className="project-heading">{project.title}</h3>
                        </div>
                      </div>

                      <p className="project-description">{project.description}</p>

                      <div className="project-highlight-tags">
                        {project.highlights.map((tag) => (
                          <span key={tag} className="highlight-tag">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="project-card-footer">
                        {project.isExternal ? (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="button button-sm button-primary"
                          >
                            <span>Live Project</span>
                            <ExternalLink size={14} />
                          </a>
                        ) : (
                          <a href={project.link} className="button button-sm button-primary">
                            <span>Request CRM Demo</span>
                            <ArrowUpRight size={14} />
                          </a>
                        )}
                        <span className="project-security-tag">
                          <ShieldCheck size={13} /> Production Verified
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
            </div>
          </div>
        </section>

        <section className="process-section section section-soft" id="process">
          <div className="container process-layout">
            <div className="process-intro reveal"><div className="section-kicker"><span>06</span><span className="kicker-line" /><span>Our process</span></div><h2>A clearer path<br /><span>forward.</span></h2><p>The right process does not slow you down. It removes the noise so the best work can move.</p><a className="text-link" href="#contact">Start a conversation <MoveUpRight size={16} /></a></div>
            <div className="steps-list">{steps.map((step, index) => <div className={`step-item reveal reveal-delay-${index + 1}`} key={step.title}><span className="step-number">0{index + 1}</span><div><h3>{step.title}</h3><p>{step.detail}</p></div><ArrowUpRight size={18} /></div>)}</div>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <div className="container contact-card reveal">
            <div className="contact-orb orb-a" aria-hidden="true" /><div className="contact-orb orb-b" aria-hidden="true" />
            <div className="contact-content">
              <div className="eyebrow eyebrow-light"><span className="eyebrow-dot" /> Have a good one?</div>
              <h2>Let&apos;s make<br /><em>it real.</em></h2>
              <p>Tell us what you are building, fixing, or figuring out. We will bring the first useful thought to the conversation.</p>
              <div className="contact-actions">
                <a className="button button-light" href="mailto:miziradigital@gmail.com">miziradigital@gmail.com <Send size={16} /></a>
                <a className="contact-whatsapp" href="tel:+918270593343"><Phone size={16} /> +91 82705 93343</a>
                <a className="contact-whatsapp" href="https://wa.me/918270593343" target="_blank" rel="noreferrer"><MessageCircle size={17} /> WhatsApp us</a>
              </div>
            </div>
            <div className="contact-side"><span>Available for select<br />projects in 2026</span><div className="contact-side-mark"><Zap size={22} fill="currentColor" /></div></div>
          </div>

          <div className="container location-card reveal reveal-delay-1">
            <div className="location-info">
              <div className="section-kicker"><span>07</span><span className="kicker-line" /><span>Our location</span></div>
              <h3>Visit Mizira Digital</h3>
              <p>Drop by our studio or reach out by phone or WhatsApp to discuss your website, mobile app, e-commerce store, custom CRM, or digital marketing.</p>
              <div className="location-details">
                <a href="tel:+918270593343"><Phone size={15} /> <span>+91 82705 93343</span></a>
                <a href="https://maps.google.com/?q=Kaleeswara+Nagar,+Kattur,+Ram+Nagar,+Coimbatore,+Tamil+Nadu+641009" target="_blank" rel="noreferrer" className="location-address-link">
                  <MapPin size={16} />
                  <span>Kaleeswara Nagar, Kattur, Ram Nagar, Coimbatore, Tamil Nadu 641009, India</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
            <div className="location-map">
              <iframe
                title="Mizira Digital Studio Location"
                src="https://maps.google.com/maps?q=Kaleeswara+Nagar,+Kattur,+Ram+Nagar,+Coimbatore,+Tamil+Nadu+641009&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="600"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main-grid">
          <div className="footer-col footer-col-brand">
            <a className="brand brand-footer" href="#top" aria-label="Mizira Digital home">
              <img src="/assets/mizira-logo.svg" alt="Mizira Digital" />
            </a>
            <p className="footer-mission">
              Digital product studio engineering secure web applications, mobile apps, e-commerce storefronts, custom CRM systems, and high-impact digital marketing campaigns.
            </p>
            <div className="footer-contact-items">
              <a href="tel:+918270593343"><Phone size={14} /> +91 82705 93343</a>
              <a href="mailto:miziradigital@gmail.com"><Mail size={14} /> miziradigital@gmail.com</a>
              <span><MapPin size={14} /> Kaleeswara Nagar, Kattur, Ram Nagar, Coimbatore, Tamil Nadu 641009</span>
            </div>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Web Application Development</a></li>
              <li><a href="#services">iOS &amp; Android Mobile Apps</a></li>
              <li><a href="#services">E-Commerce &amp; Marketplaces</a></li>
              <li><a href="#services">Custom CRM &amp; Sales Pipelines</a></li>
              <li><a href="#services">Digital Marketing &amp; SEO</a></li>
              <li><a href="#services">Cloud Architecture &amp; CDN</a></li>
              <li><a href="#services">UI/UX &amp; Design Systems</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About Mizira Digital</a></li>
              <li><a href="#work">Selected Work &amp; Proof</a></li>
              <li><a href="#process">4-Step Agile Process</a></li>
              <li><a href="#contact">Start a Project</a></li>
              <li><a href="tel:+918270593343">Call Our Team</a></li>
              <li><a href="https://maps.google.com/?q=Kaleeswara+Nagar,+Kattur,+Ram+Nagar,+Coimbatore,+Tamil+Nadu+641009" target="_blank" rel="noreferrer">Studio Location Map</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Security &amp; Legal</h4>
            <ul className="footer-policy-list">
              <li>
                <button type="button" onClick={() => setActivePolicy("privacy")}>
                  Privacy Policy <ArrowUpRight size={13} />
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActivePolicy("terms")}>
                  Terms of Service <ArrowUpRight size={13} />
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActivePolicy("security")}>
                  Security &amp; Compliance <ArrowUpRight size={13} />
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActivePolicy("cookies")}>
                  Cookie Policy <ArrowUpRight size={13} />
                </button>
              </li>
              <li className="footer-sla-badge">
                <ShieldCheck size={14} /> 99.9% High-Traffic Uptime
              </li>
            </ul>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>© 2026 Mizira Digital. All rights reserved. Since 2024.</span>
          <div className="footer-legal-links">
            <button type="button" onClick={() => setActivePolicy("privacy")}>Privacy</button>
            <span className="dot-sep">·</span>
            <button type="button" onClick={() => setActivePolicy("terms")}>Terms</button>
            <span className="dot-sep">·</span>
            <button type="button" onClick={() => setActivePolicy("security")}>Security</button>
            <span className="dot-sep">·</span>
            <button type="button" onClick={() => setActivePolicy("cookies")}>Cookies</button>
            <span className="dot-sep">·</span>
            <a href="#top">Back to top <MoveUpRight size={13} /></a>
          </div>
        </div>
      </footer>

      {activePolicy && (
        <div className="policy-backdrop" onClick={() => setActivePolicy(null)} role="dialog" aria-modal="true">
          <div className="policy-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="policy-header">
              <div>
                <span className="policy-badge">{policyData[activePolicy].updated}</span>
                <h2>{policyData[activePolicy].title}</h2>
                <p>{policyData[activePolicy].subtitle}</p>
              </div>
              <button
                type="button"
                className="policy-close-btn"
                onClick={() => setActivePolicy(null)}
                aria-label="Close dialog"
              >
                <X size={20} />
              </button>
            </div>

            <div className="policy-content-scroll">
              {policyData[activePolicy].sections.map((section) => (
                <div className="policy-section-card" key={section.heading}>
                  <h3>{section.heading}</h3>
                  <p>{section.body}</p>
                </div>
              ))}
            </div>

            <div className="policy-footer">
              <span>Direct inquiries: <a href="mailto:miziradigital@gmail.com">miziradigital@gmail.com</a> · <a href="tel:+918270593343">+91 82705 93343</a></span>
              <button type="button" className="button button-dark" onClick={() => setActivePolicy(null)}>
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
