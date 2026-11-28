export type PolicyKey = "privacy" | "terms" | "security" | "cookies";

export const policyData: Record<
  PolicyKey,
  {
    title: string;
    subtitle: string;
    updated: string;
    sections: { heading: string; body: string }[];
  }
> = {
  privacy: {
    title: "Privacy Policy",
    subtitle: "How Mizira Digital collects, protects, and manages client and visitor data.",
    updated: "Updated November 2026",
    sections: [
      {
        heading: "1. Information We Collect",
        body: "When you interact with Mizira Digital through our inquiry forms, direct email (miziradigital@gmail.com), phone (+91 82705 93343), or WhatsApp, we collect basic contact details including your name, company name, email address, phone number, and project specifications. We only collect details essential to designing, developing, and delivering your software solutions.",
      },
      {
        heading: "2. How We Use Your Information",
        body: "Your information is used strictly to consult on technical requirements, formulate project proposals, deliver custom engineering milestones, provide product maintenance, and fulfill contractual obligations. We never sell, lease, or monetize your contact information or project specifications with advertisers or external data brokers.",
      },
      {
        heading: "3. Enterprise-Grade Data Security",
        body: "Client source code, database architectures, API keys, and communications are safeguarded using bank-grade AES-256 encryption at rest and TLS 1.3 in transit. Access to client environments is governed by multi-factor authentication (MFA) and least-privilege role-based access control.",
      },
      {
        heading: "4. Third-Party Services & Integrations",
        body: "When building custom applications, third-party infrastructure components (such as AWS, Google Cloud, Cloudflare, Stripe, or Shopify) are provisioned directly in client accounts or configured per client instruction in adherence with strict industry privacy standards.",
      },
      {
        heading: "5. Data Retention & Your Rights",
        body: "You maintain full authority to review, update, or request the complete deletion of your records from our systems at any time. For questions regarding your privacy rights, contact our data protection team directly at miziradigital@gmail.com.",
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    subtitle: "Standard operating terms, intellectual property ownership, and service agreements.",
    updated: "Updated November 2026",
    sections: [
      {
        heading: "1. Scope of Engagement",
        body: "Mizira Digital provides full-lifecycle digital product development, including custom web application engineering, iOS and Android mobile applications, e-commerce architectures, and bespoke CRM / ERP systems.",
      },
      {
        heading: "2. Complete Source Code Ownership",
        body: "Upon settlement of milestone deliverables, clients receive 100% unrestricted intellectual property ownership of all custom-written source code, schemas, and design assets. Mizira Digital imposes zero proprietary lock-in or recurring software licensing fees on custom code.",
      },
      {
        heading: "3. Sprint Deliverables & Quality Assurance",
        body: "All projects adhere to agile delivery sprints with staging previews, regression testing, and code audits before deployment. Deliverables are formally verified against agreed functional requirements.",
      },
      {
        heading: "4. Warranty & Post-Launch Support",
        body: "We provide dedicated post-launch warranty support covering defect resolution, database index optimization, and performance verification. Ongoing maintenance agreements cover proactive security updates and multi-region cloud scaling.",
      },
      {
        heading: "5. Governing Law & Jurisdiction",
        body: "These terms and all service agreements are governed by the laws of India. Any legal disputes arising in connection with our services shall be subject exclusively to the courts located in Coimbatore, Tamil Nadu, India.",
      },
    ],
  },
  security: {
    title: "Security & Compliance Policy",
    subtitle: "Security architecture, high-concurrency safeguards, and vulnerability management.",
    updated: "Updated November 2026",
    sections: [
      {
        heading: "1. High Concurrency & Multi-User Architecture",
        body: "We engineer systems with load-balanced microservices, edge CDN caching (Cloudflare/Fastly), connection pooling, and auto-scaling compute capable of supporting thousands of simultaneous concurrent users without latency degradation.",
      },
      {
        heading: "2. Secure Coding Practices (OWASP Top 10)",
        body: "All web and mobile code is developed following OWASP secure engineering standards to protect against SQL injection, cross-site scripting (XSS), cross-site request forgery (CSRF), and unauthorized privilege escalation.",
      },
      {
        heading: "3. Authentication & Access Management",
        body: "We implement enterprise authentication standards including OAuth 2.0, OpenID Connect, secure JWT tokens stored in httpOnly, SameSite cookies, bcrypt password hashing, and granular role-based access control (RBAC).",
      },
      {
        heading: "4. Responsible Vulnerability Disclosure",
        body: "If you detect an operational or security vulnerability in any Mizira Digital product or managed service, please report it immediately to miziradigital@gmail.com. We acknowledge and initiate remediation within 24 hours.",
      },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    subtitle: "Information about strictly essential cookies and session tokens.",
    updated: "Updated November 2026",
    sections: [
      {
        heading: "1. Strictly Necessary Cookies",
        body: "Our web applications employ only essential cookies necessary for secure user sessions, CSRF protection, and load balancer persistence. We do not use third-party cross-site advertising or tracking cookies.",
      },
      {
        heading: "2. Controlling Cookie Preferences",
        body: "You may configure your browser to block or alert you about cookies. Note that disabling essential session cookies may prevent authenticated areas of the application from functioning correctly.",
      },
    ],
  },
};

