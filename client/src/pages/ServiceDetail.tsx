import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "wouter";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  Dribbble,
  ExternalLink,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  MoveUpRight,
  Phone,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { servicesData, ServiceDetailItem } from "@/data/servicesData";
import { policyData, PolicyKey } from "@/data/policyData";

export default function ServiceDetail() {
  const params = useParams<{ slug?: string }>();
  const [, setLocation] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  // Default to first service if no slug or unknown slug
  const activeSlug = params.slug || "web-development";
  const currentService: ServiceDetailItem =
    servicesData.find((s) => s.slug === activeSlug) || servicesData[0];

  const otherServices = servicesData.filter((s) => s.slug !== currentService.slug);

  // Scroll to top whenever slug changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [activeSlug]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell service-detail-page">
      {/* Background Ambience */}
      <div className="bg-canvas" aria-hidden="true">
        <div className="bg-canvas-glow glow-top" />
        <div className="bg-canvas-glow glow-bottom" />
        <div className="bg-grid-overlay" />
      </div>

      {/* Top Banner */}
      <div className="topbar">
        <div className="container topbar-inner">
          <span>Web · Mobile Apps · E-Commerce · Custom CRM · Digital Marketing</span>
          <div className="topbar-links">
            <a href="tel:+918270593343"><Phone size={12} /> +91 82705 93343</a>
            <a href="mailto:miziradigital@gmail.com">miziradigital@gmail.com <ArrowUpRight size={13} /></a>
          </div>
        </div>
      </div>

      {/* Sticky Site Header */}
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`} role="banner">
        <div className="container nav-inner">
          <Link className="brand" href="/" aria-label="Mizira Digital home" onClick={closeMenu}>
            <img src="/assets/mizira-logo.svg" alt="Mizira Digital" />
          </Link>

          <nav className={`primary-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main Navigation">
            <Link href="/" onClick={closeMenu}>Home</Link>
            <a href="/#services" onClick={closeMenu} className="is-active">Services</a>
            <a href="/#work" onClick={closeMenu}>Work</a>
            <a href="/#process" onClick={closeMenu}>Process</a>
            <a href="/#about" onClick={closeMenu}>About</a>
            <a className="nav-mobile-cta" href="/#contact" onClick={closeMenu}>
              Let&apos;s talk <ArrowUpRight size={15} />
            </a>
          </nav>

          <a className="button button-dark nav-cta" href="/#contact">
            Let&apos;s talk <ArrowUpRight size={16} />
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((c) => !c)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main className="service-detail-main">
        {/* Breadcrumb Bar */}
        <section className="detail-breadcrumb-bar">
          <div className="container breadcrumb-container">
            <Link href="/#services" className="back-link">
              <ArrowLeft size={15} /> Back to All Services
            </Link>
            <div className="breadcrumb-path">
              <Link href="/">Home</Link>
              <ChevronRight size={13} />
              <a href="/#services">Services</a>
              <ChevronRight size={13} />
              <span className="current-crumb">{currentService.title}</span>
            </div>
          </div>
        </section>

        {/* Hero Section */}
        <section className="service-detail-hero">
          <div className="container">
            <div className="service-hero-grid">
              <div className="service-hero-content">
                <div className="service-eyebrow">
                  <span className="badge-pill">SERVICE {currentService.number} / 05</span>
                  <span className="eyebrow-divider" />
                  <span className="service-spec-note">Full Architecture &amp; Delivery</span>
                </div>

                <h1 className="service-hero-title">{currentService.title}</h1>
                <p className="service-hero-tagline">{currentService.tagline}</p>

                <p className="service-hero-lead">{currentService.overview}</p>

                <div className="service-hero-actions">
                  <a href="/#contact" className="button button-primary">
                    Start This Project <ArrowUpRight size={16} />
                  </a>
                  <a href="tel:+918270593343" className="button button-outline" style={{ marginTop: 0 }}>
                    <Phone size={15} /> +91 82705 93343
                  </a>
                </div>

                {/* Key Metrics */}
                <div className="service-metrics-strip">
                  {currentService.impactMetrics.map((metric) => (
                    <div className="service-metric-item" key={metric.label}>
                      <span className="metric-num">{metric.value}</span>
                      <span className="metric-desc">{metric.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Showcase High-Resolution Image */}
              <div className="service-hero-visual">
                <div className="service-visual-card">
                  <img
                    src={currentService.heroImage}
                    alt={`${currentService.title} by Mizira Digital`}
                    className="service-main-image"
                  />
                  <div className="visual-floating-badge badge-top">
                    <Sparkles size={14} /> Production-Grade UI/UX
                  </div>
                  <div className="visual-floating-badge badge-bottom">
                    <ShieldCheck size={14} /> Full Security &amp; Concurrency
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Deliverables & Quality Standards Checklist */}
        <section className="service-deliverables-section section-soft">
          <div className="container">
            <div className="service-two-col-grid">
              <div className="deliverables-left">
                <div className="section-kicker">
                  <span>SCOPE</span>
                  <span className="kicker-line" />
                  <span>Deliverables</span>
                </div>
                <h2>What is included<br /><span>in this engagement.</span></h2>
                <p className="section-desc">
                  Every build is delivered with complete transparency, clean production code, modular architecture, and zero technical debt.
                </p>

                <div className="deliverable-check-list">
                  {currentService.deliverables.map((item) => (
                    <div className="deliverable-check-item" key={item}>
                      <div className="check-bullet">
                        <Check size={14} strokeWidth={2.6} />
                      </div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="deliverables-right">
                <div className="quality-card">
                  <div className="quality-card-header">
                    <ShieldCheck size={22} />
                    <h3>Enterprise Guarantees &amp; Standards</h3>
                  </div>
                  <p>
                    Every project engineered by Mizira Digital comes with our strict quality baseline, guaranteed SLAs, and production safety.
                  </p>

                  <div className="guarantees-grid">
                    {currentService.guarantees.map((g) => (
                      <div className="guarantee-chip" key={g}>
                        <Zap size={14} />
                        <span>{g}</span>
                      </div>
                    ))}
                  </div>

                  <div className="tech-stack-container">
                    <h4>Core Technologies &amp; Frameworks</h4>
                    <div className="tech-tags-list">
                      {currentService.techStack.map((tech) => (
                        <span className="tech-tag" key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6 Core Engineering Pillars */}
        <section className="service-pillars-section">
          <div className="container">
            <div className="section-header-centered">
              <div className="section-kicker">
                <span>CAPABILITIES</span>
                <span className="kicker-line" />
                <span>Deep Architecture</span>
              </div>
              <h2>Engineered for scale,<br /><span>designed for speed.</span></h2>
              <p>Explore the six core technical pillars that power this service.</p>
            </div>

            <div className="deep-pillars-grid">
              {currentService.pillars.map((pillar, idx) => (
                <div className="deep-pillar-card" key={pillar.title}>
                  <div className="pillar-badge">0{idx + 1}</div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Step-by-Step Delivery Roadmap */}
        <section className="service-roadmap-section section-soft">
          <div className="container">
            <div className="section-header-centered">
              <div className="section-kicker">
                <span>METHODOLOGY</span>
                <span className="kicker-line" />
                <span>Delivery Roadmap</span>
              </div>
              <h2>From kick-off<br /><span>to live production.</span></h2>
              <p>A proven, structured 4-phase delivery process with no surprises.</p>
            </div>

            <div className="roadmap-grid">
              {currentService.roadmap.map((step) => (
                <div className="roadmap-card" key={step.phase}>
                  <div className="roadmap-card-top">
                    <span className="roadmap-phase">{step.phase}</span>
                    <span className="roadmap-timeline">{step.timeline}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case Study Feature */}
        <section className="service-casestudy-section">
          <div className="container">
            <div className="casestudy-box">
              <div className="casestudy-content">
                <span className="casestudy-badge">LIVE CASE STUDY &amp; PROOF</span>
                <h2>See this capability in action with {currentService.relatedProjectName}</h2>
                <p>
                  Explore real-world implementations delivered by Mizira Digital, handling real users, transactions, and live operational workflows.
                </p>
                <div className="casestudy-actions">
                  {currentService.relatedProjectLink.startsWith("http") ? (
                    <a
                      href={currentService.relatedProjectLink}
                      target="_blank"
                      rel="noreferrer"
                      className="button button-primary"
                    >
                      Visit Live Project <ExternalLink size={15} />
                    </a>
                  ) : (
                    <a href="/#contact" className="button button-primary">
                      Inquire About Similar Projects <ArrowUpRight size={15} />
                    </a>
                  )}
                  <a href="/#work" className="text-link">
                    Explore All Client Case Studies <ArrowRight size={15} />
                  </a>
                </div>
              </div>
              <div className="casestudy-visual">
                <img
                  src={currentService.caseStudyImage}
                  alt={currentService.relatedProjectName}
                  className="casestudy-img"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Quick Navigation: Other Services */}
        <section className="other-services-section section-soft">
          <div className="container">
            <div className="section-heading-row">
              <div>
                <div className="section-kicker">
                  <span>DISCIPLINES</span>
                  <span className="kicker-line" />
                  <span>Other Services</span>
                </div>
                <h2>Explore our<br /><span>other capabilities.</span></h2>
              </div>
              <Link href="/#services" className="button button-outline" style={{ marginTop: 0 }}>
                View All 5 Services <ArrowRight size={15} />
              </Link>
            </div>

            <div className="other-services-grid">
              {otherServices.map((service) => (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="other-service-card"
                >
                  <div className="other-card-top">
                    <span className="other-card-num">{service.number}</span>
                    <ArrowUpRight size={18} className="other-card-arrow" />
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="other-card-foot">
                    <span>Explore Full Scope</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <section className="service-bottom-cta">
          <div className="container">
            <div className="bottom-cta-inner">
              <span className="bottom-cta-kicker">READY TO MOVE FORWARD?</span>
              <h2>Let&apos;s build your {currentService.title.toLowerCase()} together.</h2>
              <p>
                Reach out to discuss technical architecture, timelines, and milestones with our senior engineering team.
              </p>
              <div className="bottom-cta-buttons">
                <a href="/#contact" className="button button-primary">
                  Start Project Discussion <ArrowUpRight size={16} />
                </a>
                <a href="tel:+918270593343" className="button button-outline">
                  <Phone size={15} /> Call +91 82705 93343
                </a>
                <a href="mailto:miziradigital@gmail.com" className="button button-outline">
                  <Mail size={15} /> miziradigital@gmail.com
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Global Site Footer - Fully Styled Standard Layout */}
      <footer className="site-footer">
        <div className="container footer-main-grid">
          <div className="footer-col footer-col-brand">
            <Link className="brand brand-footer" href="/" aria-label="Mizira Digital home">
              <img src="/assets/mizira-logo.svg" alt="Mizira Digital" />
            </Link>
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
              <li><Link href="/services/web-development">Web Application Development</Link></li>
              <li><Link href="/services/mobile-app-development">iOS &amp; Android Mobile Apps</Link></li>
              <li><Link href="/services/ecommerce-platforms">E-Commerce &amp; Marketplaces</Link></li>
              <li><Link href="/services/custom-crm-systems">Custom CRM &amp; Sales Pipelines</Link></li>
              <li><Link href="/services/digital-marketing-seo">Digital Marketing &amp; SEO</Link></li>
              <li><a href="/#services">Cloud Architecture &amp; CDN</a></li>
              <li><a href="/#services">UI/UX &amp; Design Systems</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="/#about">About Mizira Digital</a></li>
              <li><a href="/#work">Selected Work &amp; Proof</a></li>
              <li><a href="/#process">4-Step Agile Process</a></li>
              <li><a href="/#contact">Start a Project</a></li>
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
          <span>© {new Date().getFullYear()} Mizira Digital. All rights reserved. Since 2024.</span>
          <div className="footer-legal-links">
            <button type="button" onClick={() => setActivePolicy("privacy")}>Privacy</button>
            <span className="dot-sep">·</span>
            <button type="button" onClick={() => setActivePolicy("terms")}>Terms</button>
            <span className="dot-sep">·</span>
            <button type="button" onClick={() => setActivePolicy("security")}>Security</button>
            <span className="dot-sep">·</span>
            <button type="button" onClick={() => setActivePolicy("cookies")}>Cookies</button>
            <span className="dot-sep">·</span>
            <a href="#top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to top <MoveUpRight size={13} /></a>
          </div>
        </div>
      </footer>

      {/* Interactive Policy Modal */}
      {activePolicy && (
        <div className="policy-backdrop" onClick={() => setActivePolicy(null)} role="dialog" aria-modal="true">
          <div className="policy-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="policy-header">
              <div>
                <span className="policy-badge">LEGAL &amp; COMPLIANCE · MIZIRA DIGITAL</span>
                <h2>{policyData[activePolicy].title}</h2>
                <p>{policyData[activePolicy].subtitle} · <span className="policy-updated">{policyData[activePolicy].updated}</span></p>
              </div>
              <button type="button" className="policy-close-btn" onClick={() => setActivePolicy(null)} aria-label="Close dialog">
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
