export const siteConfig = {
  name: "Easyio Technologies",
  shortName: "Easyio",
  description:
    "The premier software engineering firm in Kashmir, dedicated to architecting high-performance systems and next-generation business solutions for global enterprises.",
  url: "https://easyio.tech",
  ogImage: "https://easyio.tech/og-image.png",
  links: {
    twitter: "https://twitter.com/easyiotech",
    linkedin: "https://linkedin.com/company/easyio",
    instagram: "https://instagram.com/easyiotech",
    github: "https://github.com/easyiotech",
  },
  email: {
    contact: "contact@easyio.tech",
    support: "support@easyio.tech",
    careers: "careers@easyio.tech",
  },
  phone: "+91 60056 59527",
  location: "War Complex, Block B, Sopore, J&K 193201",
  year: new Date().getFullYear(),
};

export const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerLinks = {
  product: {
    title: "Product & Solutions",
    links: [
      { label: "Services", href: "/#services" },
      { label: "Project Consultation", href: "/contact" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Pricing & Plans", href: "/pricing" },
      { label: "Roadmap", href: "/roadmap" },
    ],
  },
  company: {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
      { label: "Press", href: "/press" },
      { label: "Contact", href: "/contact" },
    ],
  },
  resources: {
    title: "Resources",
    links: [
      { label: "Documentation", href: "/docs" },
      { label: "Guides", href: "/guides" },
      { label: "Community", href: "/community" },
      { label: "Contact Support", href: "/contact" },
    ],
  },
  solutions: {
    title: "Regional & Tech Guides",
    links: [
      { label: "Best Tech Company Kashmir", href: "/blog/best-tech-company-in-kashmir" },
      { label: "Best Tech Company J&K", href: "/blog/best-tech-company-in-jammu-and-kashmir" },
      { label: "Best Website Designing Kashmir", href: "/blog/best-website-designing-in-kashmir" },
      { label: "Best Infotech Company Kashmir", href: "/blog/best-infotech-company-in-kashmir" },
      { label: "Best Designing in Kashmir", href: "/blog/best-designing-in-kashmir" },
      { label: "Best Tech Company Srinagar", href: "/blog/best-tech-company-in-srinagar" },
      { label: "Best Tech Company Sopore", href: "/software-development-company-in-sopore" },
      { label: "Custom ERP Systems Kashmir", href: "/custom-erp-software-development-kashmir" },
    ],
  },
  legal: {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Cookie Policy", href: "/cookies" },
    ],
  },
};

export const services = [
  {
    title: "Custom Software Development",
    description: "High-performance, scalable applications tailored to your needs.",
    icon: "Code",
  },
  {
    title: "System Architecture",
    description: "Design robust, modular systems that grow with your business.",
    icon: "Layers",
  },
  {
    title: "Performance Optimization",
    description: "Eliminate bottlenecks and maximize throughput.",
    icon: "Zap",
  },
  {
    title: "DevOps & Infrastructure",
    description: "Secure, automated, cloud-native deployment pipelines.",
    icon: "Server",
  },
];

export const stats = [
  { label: "Projects Delivered", value: "50+" },
  { label: "Team Members", value: "25+" },
  { label: "Years of Expertise", value: "10+" },
  { label: "Companies Served", value: "40+" },
];
