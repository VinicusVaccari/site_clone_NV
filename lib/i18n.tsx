"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "EN" | "PT" | "ES";

export const LANGS: { code: Lang; label: string }[] = [
  { code: "EN", label: "English" },
  { code: "PT", label: "Português" },
  { code: "ES", label: "Español" },
];

type NavItem = { label: string; href: string };

type SlideDict = {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
};

type SolutionDict = { slug: string; title: string; desc: string };
type CaseDict = { slug: string; category: string; title: string; description: string };
type BlogDict = { slug: string; category: string; title: string; excerpt: string };

type Dict = {
  header: {
    searchLabel: string;
    langLabel: string;
    speakToSpecialist: string;
    openMenu: string;
    closeMenu: string;
  };
  nav: {
    main: NavItem[];
    businessUnits: NavItem[];
    on: NavItem[];
    contents: NavItem[];
    customer: NavItem[];
  };
  footerCols: { on: string; businessUnits: string; contents: string; customer: string };
  footer: {
    rights: string;
    privacy: string;
    ethics: string;
    social: string;
    producedBy: string;
  };
  newsletter: {
    title: string;
    subtitle: string;
    placeholder: string;
    submitLabel: string;
    thanks: string;
  };
  chat: {
    specialist: string;
    online: string;
    message: string;
    start: string;
    openLabel: string;
    closeLabel: string;
  };
  hero: SlideDict[];
  institutional: {
    eyebrow: string;
    title: string;
    body1Before: string;
    body1Bold: string;
    body1Middle: string;
    body1Bold2: string;
    body1After: string;
    body2Before: string;
    body2Bold: string;
    body2After: string;
    stats: { big: string; small: string }[];
    learnMore: string;
    sinceLabel: string;
    sinceNote: string;
    playLabel: string;
    imgAlt: string;
  };
  solutionsSection: { eyebrow: string; title: string; subtitle: string };
  solutions: SolutionDict[];
  clients: { eyebrow: string; title: string; subtitle: string };
  numbersSection: {
    titlePre: string;
    titleHighlight: string;
    subtitle: string;
  };
  numbers: {
    value: string;
    unit: string;
    caption: string;
    backTitle: string;
    backBody: string;
  }[];
  oneStop: {
    eyebrow: string;
    title: string;
    titlePre: string;
    titleHighlight: string;
    subtitle: string;
    tags: string[];
    imgAlt: string;
    benefits: { title: string; body: string }[];
  };
  casesSection: {
    eyebrow: string;
    title: string;
    prev: string;
    next: string;
    cta: string;
    viewAll: string;
  };
  cases: CaseDict[];
  partnersSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    certificationsTitle: string;
  };
  certifications: { title: string; desc: string }[];
  blogSection: {
    eyebrow: string;
    title: string;
    prev: string;
    next: string;
    readMin: string;
  };
  blogPosts: BlogDict[];
  faqSection: { eyebrow: string; title: string };
  faqItems: { q: string; a: string }[];
  notFound: {
    eyebrow: string;
    title: string;
    body: string;
    back: string;
    contact: string;
  };
  businessUnitsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    back: string;
    unitLabel: string;
    other: string;
    seeUnit: string;
  };
  blogPage: { eyebrow: string; title: string };
  blogDetail: { back: string; placeholder: string };
  contactPage: {
    eyebrow: string;
    title: string;
    headquarters: string;
    headquartersBody: string;
    phone: string;
    phoneBody: string;
    email: string;
    emailBody: string;
  };
  speakPage: {
    eyebrow: string;
    title: string;
    body: string;
    bullets: string[];
    thanksTitle: string;
    thanksBody: string;
    fields: {
      name: string;
      email: string;
      phone: string;
      company: string;
      interest: string;
      interestPlaceholder: string;
      message: string;
    };
    send: string;
    disclaimer: string;
  };
  onPage: {
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
    p3Before: string;
    p3Bold: string;
    p3After: string;
    cta: string;
  };
  successStoriesPage: {
    eyebrow: string;
    title: string;
    cta: string;
  };
  caseDetail: {
    back: string;
    cta: string;
    p1: string;
    p2Before: string;
    context: string;
    contextBody: string;
    approach: string;
    approachBody: string;
    results: string;
    resultsBody: string;
    nextLabel: string;
  };
};

// -- NAV hrefs (language-agnostic) ---------------------------------------------
const HREFS = {
  main: {
    on: "/on",
    businessUnits: "/business-units",
    successStories: "/success-stories",
    contents: "/contents/blog",
    customer: "/customer-area/contact-us",
  },
  businessUnits: [
    "print-solutions",
    "it-devices",
    "process-solutions",
    "label-solutions",
    "retail-experience",
    "customer-experience",
    "it-solutions",
    "business-consulting",
    "cybersecurity-solutions",
    "data-ai-solutions",
  ],
  on: {
    selbetti: "/on",
    careers: "/on/careers",
    partners: "/on/partners",
    press: "/on/press",
    brand: "/on/brand",
    restricted: "/on/restricted",
  },
  contents: {
    successStories: "/success-stories",
    blog: "/contents/blog",
    freeMaterials: "/contents/free-materials",
    webinars: "/contents/webinars",
    mediaKit: "/contents/media-kit",
  },
  customer: {
    contactUs: "/customer-area/contact-us",
    portal: "https://portal.selbetti.com.br",
    speak: "/customer-area/speak-to-a-specialist",
  },
};

// -- Translations --------------------------------------------------------------

