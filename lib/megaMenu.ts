import type { Lang } from "./i18n";

export type MegaItem = { label: string; desc: string; href: string };
export type MegaBu = {
  slug: string;
  label: string;
  tagline: string;
  items: MegaItem[];
};

const buHref = (slug: string) => `/business-units/${slug}`;

export const MEGA_BU: Record<Lang, MegaBu[]> = {
  EN: [
    {
      slug: "print-solutions",
      label: "Print Solutions",
      tagline: "Intelligence and economy across your print operation.",
      items: [
        { label: "Software", desc: "Agile, efficient operation control.", href: buHref("print-solutions") },
        { label: "Scanners", desc: "Turn physical data into digital.", href: buHref("print-solutions") },
        { label: "Multifunction printers", desc: "Smart, integrated equipment.", href: buHref("print-solutions") },
      ],
    },
    {
      slug: "it-devices",
      label: "IT Devices",
      tagline: "IT outsourcing, refurbished hardware and security services.",
      items: [
        { label: "IT Outsourcing", desc: "Technology and services combined.", href: buHref("it-devices") },
        { label: "Physical security", desc: "Advanced security solutions.", href: buHref("it-devices") },
        { label: "Refurbished equipment", desc: "Dell, Lenovo and HP hardware.", href: buHref("it-devices") },
      ],
    },
    {
      slug: "process-solutions",
      label: "Process Solutions",
      tagline: "Automate tasks, optimize processes end-to-end.",
      items: [
        { label: "S-SIGN", desc: "Legally binding digital signatures.", href: buHref("process-solutions") },
        { label: "RPA", desc: "Automate processes, save time.", href: buHref("process-solutions") },
        { label: "BPMS", desc: "Process management with AI.", href: buHref("process-solutions") },
      ],
    },
    {
      slug: "label-solutions",
      label: "Label Solutions",
      tagline: "Precision and traceability for your operation.",
      items: [
        { label: "Thermal printers", desc: "Efficiency-focused equipment.", href: buHref("label-solutions") },
        { label: "Readers & collectors", desc: "Data capture in real time.", href: buHref("label-solutions") },
        { label: "Labels & ribbons", desc: "Tracking and identification.", href: buHref("label-solutions") },
      ],
    },
    {
      slug: "retail-experience",
      label: "Retail Experience",
      tagline: "Solutions for the retail of the future.",
      items: [
        { label: "Price Intelligence", desc: "Pricing analytics at scale.", href: buHref("retail-experience") },
        { label: "Retail Media", desc: "Monetize the point of sale.", href: buHref("retail-experience") },
        { label: "Digital Sommelier", desc: "AI wine-recommendation totem.", href: buHref("retail-experience") },
        { label: "Electronic labels", desc: "Eliminate price divergence.", href: buHref("retail-experience") },
      ],
    },
    {
      slug: "customer-experience",
      label: "Customer Experience",
      tagline: "Integrated service that generates personalized experiences.",
      items: [
        { label: "Omnichannel platform", desc: "Voice, chat, social, email, video.", href: buHref("customer-experience") },
        { label: "Smart IVR", desc: "Intelligent phone automation.", href: buHref("customer-experience") },
        { label: "AI Quality Monitoring", desc: "Monitor 100% of interactions.", href: buHref("customer-experience") },
      ],
    },
    {
      slug: "it-solutions",
      label: "IT Solutions",
      tagline: "Managed, secure, future-proof IT infrastructure.",
      items: [
        { label: "Datacenter", desc: "Secure, resilient infrastructure.", href: buHref("it-solutions") },
        { label: "Observability", desc: "24×7 full-stack monitoring.", href: buHref("it-solutions") },
        { label: "ITO", desc: "Nationwide technology outsourcing.", href: buHref("it-solutions") },
        { label: "Cloud", desc: "Corporate multicloud.", href: buHref("it-solutions") },
      ],
    },
    {
      slug: "business-consulting",
      label: "Business Consulting",
      tagline: "Strategy and technology to transform your business.",
      items: [
        { label: "IT & BPO outsourcing", desc: "Expert professionals on demand.", href: buHref("business-consulting") },
        { label: "Process management", desc: "Process consulting.", href: buHref("business-consulting") },
        { label: "Project management", desc: "Project consulting.", href: buHref("business-consulting") },
      ],
    },
    {
      slug: "cybersecurity-solutions",
      label: "Cybersecurity Solutions",
      tagline: "Cybersecurity, information security and compliance.",
      items: [
        { label: "Security Operations Center", desc: "Real-time monitoring, 24/7.", href: buHref("cybersecurity-solutions") },
      ],
    },
    {
      slug: "data-ai-solutions",
      label: "Data & AI Solutions",
      tagline: "Corporate governance, data and AI.",
      items: [
        { label: "Services & Field", desc: "Data, AI and compliance support.", href: buHref("data-ai-solutions") },
        { label: "Interactive Intelligence", desc: "Generative AI platform.", href: buHref("data-ai-solutions") },
        { label: "Hawk", desc: "Hospital revenue-cycle automation.", href: buHref("data-ai-solutions") },
        { label: "Quality Manager", desc: "Governance and compliance.", href: buHref("data-ai-solutions") },
        { label: "MDM", desc: "Master Data Management hub.", href: buHref("data-ai-solutions") },
      ],
    },
  ],

  PT: [
    {
      slug: "print-solutions",
      label: "Print Solutions",
      tagline: "Inteligência e economia na gestão do seu parque de impressão.",
      items: [
        { label: "Softwares", desc: "Controle ágil e eficiente da sua operação.", href: buHref("print-solutions") },
        { label: "Scanners", desc: "Transforme dados físicos em digitais.", href: buHref("print-solutions") },
        { label: "Multifuncionais", desc: "Equipamentos inteligentes e integrados.", href: buHref("print-solutions") },
      ],
    },
    {
      slug: "it-devices",
      label: "Dispositivos de TI",
      tagline: "Outsourcing de TI, equipamentos seminovos e serviços de segurança.",
      items: [
        { label: "Outsourcing de TI", desc: "Tecnologia e serviço em um só pacote.", href: buHref("it-devices") },
        { label: "Segurança patrimonial", desc: "Soluções avançadas de segurança.", href: buHref("it-devices") },
        { label: "Equipamentos seminovos", desc: "Hardware Dell, Lenovo e HP.", href: buHref("it-devices") },
      ],
    },
    {
      slug: "process-solutions",
      label: "Process Solutions",
      tagline: "Automatize tarefas e otimize processos de ponta a ponta.",
      items: [
        { label: "S-SIGN", desc: "Assinaturas digitais com validade jurídica.", href: buHref("process-solutions") },
        { label: "RPA", desc: "Automatize processos, ganhe tempo.", href: buHref("process-solutions") },
        { label: "BPMS", desc: "Gestão de processos com inteligência artificial.", href: buHref("process-solutions") },
      ],
    },
    {
      slug: "label-solutions",
      label: "Label Solutions",
      tagline: "Precisão e rastreabilidade para a sua operação.",
      items: [
        { label: "Impressoras térmicas", desc: "Equipamentos focados em eficiência.", href: buHref("label-solutions") },
        { label: "Leitores e coletores", desc: "Captura de dados em tempo real.", href: buHref("label-solutions") },
        { label: "Etiquetas e ribbons", desc: "Rastreamento e identificação.", href: buHref("label-solutions") },
      ],
    },
    {
      slug: "retail-experience",
      label: "Retail Experience",
      tagline: "Soluções para o varejo do futuro.",
      items: [
        { label: "Inteligência de Preços", desc: "Analytics de precificação em escala.", href: buHref("retail-experience") },
        { label: "Retail Media", desc: "Monetize o ponto de venda.", href: buHref("retail-experience") },
        { label: "Sommelier Digital", desc: "Totem com IA para recomendação de vinhos.", href: buHref("retail-experience") },
        { label: "Etiquetas eletrônicas", desc: "Elimine divergência de preços.", href: buHref("retail-experience") },
      ],
    },
    {
      slug: "customer-experience",
      label: "Customer Experience",
      tagline: "Atendimento integrado que gera experiências personalizadas.",
      items: [
        { label: "Plataforma Omnichannel", desc: "Voz, chat, social, e-mail e vídeo.", href: buHref("customer-experience") },
        { label: "URA Inteligente", desc: "Automação telefônica com IA.", href: buHref("customer-experience") },
        { label: "Monitoria de Qualidade com IA", desc: "Monitore 100% das interações.", href: buHref("customer-experience") },
      ],
    },
    {
      slug: "it-solutions",
      label: "IT Solutions",
      tagline: "Infraestrutura de TI gerenciada, segura e preparada para o futuro.",
      items: [
        { label: "Datacenter", desc: "Infraestrutura segura e resiliente.", href: buHref("it-solutions") },
        { label: "Observabilidade", desc: "Monitoramento full-stack 24×7.", href: buHref("it-solutions") },
        { label: "ITO", desc: "Outsourcing de tecnologia de alcance nacional.", href: buHref("it-solutions") },
        { label: "Cloud", desc: "Multicloud corporativa.", href: buHref("it-solutions") },
      ],
    },
    {
      slug: "business-consulting",
      label: "Business Consulting",
      tagline: "Estratégia e tecnologia para transformar o seu negócio.",
      items: [
        { label: "Outsourcing de TI & BPO", desc: "Profissionais especialistas sob demanda.", href: buHref("business-consulting") },
        { label: "Gestão de processos", desc: "Consultoria em gestão de processos.", href: buHref("business-consulting") },
        { label: "Gestão de projetos", desc: "Consultoria em gestão de projetos.", href: buHref("business-consulting") },
      ],
    },
    {
      slug: "cybersecurity-solutions",
      label: "Cybersecurity Solutions",
      tagline: "Cibersegurança, segurança da informação e compliance.",
      items: [
        { label: "Security Operations Center", desc: "Monitoramento em tempo real, 24/7.", href: buHref("cybersecurity-solutions") },
      ],
    },
    {
      slug: "data-ai-solutions",
      label: "Data & AI Solutions",
      tagline: "Governança corporativa, dados e IA.",
      items: [
        { label: "Serviços e Field", desc: "Apoio em dados, IA e compliance.", href: buHref("data-ai-solutions") },
        { label: "Interactive Intelligence", desc: "Plataforma de IA generativa.", href: buHref("data-ai-solutions") },
        { label: "Hawk", desc: "Automação do ciclo de receita hospitalar.", href: buHref("data-ai-solutions") },
        { label: "Quality Manager", desc: "Governança e compliance.", href: buHref("data-ai-solutions") },
        { label: "MDM", desc: "Hub de Master Data Management.", href: buHref("data-ai-solutions") },
      ],
    },
  ],

  ES: [
    {
      slug: "print-solutions",
      label: "Print Solutions",
      tagline: "Inteligencia y economía en la gestión de tu parque de impresión.",
      items: [
        { label: "Software", desc: "Control ágil y eficiente de la operación.", href: buHref("print-solutions") },
        { label: "Scanners", desc: "Convierte datos físicos en digitales.", href: buHref("print-solutions") },
        { label: "Multifuncionales", desc: "Equipos inteligentes e integrados.", href: buHref("print-solutions") },
      ],
    },
    {
      slug: "it-devices",
      label: "Dispositivos de TI",
      tagline: "Outsourcing de TI, equipos reacondicionados y servicios de seguridad.",
      items: [
        { label: "Outsourcing de TI", desc: "Tecnología y servicio en un solo paquete.", href: buHref("it-devices") },
        { label: "Seguridad patrimonial", desc: "Soluciones avanzadas de seguridad.", href: buHref("it-devices") },
        { label: "Equipos reacondicionados", desc: "Hardware Dell, Lenovo y HP.", href: buHref("it-devices") },
      ],
    },
    {
      slug: "process-solutions",
      label: "Process Solutions",
      tagline: "Automatiza tareas y optimiza procesos de punta a punta.",
      items: [
        { label: "S-SIGN", desc: "Firmas digitales con validez legal.", href: buHref("process-solutions") },
        { label: "RPA", desc: "Automatiza procesos, gana tiempo.", href: buHref("process-solutions") },
        { label: "BPMS", desc: "Gestión de procesos con IA.", href: buHref("process-solutions") },
      ],
    },
    {
      slug: "label-solutions",
      label: "Label Solutions",
      tagline: "Precisión y trazabilidad para tu operación.",
      items: [
        { label: "Impresoras térmicas", desc: "Equipos enfocados en eficiencia.", href: buHref("label-solutions") },
        { label: "Lectores y recolectores", desc: "Captura de datos en tiempo real.", href: buHref("label-solutions") },
        { label: "Etiquetas y ribbons", desc: "Rastreo e identificación.", href: buHref("label-solutions") },
      ],
    },
    {
      slug: "retail-experience",
      label: "Retail Experience",
      tagline: "Soluciones para el retail del futuro.",
      items: [
        { label: "Inteligencia de Precios", desc: "Analytics de precios a escala.", href: buHref("retail-experience") },
        { label: "Retail Media", desc: "Monetiza el punto de venta.", href: buHref("retail-experience") },
        { label: "Sommelier Digital", desc: "Tótem con IA para recomendar vinos.", href: buHref("retail-experience") },
        { label: "Etiquetas electrónicas", desc: "Elimina la divergencia de precios.", href: buHref("retail-experience") },
      ],
    },
    {
      slug: "customer-experience",
      label: "Customer Experience",
      tagline: "Atención integrada que genera experiencias personalizadas.",
      items: [
        { label: "Plataforma Omnicanal", desc: "Voz, chat, social, correo y video.", href: buHref("customer-experience") },
        { label: "IVR Inteligente", desc: "Automatización telefónica con IA.", href: buHref("customer-experience") },
        { label: "Monitoreo de Calidad con IA", desc: "Monitorea el 100% de las interacciones.", href: buHref("customer-experience") },
      ],
    },
    {
      slug: "it-solutions",
      label: "IT Solutions",
      tagline: "Infraestructura de TI gestionada, segura y lista para el futuro.",
      items: [
        { label: "Datacenter", desc: "Infraestructura segura y resiliente.", href: buHref("it-solutions") },
        { label: "Observabilidad", desc: "Monitoreo full-stack 24×7.", href: buHref("it-solutions") },
        { label: "ITO", desc: "Outsourcing tecnológico de alcance nacional.", href: buHref("it-solutions") },
        { label: "Cloud", desc: "Multicloud corporativa.", href: buHref("it-solutions") },
      ],
    },
    {
      slug: "business-consulting",
      label: "Business Consulting",
      tagline: "Estrategia y tecnología para transformar tu negocio.",
      items: [
        { label: "Outsourcing de TI & BPO", desc: "Profesionales especialistas bajo demanda.", href: buHref("business-consulting") },
        { label: "Gestión de procesos", desc: "Consultoría en gestión de procesos.", href: buHref("business-consulting") },
        { label: "Gestión de proyectos", desc: "Consultoría en gestión de proyectos.", href: buHref("business-consulting") },
      ],
    },
    {
      slug: "cybersecurity-solutions",
      label: "Cybersecurity Solutions",
      tagline: "Ciberseguridad, seguridad de la información y cumplimiento.",
      items: [
        { label: "Security Operations Center", desc: "Monitoreo en tiempo real, 24/7.", href: buHref("cybersecurity-solutions") },
      ],
    },
    {
      slug: "data-ai-solutions",
      label: "Data & AI Solutions",
      tagline: "Gobernanza corporativa, datos e IA.",
      items: [
        { label: "Servicios y Field", desc: "Soporte en datos, IA y cumplimiento.", href: buHref("data-ai-solutions") },
        { label: "Interactive Intelligence", desc: "Plataforma de IA generativa.", href: buHref("data-ai-solutions") },
        { label: "Hawk", desc: "Automatización del ciclo de ingresos hospitalarios.", href: buHref("data-ai-solutions") },
        { label: "Quality Manager", desc: "Gobernanza y cumplimiento.", href: buHref("data-ai-solutions") },
        { label: "MDM", desc: "Hub de Master Data Management.", href: buHref("data-ai-solutions") },
      ],
    },
  ],
};
