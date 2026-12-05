import type { Dict } from "./dict";

const en: Dict = {
  meta: {
    title: "EOS Antivirus — Local antivirus & password manager for Indonesian businesses",
    description:
      "EOS Antivirus: offline-first malware protection with signatures, YARA, PE heuristics, and an encrypted password manager in one package. Lightweight, PDP-law compliant, local support.",
  },
  common: {
    download: "Download Free",
    downloadWindows: "Download for Windows",
    learnMore: "Learn more",
    viewFeatures: "View features",
    getStarted: "Get started",
    contactUs: "Contact us",
    backHome: "Back to home",
    seeAll: "See all",
    free: "Free",
  },
  nav: {
    home: "Home",
    features: "Features",
    pricing: "Pricing",
    download: "Download",
    docs: "Docs",
    about: "About",
    contact: "Contact",
  },
  header: {
    version: "v1.0.0 · Windows 10/11",
  },
  hero: {
    badge: "Offline-first · PDP-law compliant · Local support",
    titleLead: "Local malware protection that is",
    titleHighlight: "lightweight & honest",
    titleTail: "for Indonesian businesses",
    subtitle:
      "EOS Antivirus combines signature + YARA + PE heuristic malware scanning with an encrypted password manager — one app, without sending your data to third-party clouds.",
    primaryCta: "Download for Windows",
    secondaryCta: "View features",
    note: "For Windows 10/11 · No account · Your data stays on-device",
    trust: [
      "No third-party cloud",
      "Signatures + YARA + PE heuristics",
      "Encrypted password manager",
    ],
  },
  stats: {
    heading: "Built for the real needs of small organizations",
    items: [
      { value: "3 layers", label: "Detection: signature, YARA, PE heuristics" },
      { value: "100%", label: "Data stays on-premise" },
      { value: "1 package", label: "Antivirus + password manager" },
      { value: "0", label: "Cloud accounts required" },
    ],
  },
  featuresSection: {
    eyebrow: "Features",
    heading: "Everything you need for daily protection",
    subtitle:
      "From quick scans to real-time monitoring, EOS stays lightweight and friendly to non-technical teams.",
    cta: "Explore all features",
  },
  featureGrid: [
    {
      title: "Full Scan",
      description: "Thoroughly scans every drive and partition detected on the system.",
      icon: "scan",
    },
    {
      title: "Quick Scan",
      description: "Fast check of critical folders: Downloads, Desktop, Documents, and Temp.",
      icon: "bolt",
    },
    {
      title: "Custom Scan (Tree View)",
      description: "Pick a drive or folder via a checkbox tree view, down to the deepest sub-directory.",
      icon: "tree",
    },
    {
      title: "Background Scan",
      description: "Scans keep running while you navigate. Live progress and a Stop button are available.",
      icon: "layers",
    },
    {
      title: "Signature Detection",
      description: "Detects malware via MD5 (+ SHA256) hashes against the malsign signature database.",
      icon: "fingerprint",
    },
    {
      title: "YARA Detection",
      description: "Updatable YARA rules to detect specific malware patterns.",
      icon: "code",
    },
    {
      title: "Heuristic PE Analysis",
      description: "Static analysis of PE files: suspicious imports, packed sections, high entropy, anomalous entry points.",
      icon: "cpu",
    },
    {
      title: "Archive Scanning",
      description: "Scans ZIP/TAR archives (jar, apk, docx, xlsx, pptx) with anti zip-bomb protection.",
      icon: "archive",
    },
    {
      title: "Real-Time Monitoring",
      description: "Watches selected folders and automatically scans new or modified files in real time.",
      icon: "radar",
    },
    {
      title: "Quarantine",
      description: "Threats are moved to isolated quarantine — restore or delete them permanently.",
      icon: "shield",
    },
    {
      title: "Password Manager",
      description: "Store credentials with Fernet (AES-128-CBC) encryption and a hardened key store.",
      icon: "key",
    },
    {
      title: "Scan History & Logging",
      description: "Scan history in SQLite plus daily logs for local auditing.",
      icon: "history",
    },
  ],
  howItWorks: {
    eyebrow: "How it works",
    heading: "Three detection layers, one clear pipeline",
    subtitle:
      "Every file passes through a series of checks. If any layer flags a threat, the file is quarantined immediately.",
    steps: [
      {
        title: "1 · Collect & hash",
        description:
          "Files are collected honoring exclusions, extensions, and size limits, then hashed MD5 + SHA256 in parallel.",
      },
      {
        title: "2 · Layered detection",
        description:
          "Signature lookup, YARA scanning, PE heuristics, and archive unpacking run in sequence for each file.",
      },
      {
        title: "3 · Quarantine & report",
        description:
          "Suspicious files are moved to quarantine, logged to history, and reported via live progress.",
      },
    ],
  },
  positioning: {
    eyebrow: "Positioning",
    heading: "Not challenging global giants — winning on closeness & compliance",
    body: "EOS does not compete head-to-head with global vendors that have hundreds of millions of signatures and cloud streaming. EOS wins for underserved segments: small businesses and institutions that need local, simple, regulation-compliant protection.",
    points: [
      {
        title: "Offline-first / on-premise",
        description: "No data sent to third-party clouds — ideal for organizations required to keep data local (PDP-law compliant).",
      },
      {
        title: "Lightweight & all-in-one",
        description: "Malware protection + encrypted password manager in one app, replacing 2–3 separate tools.",
      },
      {
        title: "Local pricing & support",
        description: "Affordable per-device cost with Indonesian-language support.",
      },
      {
        title: "Flexible custom scan",
        description: "Drive/folder selection via tree view down to the deepest sub-directory.",
      },
    ],
  },
  audience: {
    eyebrow: "Target market",
    heading: "Who benefits most from EOS",
    items: [
      {
        title: "SMBs & small offices (10–100 PCs)",
        description: "Need easy deployment, a local dashboard, simple reports, and low per-device cost.",
      },
      {
        title: "Institutions requiring on-premise",
        description: "Local government, clinics, cooperatives, schools, and small state-owned enterprises whose data must not leave to the cloud.",
      },
      {
        title: "Regulated sectors",
        description: "Organizations with PDP-law compliance needs that require local auditing without third-party data transfer.",
      },
      {
        title: "Education & communities",
        description: "Free version for schools and universities as a bridge to the business edition.",
      },
    ],
  },
  cta: {
    heading: "Ready to protect devices without sacrificing privacy?",
    subtitle:
      "Download EOS Antivirus for Windows 10/11 and start your first scan in minutes. No account, no cloud.",
    button: "Download for Windows",
    secondary: "Read the docs",
  },
  footer: {
    tagline:
      "A local antivirus for small businesses in Indonesia — lightweight, offline-first, PDP-law compliant, local pricing and support.",
    product: "Product",
    resources: "Resources",
    company: "Company",
    legal: "Legal",
    rights: "All rights reserved.",
    builtNote: "Built with a hexagonal architecture, Python & Tkinter.",
    privacy: "Privacy Policy",
    terms: "Terms & Conditions",
    license: "License",
  },
  pages: {
    features: {
      title: "Features",
      subtitle:
        "Layered protection that is lightweight, transparent, and designed for non-technical teams in small organizations.",
    },
    pricing: {
      title: "Pricing",
      subtitle: "Simple per-device pricing. No hidden fees, no cloud lock-in.",
    },
    download: {
      title: "Download EOS Antivirus",
      subtitle:
        "Version 1.0.0 for Windows 10/11 (64-bit). No Python, no account, your data stays on-device.",
      requirementsHeading: "System requirements",
      requirements: [
        "Windows 10 / 11 (64-bit)",
        "At least 4 GB RAM (8 GB recommended)",
        "~100 MB disk space for the app",
        "No Python or cloud account required",
      ],
      stepsHeading: "Installation steps",
      steps: [
        "Download the installer via the button above.",
        "Run the downloaded setup file.",
        "Accept the license and follow the setup wizard.",
        "Open EOS Antivirus and run your first scan.",
      ],
      checksumNote:
        "Always download from the official source. Verify checksums and never run an installer from an unknown source.",
    },
    docs: {
      title: "Docs",
      subtitle: "Guides for installation, scanning, importing signatures, and build notes.",
    },
    about: {
      title: "About EOS",
      subtitle:
        "EOS is built for organizations that need honest, lightweight protection that stays in their own hands.",
      body: [
        "EOS Antivirus was born from a real need of small businesses and institutions in Indonesia: reliable malware protection without depending on third-party clouds, fair per-device pricing, and Indonesian-language support.",
        "The app is built with Python and Tkinter using a hexagonal (Ports & Adapters) architecture, keeping domain logic pure and easy to test. Detection combines hash signatures, YARA rules, PE heuristics, and safe archive unpacking.",
        "We believe security and data privacy should go hand in hand. That is why EOS is offline-first: audit data and credentials stay on your device.",
      ],
      valuesHeading: "Our principles",
      values: [
        { title: "Privacy first", description: "Offline-first; no data sent to third-party clouds." },
        { title: "Simple & lightweight", description: "Designed so non-technical teams can use it immediately." },
        { title: "Local compliance", description: "Supports local auditing and PDP-law compliance." },
        { title: "Honest about limits", description: "We explain what EOS can and cannot yet do." },
      ],
    },
    contact: {
      title: "Contact us",
      subtitle: "Questions about licensing, deployment, or support? Our team is here to help.",
      formHeading: "Send a message",
      fields: {
        name: "Name",
        email: "Email",
        company: "Organization / Company",
        message: "Message",
        submit: "Send message",
      },
      placeholders: {
        name: "Your full name",
        email: "name@organization.co.id",
        company: "Organization name (optional)",
        message: "Tell us about your needs…",
      },
      note: "This form is a demo on a static site. For a fast response, email us directly.",
      emailLabel: "Email",
      salesLabel: "Sales & licensing",
      supportLabel: "Technical support",
    },
    notFound: {
      title: "Page not found",
      subtitle: "The page you are looking for may have moved or never existed.",
    },
  },
  pricing: {
    footnote: "Final pricing and official packages will be announced. Contact us for institutional quotes.",
    plans: [
      {
        name: "Community",
        price: "Free",
        period: "forever",
        description: "For students, schools, and personal use.",
        features: [
          "Full, Quick & Custom Scan",
          "Signature + YARA + PE heuristic detection",
          "Real-time monitoring",
          "Quarantine & scan history",
        ],
        cta: "Download free",
        highlighted: false,
      },
      {
        name: "Business",
        price: "Contact us",
        period: "per device",
        description: "For SMBs and small offices that need support.",
        features: [
          "All Community features",
          "Encrypted password manager",
          "Local audit dashboard & reports",
          "Indonesian-language support",
        ],
        cta: "Request a quote",
        highlighted: true,
      },
      {
        name: "Institution",
        price: "Custom",
        period: "deployment scale",
        description: "For institutions requiring on-premise protection and regulated sectors.",
        features: [
          "All Business features",
          "On-premise deployment",
          "PDP-law compliance assistance",
          "SLA & priority support",
        ],
        cta: "Contact us",
        highlighted: false,
      },
    ],
  },
  docs: {
    sidebar: {
      gettingStarted: "Getting started",
      install: "Installation",
      scanning: "Scanning",
      signatures: "Signatures & YARA",
      build: "Build & distribution",
      faq: "FAQ",
    },
    install: {
      title: "Installation",
      body: "Download the Windows installer, run the wizard, accept the license, and open EOS Antivirus. On first run, the app automatically creates the quarantine folder, logs, and a local encryption key. No Python or cloud account is required.",
    },
    scanning: {
      title: "Running a scan",
      body: "Choose Full Scan for all drives, Quick Scan for critical folders, or Custom Scan to pick folders via tree view. Scans keep running in the background while you navigate; live progress and a Stop button are on the Active Scan page.",
    },
    signatures: {
      title: "Signatures, YARA & heuristics",
      body: "EOS combines three detection layers: MD5/SHA256 hashes against the signature database, YARA rules for specific patterns, and PE heuristics for suspicious files. ZIP/TAR archives are scanned with anti zip-bomb protection.",
    },
    build: {
      title: "Build & distribution",
      body: "The app is built with PyInstaller into a single executable, then wrapped by an Inno Setup installer. This variant is for the desktop edition; signatures are still imported manually and auto-update is on the roadmap.",
    },
    faq: [
      {
        q: "Does EOS send my data to the cloud?",
        a: "No. EOS is offline-first and does not send data to third-party clouds. All audit data and credentials stay on your device.",
      },
      {
        q: "Do I need an account to use it?",
        a: "No. Just download, install, and run. There is no cloud account registration.",
      },
      {
        q: "Which operating systems are supported?",
        a: "Windows 10 and 11 (64-bit). The current installer build targets Windows.",
      },
      {
        q: "What about signature updates?",
        a: "For now signatures are imported manually. Automatic signature and YARA rule updates are on the roadmap.",
      },
    ],
  },
};

export default en;