const EN: Dict = {
  header: {
    searchLabel: "Search",
    langLabel: "Language",
    speakToSpecialist: "Speak to a Specialist",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  nav: {
    main: [
      { label: "On", href: HREFS.main.on },
      { label: "Business Units", href: HREFS.main.businessUnits },
      { label: "Success Stories", href: HREFS.main.successStories },
      { label: "Contents", href: HREFS.main.contents },
      { label: "Customer Area", href: HREFS.main.customer },
    ],
    businessUnits: [
      { label: "Print Solutions", href: `/business-units/print-solutions` },
      { label: "IT Devices", href: `/business-units/it-devices` },
      { label: "Process Solutions", href: `/business-units/process-solutions` },
      { label: "Label Solutions", href: `/business-units/label-solutions` },
      { label: "Retail Experience", href: `/business-units/retail-experience` },
      { label: "Customer Experience", href: `/business-units/customer-experience` },
      { label: "IT Solutions", href: `/business-units/it-solutions` },
      { label: "Business Consulting", href: `/business-units/business-consulting` },
      { label: "Cybersecurity Solutions", href: `/business-units/cybersecurity-solutions` },
      { label: "Data & AI Solutions", href: `/business-units/data-ai-solutions` },
    ],
    on: [
      { label: "Selbetti", href: HREFS.on.selbetti },
      { label: "Work with us", href: HREFS.on.careers },
      { label: "Become a Partner", href: HREFS.on.partners },
      { label: "Press Office", href: HREFS.on.press },
      { label: "Our Brand", href: HREFS.on.brand },
      { label: "Restricted area", href: HREFS.on.restricted },
    ],
    contents: [
      { label: "Success Stories", href: HREFS.contents.successStories },
      { label: "Blog", href: HREFS.contents.blog },
      { label: "Free Materials", href: HREFS.contents.freeMaterials },
      { label: "Webinars", href: HREFS.contents.webinars },
      { label: "Media Kit", href: HREFS.contents.mediaKit },
    ],
    customer: [
      { label: "Contact Us", href: HREFS.customer.contactUs },
      { label: "Customer Portal", href: HREFS.customer.portal },
      { label: "Speak to a Specialist", href: HREFS.customer.speak },
    ],
  },
  footerCols: {
    on: "On",
    businessUnits: "Business Units",
    contents: "Contents",
    customer: "Customer Area",
  },
  footer: {
    rights: "Selbetti Tecnologia SA — 2026 — All Rights Reserved",
    privacy: "Privacy",
    ethics: "Ethics Channel",
    social: "Social Responsibility",
    producedBy: "Produced by MEGA",
  },
  newsletter: {
    title: "Subscribe to our newsletter",
    subtitle:
      "Cases, benchmarks and insights — straight from our specialists, once a month.",
    placeholder: "E-mail",
    submitLabel: "Subscribe",
    thanks: "Thanks — check your inbox to confirm.",
  },
  chat: {
    specialist: "Ana · Specialist",
    online: "Online now",
    message:
      "Hi! I can route your question to the right Selbetti specialist. How can we help?",
    start: "Start a conversation",
    openLabel: "Open chat",
    closeLabel: "Close chat",
  },
  hero: [
    {
      id: "journey",
      eyebrow: "Digital Transformation",
      title: "Your digital transformation journey starts here.",
      subtitle:
        "From process automation to artificial intelligence, we offer complete solutions for companies that want to grow with technology, innovation, and efficiency.",
      ctaLabel: "Speak to a Specialist",
      ctaHref: HREFS.customer.speak,
    },
    {
      id: "hr",
      eyebrow: "HR & People",
      title:
        "Is your HR department strategic, or is it still hindering the company's growth?",
      subtitle:
        "Transform People & Culture into a driver of results with process automation, data and specialized consulting.",
      ctaLabel: "Discover how",
      ctaHref: "/business-units/process-solutions",
    },
    {
      id: "casas-bahia",
      eyebrow: "Success Story · Retail",
      title:
        "Innovate at the point of sale like Casas Bahia with Selbetti electronic labels.",
      subtitle:
        "Real-time price accuracy, omnichannel integration and a frictionless store experience.",
      ctaLabel: "See the full case",
      ctaHref: "/success-stories/casas-bahia",
    },
  ],
  institutional: {
    eyebrow: "About Selbetti",
    title: "We were born from evolution and we grow through innovation.",
    body1Before: "Selbetti Tecnologia has consolidated decades of experience and over ",
    body1Bold: "40 strategic acquisitions",
    body1Middle:
      " to become your end-to-end technology partner. With a team of over ",
    body1Bold2: "2,500 specialists",
    body1After:
      " and a comprehensive portfolio — from efficient print and device management to the implementation of complex cybersecurity, AI and customer experience projects.",
    body2Before:
      "We've simplified the technology so you can focus on what really matters: ",
    body2Bold: "results",
    body2After: ". We are the force behind your technological journey.",
    stats: [
      { big: "+40", small: "Strategic acquisitions" },
      { big: "+2.5k", small: "Specialists" },
      { big: "+6k", small: "Customers" },
    ],
    learnMore: "Learn about Selbetti",
    sinceLabel: "Since",
    sinceNote: "Four decades orchestrating tech.",
    playLabel: "Play institutional video",
    imgAlt: "Selbetti team collaborating",
  },
  solutionsSection: {
    eyebrow: "Business Units",
    title: "A complete universe of solutions for every challenge your business faces.",
    subtitle:
      "Ten business units, one orchestrated operation — so you can stop stitching vendors together and start delivering outcomes.",
  },
  solutions: [
    { slug: "print-solutions", title: "Print Solutions", desc: "Intelligence and economy in managing your print job." },
    { slug: "it-devices", title: "IT Devices", desc: "IT Outsourcing, Refurbished Equipment and Security Services." },
    { slug: "label-solutions", title: "Label Solutions", desc: "Precision and Traceability for your operation." },
    { slug: "process-solutions", title: "Process Solutions", desc: "Automate tasks and optimize processes." },
    { slug: "it-solutions", title: "IT Solutions", desc: "Managed, secure, and future-proof IT infrastructure." },
    { slug: "customer-experience", title: "Customer Experience", desc: "Integrated service that generates personalized experiences." },
    { slug: "retail-experience", title: "Retail Experience", desc: "Solutions for the Retail of the Future." },
    { slug: "business-consulting", title: "Business Consulting", desc: "Strategy and Technology to transform your business." },
    { slug: "data-ai-solutions", title: "Data & AI Solutions", desc: "Corporate Governance, Data, and AI." },
    { slug: "cybersecurity-solutions", title: "Cybersecurity Solutions", desc: "Cybersecurity, Information Security and Compliance." },
  ],
  clients: {
    eyebrow: "Clients",
    title: "+6 thousand customers.",
    subtitle: "Brands that trust us to run the tech.",
  },
  numbersSection: {
    titlePre: "Selbetti in",
    titleHighlight: "Numbers",
    subtitle: "Hover over each card to uncover our trajectory.",
  },
  numbers: [
    {
      value: "+40",
      unit: "Years",
      caption: "Experience in technology",
      backTitle: "Digital heritage",
      backBody:
        "Four decades transforming the trajectory of hundreds of companies with innovative solutions and an unshakable focus on concrete results.",
    },
    {
      value: "2.5k",
      unit: "Specialists",
      caption: "Distributed across the country",
      backTitle: "Human capital",
      backBody:
        "A team spread throughout Brazil, ready to deliver high-performance technical support and agile consulting wherever you are.",
    },
    {
      value: "+40",
      unit: "Acquisitions",
      caption: "Strategic M&A operations",
      backTitle: "Ecosystem expansion",
      backBody:
        "We integrate the best technologies on the market to build a 360° portfolio of solutions for your business.",
    },
  ],
  oneStop: {
    eyebrow: "One-Stop-Tech",
    title: "The one-stop-tech company you deserve.",
    titlePre: "The strategic alliance your",
    titleHighlight: "business deserves.",
    subtitle:
      "Technology with purpose, solutions with real impact on your business. Scroll to discover our pillars.",
    tags: ["Retail Experience", "Customer Experience", "Business Solutions"],
    imgAlt: "Integrated technology operation",
    benefits: [
      {
        title: "Integrated vision",
        body: "A single partner orchestrating print, devices, data, cybersecurity and customer experience under one governance model.",
      },
      {
        title: "Constant innovation",
        body: "Dedicated R&D, strategic acquisitions and partnerships with global leaders keep your stack ahead of the curve.",
      },
      {
        title: "Customer focus",
        body: "SLA-driven support, named specialists and quarterly business reviews focused on your outcomes, not ours.",
      },
      {
        title: "Proven experience",
        body: "+6,000 customers, +2,500 specialists and 40+ strategic acquisitions distilled into repeatable playbooks.",
      },
      {
        title: "Measurable results",
        body: "Every engagement starts with baseline KPIs and ends with auditable impact — cost, risk, revenue, experience.",
      },
    ],
  },
  casesSection: {
    eyebrow: "Success Stories",
    title: "The tech stories of those who trust Selbetti.",
    prev: "Previous case",
    next: "Next case",
    cta: "See the full case study.",
    viewAll: "Click here to see all of Selbetti's success stories.",
  },
  cases: [
    {
      slug: "casas-bahia",
      category: "Retail Experience",
      title: "Casas Bahia innovates at the point of sale with electronic labels.",
      description:
        "Dynamic pricing across thousands of stores, omnichannel integration and frictionless store operations — all orchestrated by Selbetti.",
    },
    {
      slug: "engie",
      category: "IT Solutions",
      title: "Engie streamlines its nationwide IT operation with a managed model.",
      description:
        "24/7 monitoring, predictable costs and a single point of accountability across all Brazilian sites.",
    },
    {
      slug: "hermes-pardini",
      category: "Process Solutions",
      title: "Hermes Pardini automates lab logistics with process intelligence.",
      description:
        "Hyperautomation reduced manual steps by 62% and cut turnaround time on key exams across the network.",
    },
    {
      slug: "grsa",
      category: "Customer Experience",
      title: "GRSA elevates customer experience with integrated service.",
      description:
        "A unified contact layer brought CSAT up by 18pp while cutting cost-to-serve in half.",
    },
    {
      slug: "leroy-merlin",
      category: "Data & AI",
      title: "Leroy Merlin unlocks retail insights with a governed data platform.",
      description:
        "From fragmented warehouses to a single source of truth powering forecasting, assortment and pricing.",
    },
  ],
  partnersSection: {
    eyebrow: "Partners",
    title: "World-class technology, curated and integrated.",
    subtitle:
      "We partner with global leaders to deliver reference architectures — not patchwork stacks.",
    certificationsTitle: "Certifications & recognitions.",
  },
  certifications: [
    { title: "ISO 27001", desc: "Information Security Management" },
    { title: "ISO 9001", desc: "Quality Management System" },
    { title: "LGPD", desc: "Brazilian Data Protection Compliance" },
    { title: "Great Place to Work", desc: "Certified employer of choice" },
  ],
  blogSection: {
    eyebrow: "Blog",
    title: "Check out the latest articles.",
    prev: "Previous post",
    next: "Next post",
    readMin: "min read",
  },
  blogPosts: [
    {
      slug: "ai-operations-playbook",
      category: "Data & AI",
      title: "A practical playbook for putting AI into enterprise operations.",
      excerpt:
        "Five patterns we keep seeing in successful AI rollouts — and three that consistently stall.",
    },
    {
      slug: "electronic-labels-retail",
      category: "Retail Experience",
      title: "Why electronic labels are becoming a default in modern retail.",
      excerpt:
        "Beyond dynamic pricing: how ESLs unlock omnichannel, shrink and operations gains.",
    },
    {
      slug: "zero-trust-basics",
      category: "Cybersecurity",
      title: "Zero Trust without the hype: what actually moves the needle.",
      excerpt:
        "A pragmatic 90-day plan for getting identity, device posture and segmentation in order.",
    },
    {
      slug: "print-fleet-tco",
      category: "Print Solutions",
      title: "The hidden TCO of an unmanaged print fleet.",
      excerpt:
        "Energy, consumables, support tickets and compliance — the four lines most CFOs miss.",
    },
  ],
  faqSection: { eyebrow: "FAQ", title: "Frequently asked questions." },
  faqItems: [
    {
      q: "How does Selbetti address the lack of integration between solutions?",
      a: "We act as a single accountable partner across the stack — print, devices, data, cybersecurity and CX — with a shared governance model, a single SLA and dedicated specialists per domain, so integration becomes a design choice rather than an afterthought.",
    },
    {
      q: "How does Selbetti's technology solutions hub work?",
      a: "It combines a nationwide service network, a 24/7 NOC/SOC and a portfolio built through +40 strategic acquisitions. Customers consume it as a managed service, a project or a hybrid — always with measurable KPIs.",
    },
    {
      q: "Can I start with a single solution and expand later?",
      a: "Yes — most of our customers start with one business unit (often Print Solutions or IT Devices) and grow the relationship as the value becomes visible. There is no forced bundling.",
    },
    {
      q: "How are results measured during an engagement?",
      a: "Every engagement begins with a baseline assessment: cost, risk, experience and revenue KPIs. Progress is reviewed in quarterly business reviews and surfaced in an executive dashboard.",
    },
    {
      q: "Does Selbetti operate outside of Brazil?",
      a: "Yes. While our core operation is Brazilian, we support multinational customers with regional delivery partners and remote managed services.",
    },
  ],
  notFound: {
    eyebrow: "Error 404",
    title: "Page not found.",
    body: "The page you are looking for doesn't exist or has been moved.",
    back: "Back to home",
    contact: "Contact us →",
  },
  businessUnitsPage: {
    eyebrow: "Business Units",
    title: "A complete universe of solutions.",
    subtitle: "Ten business units, one orchestrated operation.",
    back: "← Business Units",
    unitLabel: "Business Unit",
    other: "Other business units",
    seeUnit: "See unit",
  },
  blogPage: { eyebrow: "Blog", title: "Check out the latest articles." },
  blogDetail: {
    back: "← All posts",
    placeholder:
      "This post body is a placeholder. In production, wire this to a headless CMS (Sanity, Payload, Strapi) and render MDX or portable-text blocks here.",
  },
  contactPage: {
    eyebrow: "Contact",
    title: "Talk to us.",
    headquarters: "Headquarters",
    headquartersBody: "Av. Paulista, 1000 · Bela Vista · São Paulo · SP",
    phone: "Phone",
    phoneBody: "+55 11 0000-0000",
    email: "E-mail",
    emailBody: "contato@selbetti.com.br",
  },
  speakPage: {
    eyebrow: "Customer Area",
    title: "Speak to a Selbetti specialist.",
    body: "Tell us a bit about your operation and the outcomes you need. A dedicated specialist will get back within one business day to align the best-fit approach.",
    bullets: [
      "+2,500 specialists across the country.",
      "10 integrated business units under one governance model.",
      "Every engagement starts with measurable baseline KPIs.",
    ],
    thanksTitle: "Thanks!",
    thanksBody:
      "Your message is with our specialists. Expect a reply within one business day.",
    fields: {
      name: "Full name",
      email: "Corporate e-mail",
      phone: "Phone",
      company: "Company",
      interest: "Area of interest",
      interestPlaceholder: "Select a business unit…",
      message: "How can we help?",
    },
    send: "Send message",
    disclaimer: "By submitting, you agree to Selbetti's Privacy Policy.",
  },
  onPage: {
    eyebrow: "On · About Selbetti",
    title: "We were born from evolution and we grow through innovation.",
    p1: "Selbetti Tecnologia has consolidated decades of experience and over 40 strategic acquisitions to become your end-to-end technology partner.",
    p2: "With a team of over 2,500 specialists and a comprehensive portfolio — from efficient print and device management to the implementation of complex cybersecurity, AI and customer experience projects.",
    p3Before: "We've simplified the technology so you can focus on what really matters: ",
    p3Bold: "results",
    p3After: ". We are the force behind your technological journey.",
    cta: "Speak to a Specialist",
  },
  successStoriesPage: {
    eyebrow: "Success Stories",
    title: "The tech stories of those who trust Selbetti.",
    cta: "See the full case study.",
  },
  caseDetail: {
    back: "← All success stories",
    cta: "Talk about a similar project",
    p1: "This case page is a placeholder — in production it would pull from a CMS and include narrative, metrics, a pull-quote from the customer and a gallery.",
    p2Before: "Typical structure: ",
    context: "Context",
    contextBody: " · The challenge the customer was facing · ",
    approach: "Approach",
    approachBody: " · How Selbetti orchestrated the solution · ",
    results: "Results",
    resultsBody: " · KPIs and business impact · ",
    nextLabel: "What's next",
  },
};

const PT: Dict = {
  header: {
    searchLabel: "Buscar",
    langLabel: "Idioma",
    speakToSpecialist: "Fale com um especialista",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
  },
  nav: {
    main: [
      { label: "On", href: HREFS.main.on },
      { label: "Unidades de Negócio", href: HREFS.main.businessUnits },
      { label: "Cases de Sucesso", href: HREFS.main.successStories },
      { label: "Conteúdos", href: HREFS.main.contents },
      { label: "Área do Cliente", href: HREFS.main.customer },
    ],
    businessUnits: [
      { label: "Print Solutions", href: `/business-units/print-solutions` },
      { label: "Dispositivos de TI", href: `/business-units/it-devices` },
      { label: "Process Solutions", href: `/business-units/process-solutions` },
      { label: "Label Solutions", href: `/business-units/label-solutions` },
      { label: "Retail Experience", href: `/business-units/retail-experience` },
      { label: "Customer Experience", href: `/business-units/customer-experience` },
      { label: "IT Solutions", href: `/business-units/it-solutions` },
      { label: "Business Consulting", href: `/business-units/business-consulting` },
      { label: "Cybersecurity Solutions", href: `/business-units/cybersecurity-solutions` },
      { label: "Data & AI Solutions", href: `/business-units/data-ai-solutions` },
    ],
    on: [
      { label: "Selbetti", href: HREFS.on.selbetti },
      { label: "Trabalhe com a gente", href: HREFS.on.careers },
      { label: "Seja um Parceiro", href: HREFS.on.partners },
      { label: "Imprensa", href: HREFS.on.press },
      { label: "Nossa Marca", href: HREFS.on.brand },
      { label: "Área restrita", href: HREFS.on.restricted },
    ],
    contents: [
      { label: "Cases de Sucesso", href: HREFS.contents.successStories },
      { label: "Blog", href: HREFS.contents.blog },
      { label: "Materiais Gratuitos", href: HREFS.contents.freeMaterials },
      { label: "Webinars", href: HREFS.contents.webinars },
      { label: "Media Kit", href: HREFS.contents.mediaKit },
    ],
    customer: [
      { label: "Fale Conosco", href: HREFS.customer.contactUs },
      { label: "Portal do Cliente", href: HREFS.customer.portal },
      { label: "Fale com um especialista", href: HREFS.customer.speak },
    ],
  },
  footerCols: {
    on: "On",
    businessUnits: "Unidades de Negócio",
    contents: "Conteúdos",
    customer: "Área do Cliente",
  },
  footer: {
    rights: "Selbetti Tecnologia SA — 2026 — Todos os Direitos Reservados",
    privacy: "Privacidade",
    ethics: "Canal de Ética",
    social: "Responsabilidade Social",
    producedBy: "Produzido pela MEGA",
  },
  newsletter: {
    title: "Inscreva-se na nossa newsletter",
    subtitle:
      "Cases, benchmarks e insights — direto dos nossos especialistas, uma vez por mês.",
    placeholder: "E-mail",
    submitLabel: "Inscrever",
    thanks: "Obrigado — verifique sua caixa de entrada para confirmar.",
  },
  chat: {
    specialist: "Ana · Especialista",
    online: "Online agora",
    message:
      "Olá! Posso direcionar sua pergunta para o especialista certo da Selbetti. Como podemos ajudar?",
    start: "Iniciar conversa",
    openLabel: "Abrir chat",
    closeLabel: "Fechar chat",
  },
  hero: [
    {
      id: "journey",
      eyebrow: "Transformação Digital",
      title: "Sua jornada de transformação digital começa aqui.",
      subtitle:
        "Da automação de processos à inteligência artificial, oferecemos soluções completas para empresas que querem crescer com tecnologia, inovação e eficiência.",
      ctaLabel: "Fale com um especialista",
      ctaHref: HREFS.customer.speak,
    },
    {
      id: "hr",
      eyebrow: "RH & Pessoas",
      title:
        "Seu RH é estratégico ou ainda está atrapalhando o crescimento da empresa?",
      subtitle:
        "Transforme Pessoas & Cultura em um motor de resultados com automação de processos, dados e consultoria especializada.",
      ctaLabel: "Descubra como",
      ctaHref: "/business-units/process-solutions",
    },
    {
      id: "casas-bahia",
      eyebrow: "Case de Sucesso · Varejo",
      title:
        "Inove no ponto de venda como a Casas Bahia com as etiquetas eletrônicas da Selbetti.",
      subtitle:
        "Precificação em tempo real, integração omnichannel e uma experiência de loja sem atritos.",
      ctaLabel: "Ver o case completo",
      ctaHref: "/success-stories/casas-bahia",
    },
  ],
  institutional: {
    eyebrow: "Sobre a Selbetti",
    title: "Nascemos da evolução e crescemos por meio da inovação.",
    body1Before: "A Selbetti Tecnologia consolidou décadas de experiência e mais de ",
    body1Bold: "40 aquisições estratégicas",
    body1Middle:
      " para se tornar seu parceiro de tecnologia de ponta a ponta. Com um time de mais de ",
    body1Bold2: "2.500 especialistas",
    body1After:
      " e um portfólio abrangente — da gestão eficiente de impressão e dispositivos à implementação de projetos complexos de cibersegurança, IA e experiência do cliente.",
    body2Before:
      "Simplificamos a tecnologia para que você possa focar no que realmente importa: ",
    body2Bold: "resultados",
    body2After: ". Somos a força por trás da sua jornada tecnológica.",
    stats: [
      { big: "+40", small: "Aquisições estratégicas" },
      { big: "+2,5k", small: "Especialistas" },
      { big: "+6k", small: "Clientes" },
    ],
    learnMore: "Conheça a Selbetti",
    sinceLabel: "Desde",
    sinceNote: "Quatro décadas orquestrando tecnologia.",
    playLabel: "Reproduzir vídeo institucional",
    imgAlt: "Equipe Selbetti colaborando",
  },
  solutionsSection: {
    eyebrow: "Unidades de Negócio",
    title: "Um universo completo de soluções para cada desafio do seu negócio.",
    subtitle:
      "Dez unidades de negócio, uma operação orquestrada — para você parar de costurar fornecedores e começar a entregar resultados.",
  },
  solutions: [
    { slug: "print-solutions", title: "Print Solutions", desc: "Inteligência e economia na gestão do seu parque de impressão." },
    { slug: "it-devices", title: "Dispositivos de TI", desc: "Outsourcing de TI, Equipamentos Recondicionados e Serviços de Segurança." },
    { slug: "label-solutions", title: "Label Solutions", desc: "Precisão e rastreabilidade para a sua operação." },
    { slug: "process-solutions", title: "Process Solutions", desc: "Automatize tarefas e otimize processos." },
    { slug: "it-solutions", title: "IT Solutions", desc: "Infraestrutura de TI gerenciada, segura e preparada para o futuro." },
    { slug: "customer-experience", title: "Customer Experience", desc: "Atendimento integrado que gera experiências personalizadas." },
    { slug: "retail-experience", title: "Retail Experience", desc: "Soluções para o Varejo do Futuro." },
    { slug: "business-consulting", title: "Business Consulting", desc: "Estratégia e tecnologia para transformar o seu negócio." },
    { slug: "data-ai-solutions", title: "Data & AI Solutions", desc: "Governança Corporativa, Dados e IA." },
    { slug: "cybersecurity-solutions", title: "Cybersecurity Solutions", desc: "Cibersegurança, Segurança da Informação e Compliance." },
  ],
  clients: {
    eyebrow: "Clientes",
    title: "+6 mil clientes.",
    subtitle: "Marcas que confiam em nós para rodar a tecnologia.",
  },
  numbersSection: {
    titlePre: "Selbetti em",
    titleHighlight: "Cifras",
    subtitle: "Passe o mouse sobre cada card e descubra nossa trajetória.",
  },
  numbers: [
    {
      value: "+40",
      unit: "Anos",
      caption: "Experiência em tecnologia",
      backTitle: "Tradição digital",
      backBody:
        "Quatro décadas transformando a trajetória de centenas de empresas com soluções inovadoras e foco inabalável em resultados concretos.",
    },
    {
      value: "+2,5k",
      unit: "Especialistas",
      caption: "Distribuídos por todo o país",
      backTitle: "Capital humano",
      backBody:
        "Um time espalhado pelo Brasil inteiro, pronto para oferecer suporte técnico de alta performance e consultoria ágil onde você estiver.",
    },
    {
      value: "+40",
      unit: "Aquisições",
      caption: "Operações estratégicas de M&A",
      backTitle: "Expansão de ecossistema",
      backBody:
        "Integramos as melhores tecnologias do mercado para montar um portfólio de soluções 360° para o seu negócio.",
    },
  ],
  oneStop: {
    eyebrow: "One-Stop-Tech",
    title: "A empresa one-stop-tech que você merece.",
    titlePre: "A aliança estratégica que a sua",
    titleHighlight: "empresa merece.",
    subtitle:
      "Tecnologia com propósito, soluções com impacto real no seu negócio. Role a tela para descobrir os nossos pilares.",
    tags: ["Retail Experience", "Customer Experience", "Business Solutions"],
    imgAlt: "Operação de tecnologia integrada",
    benefits: [
      {
        title: "Visão integrada",
        body: "Um único parceiro orquestrando impressão, dispositivos, dados, cibersegurança e experiência do cliente em um só modelo de governança.",
      },
      {
        title: "Inovação constante",
        body: "P&D dedicado, aquisições estratégicas e parcerias com líderes globais mantêm seu stack sempre à frente.",
      },
      {
        title: "Foco no cliente",
        body: "Suporte orientado por SLA, especialistas nomeados e reuniões trimestrais de negócio focadas nos seus resultados.",
      },
      {
        title: "Experiência comprovada",
        body: "+6.000 clientes, +2.500 especialistas e mais de 40 aquisições estratégicas destilados em playbooks replicáveis.",
      },
      {
        title: "Resultados mensuráveis",
        body: "Todo projeto começa com KPIs de base e termina com impacto auditável — custo, risco, receita, experiência.",
      },
    ],
  },
  casesSection: {
    eyebrow: "Cases de Sucesso",
    title: "As histórias de tecnologia de quem confia na Selbetti.",
    prev: "Case anterior",
    next: "Próximo case",
    cta: "Ver o case completo.",
    viewAll: "Clique aqui para ver todos os cases de sucesso da Selbetti.",
  },
  cases: [
    {
      slug: "casas-bahia",
      category: "Retail Experience",
      title: "Casas Bahia inova no ponto de venda com etiquetas eletrônicas.",
      description:
        "Precificação dinâmica em milhares de lojas, integração omnichannel e operação sem atritos — tudo orquestrado pela Selbetti.",
    },
    {
      slug: "engie",
      category: "IT Solutions",
      title: "Engie simplifica sua operação de TI nacional com modelo gerenciado.",
      description:
        "Monitoramento 24/7, custos previsíveis e um único ponto de responsabilidade em todas as operações no Brasil.",
    },
    {
      slug: "hermes-pardini",
      category: "Process Solutions",
      title: "Hermes Pardini automatiza a logística laboratorial com inteligência de processos.",
      description:
        "Hiperautomação reduziu etapas manuais em 62% e encurtou o tempo de entrega de exames críticos na rede.",
    },
    {
      slug: "grsa",
      category: "Customer Experience",
      title: "GRSA eleva a experiência do cliente com atendimento integrado.",
      description:
        "Uma camada unificada de contato elevou o CSAT em 18pp e reduziu o custo de atendimento pela metade.",
    },
    {
      slug: "leroy-merlin",
      category: "Data & AI",
      title: "Leroy Merlin destrava insights de varejo com uma plataforma de dados governada.",
      description:
        "De data warehouses fragmentados a uma fonte única de verdade impulsionando previsão, sortimento e preço.",
    },
  ],
  partnersSection: {
    eyebrow: "Parceiros",
    title: "Tecnologia de classe mundial, curada e integrada.",
    subtitle:
      "Somos parceiros de líderes globais para entregar arquiteturas de referência — não stacks improvisados.",
    certificationsTitle: "Certificações e reconhecimentos.",
  },
  certifications: [
    { title: "ISO 27001", desc: "Gestão de Segurança da Informação" },
    { title: "ISO 9001", desc: "Sistema de Gestão da Qualidade" },
    { title: "LGPD", desc: "Conformidade com a Lei Geral de Proteção de Dados" },
    { title: "Great Place to Work", desc: "Empregador certificado pela qualidade" },
  ],
  blogSection: {
    eyebrow: "Blog",
    title: "Confira os artigos mais recentes.",
    prev: "Post anterior",
    next: "Próximo post",
    readMin: "min de leitura",
  },
  blogPosts: [
    {
      slug: "ai-operations-playbook",
      category: "Data & AI",
      title: "Um playbook prático para levar IA à operação da empresa.",
      excerpt:
        "Cinco padrões que vemos em rollouts de IA bem-sucedidos — e três que sempre emperram.",
    },
    {
      slug: "electronic-labels-retail",
      category: "Retail Experience",
      title: "Por que as etiquetas eletrônicas estão virando padrão no varejo moderno.",
      excerpt:
        "Além da precificação dinâmica: como ESLs destravam omnichannel, redução de perdas e ganhos operacionais.",
    },
    {
      slug: "zero-trust-basics",
      category: "Cibersegurança",
      title: "Zero Trust sem hype: o que realmente move o ponteiro.",
      excerpt:
        "Um plano pragmático de 90 dias para organizar identidade, postura de dispositivo e segmentação.",
    },
    {
      slug: "print-fleet-tco",
      category: "Print Solutions",
      title: "O TCO oculto de um parque de impressão não gerenciado.",
      excerpt:
        "Energia, consumíveis, tickets de suporte e compliance — as quatro linhas que a maioria dos CFOs esquece.",
    },
  ],
  faqSection: { eyebrow: "FAQ", title: "Perguntas frequentes." },
  faqItems: [
    {
      q: "Como a Selbetti endereça a falta de integração entre soluções?",
      a: "Atuamos como um único parceiro responsável por todo o stack — impressão, dispositivos, dados, cibersegurança e CX — com um modelo de governança compartilhado, um SLA único e especialistas dedicados por domínio, para que a integração seja uma escolha de design e não um remendo.",
    },
    {
      q: "Como funciona o hub de soluções de tecnologia da Selbetti?",
      a: "Combina uma rede nacional de serviços, NOC/SOC 24/7 e um portfólio construído por meio de +40 aquisições estratégicas. Os clientes consomem como serviço gerenciado, projeto ou híbrido — sempre com KPIs mensuráveis.",
    },
    {
      q: "Posso começar com uma única solução e expandir depois?",
      a: "Sim — a maioria dos nossos clientes começa com uma unidade de negócio (frequentemente Print Solutions ou Dispositivos de TI) e amplia a relação conforme o valor aparece. Não existe venda casada.",
    },
    {
      q: "Como os resultados são medidos durante um projeto?",
      a: "Todo projeto começa com um diagnóstico de base: KPIs de custo, risco, experiência e receita. O progresso é revisado em reuniões trimestrais de negócio e exposto em um painel executivo.",
    },
    {
      q: "A Selbetti opera fora do Brasil?",
      a: "Sim. Embora nosso core seja brasileiro, atendemos clientes multinacionais com parceiros regionais de entrega e serviços gerenciados remotos.",
    },
  ],
  notFound: {
    eyebrow: "Erro 404",
    title: "Página não encontrada.",
    body: "A página que você procura não existe ou foi movida.",
    back: "Voltar para o início",
    contact: "Fale conosco →",
  },
  businessUnitsPage: {
    eyebrow: "Unidades de Negócio",
    title: "Um universo completo de soluções.",
    subtitle: "Dez unidades de negócio, uma operação orquestrada.",
    back: "← Unidades de Negócio",
    unitLabel: "Unidade de Negócio",
    other: "Outras unidades de negócio",
    seeUnit: "Ver unidade",
  },
  blogPage: { eyebrow: "Blog", title: "Confira os artigos mais recentes." },
  blogDetail: {
    back: "← Todos os posts",
    placeholder:
      "O corpo deste post é um placeholder. Em produção, conecte a um CMS headless (Sanity, Payload, Strapi) e renderize MDX ou blocos de portable-text aqui.",
  },
  contactPage: {
    eyebrow: "Contato",
    title: "Fale com a gente.",
    headquarters: "Sede",
    headquartersBody: "Av. Paulista, 1000 · Bela Vista · São Paulo · SP",
    phone: "Telefone",
    phoneBody: "+55 11 0000-0000",
    email: "E-mail",
    emailBody: "contato@selbetti.com.br",
  },
  speakPage: {
    eyebrow: "Área do Cliente",
    title: "Fale com um especialista Selbetti.",
    body: "Conte um pouco sobre a sua operação e os resultados que você precisa. Um especialista dedicado retorna em até um dia útil para alinhar a melhor abordagem.",
    bullets: [
      "+2.500 especialistas em todo o país.",
      "10 unidades de negócio integradas sob um único modelo de governança.",
      "Todo projeto começa com KPIs de base mensuráveis.",
    ],
    thanksTitle: "Obrigado!",
    thanksBody:
      "Sua mensagem já está com nossos especialistas. O retorno sai em até um dia útil.",
    fields: {
      name: "Nome completo",
      email: "E-mail corporativo",
      phone: "Telefone",
      company: "Empresa",
      interest: "Área de interesse",
      interestPlaceholder: "Selecione uma unidade de negócio…",
      message: "Como podemos ajudar?",
    },
    send: "Enviar mensagem",
    disclaimer: "Ao enviar, você concorda com a Política de Privacidade da Selbetti.",
  },
  onPage: {
    eyebrow: "On · Sobre a Selbetti",
    title: "Nascemos da evolução e crescemos por meio da inovação.",
    p1: "A Selbetti Tecnologia consolidou décadas de experiência e mais de 40 aquisições estratégicas para se tornar seu parceiro de tecnologia de ponta a ponta.",
    p2: "Com um time de mais de 2.500 especialistas e um portfólio abrangente — da gestão eficiente de impressão e dispositivos à implementação de projetos complexos de cibersegurança, IA e experiência do cliente.",
    p3Before: "Simplificamos a tecnologia para que você possa focar no que realmente importa: ",
    p3Bold: "resultados",
    p3After: ". Somos a força por trás da sua jornada tecnológica.",
    cta: "Fale com um especialista",
  },
  successStoriesPage: {
    eyebrow: "Cases de Sucesso",
    title: "As histórias de tecnologia de quem confia na Selbetti.",
    cta: "Ver o case completo.",
  },
  caseDetail: {
    back: "← Todos os cases de sucesso",
    cta: "Falar sobre um projeto similar",
    p1: "Esta página de case é um placeholder — em produção seria puxada de um CMS e incluiria narrativa, métricas, citação do cliente e galeria.",
    p2Before: "Estrutura típica: ",
    context: "Contexto",
    contextBody: " · O desafio enfrentado pelo cliente · ",
    approach: "Abordagem",
    approachBody: " · Como a Selbetti orquestrou a solução · ",
    results: "Resultados",
    resultsBody: " · KPIs e impacto no negócio · ",
    nextLabel: "Próximos passos",
  },
};

const ES: Dict = {
  header: {
    searchLabel: "Buscar",
    langLabel: "Idioma",
    speakToSpecialist: "Habla con un especialista",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
  },
  nav: {
    main: [
      { label: "On", href: HREFS.main.on },
      { label: "Unidades de Negocio", href: HREFS.main.businessUnits },
      { label: "Casos de Éxito", href: HREFS.main.successStories },
      { label: "Contenidos", href: HREFS.main.contents },
      { label: "Área del Cliente", href: HREFS.main.customer },
    ],
    businessUnits: [
      { label: "Print Solutions", href: `/business-units/print-solutions` },
      { label: "Dispositivos de TI", href: `/business-units/it-devices` },
      { label: "Process Solutions", href: `/business-units/process-solutions` },
      { label: "Label Solutions", href: `/business-units/label-solutions` },
      { label: "Retail Experience", href: `/business-units/retail-experience` },
      { label: "Customer Experience", href: `/business-units/customer-experience` },
      { label: "IT Solutions", href: `/business-units/it-solutions` },
      { label: "Business Consulting", href: `/business-units/business-consulting` },
      { label: "Cybersecurity Solutions", href: `/business-units/cybersecurity-solutions` },
      { label: "Data & AI Solutions", href: `/business-units/data-ai-solutions` },
    ],
    on: [
      { label: "Selbetti", href: HREFS.on.selbetti },
      { label: "Trabaja con nosotros", href: HREFS.on.careers },
      { label: "Sé un Socio", href: HREFS.on.partners },
      { label: "Prensa", href: HREFS.on.press },
      { label: "Nuestra Marca", href: HREFS.on.brand },
      { label: "Área restringida", href: HREFS.on.restricted },
    ],
    contents: [
      { label: "Casos de Éxito", href: HREFS.contents.successStories },
      { label: "Blog", href: HREFS.contents.blog },
      { label: "Materiales Gratuitos", href: HREFS.contents.freeMaterials },
      { label: "Webinars", href: HREFS.contents.webinars },
      { label: "Media Kit", href: HREFS.contents.mediaKit },
    ],
    customer: [
      { label: "Contáctanos", href: HREFS.customer.contactUs },
      { label: "Portal del Cliente", href: HREFS.customer.portal },
      { label: "Habla con un especialista", href: HREFS.customer.speak },
    ],
  },
  footerCols: {
    on: "On",
    businessUnits: "Unidades de Negocio",
    contents: "Contenidos",
    customer: "Área del Cliente",
  },
  footer: {
    rights: "Selbetti Tecnologia SA — 2026 — Todos los Derechos Reservados",
    privacy: "Privacidad",
    ethics: "Canal de Ética",
    social: "Responsabilidad Social",
    producedBy: "Producido por MEGA",
  },
  newsletter: {
    title: "Suscríbete a nuestra newsletter",
    subtitle:
      "Casos, benchmarks e insights — directo de nuestros especialistas, una vez al mes.",
    placeholder: "Correo electrónico",
    submitLabel: "Suscribirse",
    thanks: "Gracias — revisa tu bandeja de entrada para confirmar.",
  },
  chat: {
    specialist: "Ana · Especialista",
    online: "En línea ahora",
    message:
      "¡Hola! Puedo dirigir tu consulta al especialista indicado de Selbetti. ¿Cómo podemos ayudar?",
    start: "Iniciar conversación",
    openLabel: "Abrir chat",
    closeLabel: "Cerrar chat",
  },
  hero: [
    {
      id: "journey",
      eyebrow: "Transformación Digital",
      title: "Tu viaje de transformación digital comienza aquí.",
      subtitle:
        "De la automatización de procesos a la inteligencia artificial, ofrecemos soluciones completas para empresas que quieren crecer con tecnología, innovación y eficiencia.",
      ctaLabel: "Habla con un especialista",
      ctaHref: HREFS.customer.speak,
    },
    {
      id: "hr",
      eyebrow: "RR. HH. y Personas",
      title:
        "¿Tu RR. HH. es estratégico o aún frena el crecimiento de la empresa?",
      subtitle:
        "Transforma Personas y Cultura en un motor de resultados con automatización de procesos, datos y consultoría especializada.",
      ctaLabel: "Descubre cómo",
      ctaHref: "/business-units/process-solutions",
    },
    {
      id: "casas-bahia",
      eyebrow: "Caso de Éxito · Retail",
      title:
        "Innova en el punto de venta como Casas Bahia con las etiquetas electrónicas de Selbetti.",
      subtitle:
        "Precios en tiempo real, integración omnicanal y una experiencia de tienda sin fricciones.",
      ctaLabel: "Ver el caso completo",
      ctaHref: "/success-stories/casas-bahia",
    },
  ],
  institutional: {
    eyebrow: "Sobre Selbetti",
    title: "Nacimos de la evolución y crecemos por medio de la innovación.",
    body1Before: "Selbetti Tecnologia ha consolidado décadas de experiencia y más de ",
    body1Bold: "40 adquisiciones estratégicas",
    body1Middle:
      " para convertirse en tu socio tecnológico de punta a punta. Con un equipo de más de ",
    body1Bold2: "2.500 especialistas",
    body1After:
      " y un portafolio amplio — desde la gestión eficiente de impresión y dispositivos hasta la implementación de proyectos complejos de ciberseguridad, IA y experiencia del cliente.",
    body2Before:
      "Simplificamos la tecnología para que puedas enfocarte en lo que realmente importa: ",
    body2Bold: "resultados",
    body2After: ". Somos la fuerza detrás de tu viaje tecnológico.",
    stats: [
      { big: "+40", small: "Adquisiciones estratégicas" },
      { big: "+2,5k", small: "Especialistas" },
      { big: "+6k", small: "Clientes" },
    ],
    learnMore: "Conoce Selbetti",
    sinceLabel: "Desde",
    sinceNote: "Cuatro décadas orquestando tecnología.",
    playLabel: "Reproducir video institucional",
    imgAlt: "Equipo de Selbetti colaborando",
  },
  solutionsSection: {
    eyebrow: "Unidades de Negocio",
    title: "Un universo completo de soluciones para cada desafío de tu negocio.",
    subtitle:
      "Diez unidades de negocio, una operación orquestada — deja de unir proveedores y empieza a entregar resultados.",
  },
  solutions: [
    { slug: "print-solutions", title: "Print Solutions", desc: "Inteligencia y economía en la gestión de tu parque de impresión." },
    { slug: "it-devices", title: "Dispositivos de TI", desc: "Outsourcing de TI, equipos reacondicionados y servicios de seguridad." },
    { slug: "label-solutions", title: "Label Solutions", desc: "Precisión y trazabilidad para tu operación." },
    { slug: "process-solutions", title: "Process Solutions", desc: "Automatiza tareas y optimiza procesos." },
    { slug: "it-solutions", title: "IT Solutions", desc: "Infraestructura de TI gestionada, segura y preparada para el futuro." },
    { slug: "customer-experience", title: "Customer Experience", desc: "Atención integrada que genera experiencias personalizadas." },
    { slug: "retail-experience", title: "Retail Experience", desc: "Soluciones para el Retail del Futuro." },
    { slug: "business-consulting", title: "Business Consulting", desc: "Estrategia y tecnología para transformar tu negocio." },
    { slug: "data-ai-solutions", title: "Data & AI Solutions", desc: "Gobernanza corporativa, datos e IA." },
    { slug: "cybersecurity-solutions", title: "Cybersecurity Solutions", desc: "Ciberseguridad, seguridad de la información y cumplimiento." },
  ],
  clients: {
    eyebrow: "Clientes",
    title: "+6 mil clientes.",
    subtitle: "Marcas que confían en nosotros para operar la tecnología.",
  },
  numbersSection: {
    titlePre: "Selbetti en",
    titleHighlight: "Cifras",
    subtitle: "Pasa el mouse sobre cada tarjeta y descubre nuestra trayectoria.",
  },
  numbers: [
    {
      value: "+40",
      unit: "Años",
      caption: "Experiencia en tecnología",
      backTitle: "Tradición digital",
      backBody:
        "Cuatro décadas transformando la trayectoria de cientos de empresas con soluciones innovadoras y un foco inquebrantable en resultados concretos.",
    },
    {
      value: "+2,5k",
      unit: "Especialistas",
      caption: "Distribuidos por todo el país",
      backTitle: "Capital humano",
      backBody:
        "Un equipo repartido por todo Brasil, listo para ofrecer soporte técnico de alto rendimiento y consultoría ágil dondequiera que estés.",
    },
    {
      value: "+40",
      unit: "Adquisiciones",
      caption: "Operaciones estratégicas de M&A",
      backTitle: "Expansión de ecosistema",
      backBody:
        "Integramos las mejores tecnologías del mercado para armar un portafolio de soluciones 360° para tu negocio.",
    },
  ],
  oneStop: {
    eyebrow: "One-Stop-Tech",
    title: "La empresa one-stop-tech que mereces.",
    titlePre: "La alianza estratégica que tu",
    titleHighlight: "empresa merece.",
    subtitle:
      "Tecnología con propósito, soluciones con impacto real en tu negocio. Desplázate para descubrir nuestros pilares.",
    tags: ["Retail Experience", "Customer Experience", "Business Solutions"],
    imgAlt: "Operación de tecnología integrada",
    benefits: [
      {
        title: "Visión integrada",
        body: "Un único socio orquestando impresión, dispositivos, datos, ciberseguridad y experiencia del cliente bajo un mismo modelo de gobernanza.",
      },
      {
        title: "Innovación constante",
        body: "I+D dedicado, adquisiciones estratégicas y alianzas con líderes globales mantienen tu stack siempre a la vanguardia.",
      },
      {
        title: "Foco en el cliente",
        body: "Soporte guiado por SLA, especialistas asignados y revisiones de negocio trimestrales centradas en tus resultados.",
      },
      {
        title: "Experiencia comprobada",
        body: "+6.000 clientes, +2.500 especialistas y más de 40 adquisiciones estratégicas condensados en playbooks replicables.",
      },
      {
        title: "Resultados medibles",
        body: "Cada proyecto comienza con KPIs de base y termina con impacto auditable — costo, riesgo, ingreso, experiencia.",
      },
    ],
  },
  casesSection: {
    eyebrow: "Casos de Éxito",
    title: "Las historias de tecnología de quienes confían en Selbetti.",
    prev: "Caso anterior",
    next: "Siguiente caso",
    cta: "Ver el caso completo.",
    viewAll: "Haz clic aquí para ver todos los casos de éxito de Selbetti.",
  },
  cases: [
    {
      slug: "casas-bahia",
      category: "Retail Experience",
      title: "Casas Bahia innova en el punto de venta con etiquetas electrónicas.",
      description:
        "Precios dinámicos en miles de tiendas, integración omnicanal y operación sin fricciones — todo orquestado por Selbetti.",
    },
    {
      slug: "engie",
      category: "IT Solutions",
      title: "Engie simplifica su operación de TI a nivel nacional con un modelo gestionado.",
      description:
        "Monitoreo 24/7, costos predecibles y un único punto de responsabilidad en todas las operaciones del país.",
    },
    {
      slug: "hermes-pardini",
      category: "Process Solutions",
      title: "Hermes Pardini automatiza su logística de laboratorio con inteligencia de procesos.",
      description:
        "La hiperautomatización redujo los pasos manuales en un 62% y acortó los tiempos de entrega de exámenes clave en la red.",
    },
    {
      slug: "grsa",
      category: "Customer Experience",
      title: "GRSA eleva la experiencia del cliente con atención integrada.",
      description:
        "Una capa unificada de contacto subió el CSAT en 18pp y redujo a la mitad el costo de atención.",
    },
    {
      slug: "leroy-merlin",
      category: "Data & AI",
      title: "Leroy Merlin libera insights de retail con una plataforma de datos gobernada.",
      description:
        "De warehouses fragmentados a una única fuente de verdad que impulsa previsión, surtido y precios.",
    },
  ],
  partnersSection: {
    eyebrow: "Socios",
    title: "Tecnología de clase mundial, curada e integrada.",
    subtitle:
      "Somos socios de líderes globales para entregar arquitecturas de referencia — no stacks improvisados.",
    certificationsTitle: "Certificaciones y reconocimientos.",
  },
  certifications: [
    { title: "ISO 27001", desc: "Gestión de Seguridad de la Información" },
    { title: "ISO 9001", desc: "Sistema de Gestión de Calidad" },
    { title: "LGPD", desc: "Cumplimiento de la Ley Brasileña de Protección de Datos" },
    { title: "Great Place to Work", desc: "Empleador certificado por excelencia" },
  ],
  blogSection: {
    eyebrow: "Blog",
    title: "Mira los artículos más recientes.",
    prev: "Post anterior",
    next: "Siguiente post",
    readMin: "min de lectura",
  },
  blogPosts: [
    {
      slug: "ai-operations-playbook",
      category: "Data & AI",
      title: "Un playbook práctico para llevar la IA a la operación empresarial.",
      excerpt:
        "Cinco patrones que vemos en rollouts de IA exitosos — y tres que se estancan siempre.",
    },
    {
      slug: "electronic-labels-retail",
      category: "Retail Experience",
      title: "Por qué las etiquetas electrónicas se están volviendo estándar en el retail moderno.",
      excerpt:
        "Más allá del precio dinámico: cómo las ESL desbloquean omnicanalidad, reducción de mermas y ganancias operativas.",
    },
    {
      slug: "zero-trust-basics",
      category: "Ciberseguridad",
      title: "Zero Trust sin hype: lo que realmente mueve la aguja.",
      excerpt:
        "Un plan pragmático de 90 días para ordenar identidad, postura de dispositivo y segmentación.",
    },
    {
      slug: "print-fleet-tco",
      category: "Print Solutions",
      title: "El TCO oculto de un parque de impresión no gestionado.",
      excerpt:
        "Energía, consumibles, tickets de soporte y cumplimiento — las cuatro líneas que la mayoría de los CFO pasa por alto.",
    },
  ],
  faqSection: { eyebrow: "FAQ", title: "Preguntas frecuentes." },
  faqItems: [
    {
      q: "¿Cómo aborda Selbetti la falta de integración entre soluciones?",
      a: "Actuamos como un único socio responsable por todo el stack — impresión, dispositivos, datos, ciberseguridad y CX — con un modelo de gobernanza compartido, un SLA único y especialistas dedicados por dominio, para que la integración sea una decisión de diseño y no un parche.",
    },
    {
      q: "¿Cómo funciona el hub de soluciones tecnológicas de Selbetti?",
      a: "Combina una red de servicios de alcance nacional, un NOC/SOC 24/7 y un portafolio construido con más de 40 adquisiciones estratégicas. Los clientes lo consumen como servicio gestionado, proyecto o híbrido — siempre con KPIs medibles.",
    },
    {
      q: "¿Puedo comenzar con una sola solución y expandirme después?",
      a: "Sí — la mayoría de nuestros clientes comienza con una unidad de negocio (frecuentemente Print Solutions o Dispositivos de TI) y amplía la relación a medida que el valor se hace visible. No hay venta atada.",
    },
    {
      q: "¿Cómo se miden los resultados durante un proyecto?",
      a: "Cada proyecto comienza con una evaluación de base: KPIs de costo, riesgo, experiencia e ingreso. El progreso se revisa en reuniones de negocio trimestrales y se expone en un dashboard ejecutivo.",
    },
    {
      q: "¿Selbetti opera fuera de Brasil?",
      a: "Sí. Aunque nuestro core es brasileño, atendemos clientes multinacionales con socios de entrega regionales y servicios gestionados remotos.",
    },
  ],
  notFound: {
    eyebrow: "Error 404",
    title: "Página no encontrada.",
    body: "La página que buscas no existe o ha sido movida.",
    back: "Volver al inicio",
    contact: "Contáctanos →",
  },
  businessUnitsPage: {
    eyebrow: "Unidades de Negocio",
    title: "Un universo completo de soluciones.",
    subtitle: "Diez unidades de negocio, una operación orquestada.",
    back: "← Unidades de Negocio",
    unitLabel: "Unidad de Negocio",
    other: "Otras unidades de negocio",
    seeUnit: "Ver unidad",
  },
  blogPage: { eyebrow: "Blog", title: "Mira los artículos más recientes." },
  blogDetail: {
    back: "← Todos los posts",
    placeholder:
      "El cuerpo de este post es un placeholder. En producción, conéctalo a un CMS headless (Sanity, Payload, Strapi) y renderiza MDX o bloques portable-text aquí.",
  },
  contactPage: {
    eyebrow: "Contacto",
    title: "Habla con nosotros.",
    headquarters: "Sede",
    headquartersBody: "Av. Paulista, 1000 · Bela Vista · São Paulo · SP",
    phone: "Teléfono",
    phoneBody: "+55 11 0000-0000",
    email: "Correo",
    emailBody: "contato@selbetti.com.br",
  },
  speakPage: {
    eyebrow: "Área del Cliente",
    title: "Habla con un especialista de Selbetti.",
    body: "Cuéntanos un poco sobre tu operación y los resultados que necesitas. Un especialista dedicado responderá dentro de un día hábil para alinear el mejor enfoque.",
    bullets: [
      "+2.500 especialistas en todo el país.",
      "10 unidades de negocio integradas bajo un mismo modelo de gobernanza.",
      "Cada proyecto comienza con KPIs de base medibles.",
    ],
    thanksTitle: "¡Gracias!",
    thanksBody:
      "Tu mensaje ya está con nuestros especialistas. Respondemos dentro de un día hábil.",
    fields: {
      name: "Nombre completo",
      email: "Correo corporativo",
      phone: "Teléfono",
      company: "Empresa",
      interest: "Área de interés",
      interestPlaceholder: "Selecciona una unidad de negocio…",
      message: "¿Cómo podemos ayudar?",
    },
    send: "Enviar mensaje",
    disclaimer: "Al enviar, aceptas la Política de Privacidad de Selbetti.",
  },
  onPage: {
    eyebrow: "On · Sobre Selbetti",
    title: "Nacimos de la evolución y crecemos por medio de la innovación.",
    p1: "Selbetti Tecnologia ha consolidado décadas de experiencia y más de 40 adquisiciones estratégicas para convertirse en tu socio tecnológico de punta a punta.",
    p2: "Con un equipo de más de 2.500 especialistas y un portafolio amplio — desde la gestión eficiente de impresión y dispositivos hasta la implementación de proyectos complejos de ciberseguridad, IA y experiencia del cliente.",
    p3Before: "Simplificamos la tecnología para que puedas enfocarte en lo que realmente importa: ",
    p3Bold: "resultados",
    p3After: ". Somos la fuerza detrás de tu viaje tecnológico.",
    cta: "Habla con un especialista",
  },
  successStoriesPage: {
    eyebrow: "Casos de Éxito",
    title: "Las historias de tecnología de quienes confían en Selbetti.",
    cta: "Ver el caso completo.",
  },
  caseDetail: {
    back: "← Todos los casos de éxito",
    cta: "Hablar sobre un proyecto similar",
    p1: "Esta página de caso es un placeholder — en producción se tomaría de un CMS e incluiría narrativa, métricas, una cita del cliente y galería.",
    p2Before: "Estructura típica: ",
    context: "Contexto",
    contextBody: " · El desafío que enfrentaba el cliente · ",
    approach: "Enfoque",
    approachBody: " · Cómo Selbetti orquestó la solución · ",
    results: "Resultados",
    resultsBody: " · KPIs e impacto en el negocio · ",
    nextLabel: "Próximos pasos",
  },
};

const TRANSLATIONS: Record<Lang, Dict> = { EN, PT, ES };

// -- Context -------------------------------------------------------------------

type LanguageContextValue = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("EN");

  useEffect(() => {
    const saved = localStorage.getItem("lang") as Lang | null;
    if (saved && (saved === "EN" || saved === "PT" || saved === "ES")) {
      setLangState(saved);
      document.documentElement.lang = saved.toLowerCase();
    }
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("lang", l);
    } catch {}
    document.documentElement.lang = l.toLowerCase();
  };

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, t: TRANSLATIONS[lang] }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used within LanguageProvider");
  return ctx;
}

export function useT(): Dict {
  return useLang().t;
}
