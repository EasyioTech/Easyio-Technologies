// Your live products. Edit this file to change or add case studies.
// Projects added in the dashboard appear after these.

export interface Project {
  slug: string;
  title: string;
  description: string;
  image: string;
  link?: string;
  category?: string;
  tags: string[];
  metric?: string;
  featured?: string;
  createdAt?: Date | string;
  seoTitle?: string;
  seoDescription?: string;
  content?: string;
  overview?: string;
  audience?: string;
  features?: string[];
}

export const featuredProjects: Project[] = [
  {
    slug: "orupos-restaurant-pos-system",
    title: "OruPos: Restaurant POS & QR Ordering",
    description: "Restaurant POS with QR table ordering, kitchen tickets, GST billing and no monthly subscription.",
    overview: "OruPos is a point of sale system for restaurants and cafes. Guests scan a QR code at the table to see the menu and order, orders go straight to the kitchen, and the restaurant bills with GST from devices it already owns. It charges no monthly subscription.",
    audience: "Restaurants and cafes that want table ordering and billing without a monthly software fee.",
    features: [
      "QR table ordering with no app to download",
      "Kitchen order tickets on screen or thermal printer",
      "Floor and table status tracking",
      "UPI payments settled to the merchant's bank account",
      "GST bills, printed or sent on WhatsApp",
      "Runs on Android, iOS and PC",
    ],
    image: "/projects/orupos.jpg",
    link: "https://orupos.in",
    category: "FINTECH_SECURITY",
    tags: ["Restaurant POS", "QR Ordering", "GST Billing"],
    metric: "No Monthly Fee",
    seoTitle: "OruPos Case Study | Easyio Technologies",
    seoDescription: "Restaurant POS with QR table ordering, kitchen tickets, GST billing and no monthly subscription.",
  },
  {
    slug: "oruerp-agency-enterprise-platform",
    title: "Oru ERP: Agency Management Platform",
    description: "One platform for agencies to manage projects, finances, team and clients.",
    overview: "Oru ERP is a management platform for agencies. It brings projects, finances, team records and client work into one place, so owners can see how the business is doing without stitching spreadsheets together.",
    audience: "Agencies and service businesses managing projects, people and billing.",
    features: [
      "Project and task management",
      "Invoicing and financial reporting",
      "CRM for clients and leads",
      "HR and payroll",
      "Internal chat and file manager",
      "Automation rules for reminders and approvals",
    ],
    image: "/projects/oruerp.png",
    link: "https://oruerp.com",
    category: "DISTRIBUTED_SYSTEMS",
    tags: ["ERP", "CRM", "Invoicing"],
    metric: "All-in-One",
    seoTitle: "Oru ERP Case Study | Easyio Technologies",
    seoDescription: "One platform for agencies to manage projects, finances, team and clients.",
  },
  {
    slug: "orulabs-realtime-training-platform",
    title: "OruLabs: Live Training Platform",
    description: "Interactive live classrooms for teachers and trainers, running in the browser.",
    overview: "OruLabs is a live training platform for educators. Teachers run interactive classes where students take part during the session instead of watching a recording.",
    audience: "Teachers, trainers, coaching centres and institutions running live courses.",
    features: [
      "Live interactive classrooms",
      "Polls and in-class activities",
      "Analytics during and after each session",
      "Runs in the browser, with nothing for participants to install",
    ],
    image: "/projects/orulabs.png",
    link: "https://orulabs.in",
    category: "AI_INFRASTRUCTURE",
    tags: ["EdTech", "Live Classes", "Analytics"],
    metric: "Live Classes",
    seoTitle: "OruLabs Case Study | Easyio Technologies",
    seoDescription: "Interactive live classrooms for teachers and trainers, running in the browser.",
  },
  {
    slug: "get-oru-ecommerce-store-builder",
    title: "Get Oru: Online Store Builder",
    description: "Open an online store from your phone and take UPI or cash on delivery orders.",
    overview: "Get Oru lets a small business open an online store from a phone. Sellers share one link on WhatsApp or Instagram, and customers pay by UPI or cash on delivery.",
    audience: "Shops, artisans and home businesses in Kashmir that sell through social media.",
    features: [
      "Store setup from a phone",
      "Direct UPI payments and cash on delivery",
      "Checkout without a customer account",
      "Pages built to open quickly on mobile",
    ],
    image: "/projects/get-oru.jpg",
    link: "https://get-oru.com",
    category: "CLOUD_ARCHITECTURE",
    tags: ["E-Commerce", "Online Store", "UPI"],
    metric: "Built for Kashmir",
    seoTitle: "Get Oru Case Study | Easyio Technologies",
    seoDescription: "Open an online store from your phone and take UPI or cash on delivery orders.",
  },
  {
    slug: "archly-cloud-microservices-infrastructure",
    title: "Archly: Cloud Hosting Platform",
    description: "Cloud hosting and orchestration for containerised applications, with failover and safe releases.",
    overview: "Archly is a cloud hosting and orchestration platform for applications made of several services. It handles deployments, failover and routing so that releases do not interrupt users.",
    audience: "Development teams that run containerised applications.",
    features: [
      "Container deployment",
      "Automatic failover",
      "Traffic routing",
      "Deployment pipelines with rolling releases",
    ],
    image: "/projects/archly.png",
    link: "https://archly.cloud",
    category: "CLOUD_ARCHITECTURE",
    tags: ["Cloud", "DevOps", "Containers"],
    metric: "Cloud Platform",
    seoTitle: "Archly Case Study | Easyio Technologies",
    seoDescription: "Cloud hosting and orchestration for containerised applications, with failover and safe releases.",
  },
  {
    slug: "check402-http-payment-gateway",
    title: "Check402: API Paywall Middleware",
    description: "Charge for API access with HTTP 402, payment checks and rate limiting.",
    overview: "Check402 is middleware that lets developers charge for access to an API, using the HTTP 402 Payment Required status. It checks payment and limits request rates before a call reaches the service.",
    audience: "Developers and companies that sell access to APIs or data.",
    features: [
      "Payment check before each protected request",
      "Rate limiting",
      "Protection against abuse",
      "Sits in front of an existing API",
    ],
    image: "/projects/check402.png",
    link: "https://check402.com",
    category: "FINTECH_SECURITY",
    tags: ["API", "Payments", "Rate Limiting"],
    metric: "API Payments",
    seoTitle: "Check402 Case Study | Easyio Technologies",
    seoDescription: "Charge for API access with HTTP 402, payment checks and rate limiting.",
  },
  {
    slug: "orutest-automated-qa-sandbox",
    title: "OruTest: Testing Sandbox",
    description: "An isolated staging environment for regression and load tests before release.",
    overview: "OruTest is an isolated staging and testing environment. Teams run regression and load tests there before a release reaches customers.",
    audience: "Teams that want to test changes safely before going live.",
    features: [
      "Isolated test sandbox",
      "Automated regression tests",
      "Load testing, including WebSockets",
      "Checks before production release",
    ],
    image: "/projects/orutest.png",
    link: "https://orutest.site",
    category: "INDUSTRIAL_LOGIC",
    tags: ["QA", "Load Testing", "Staging"],
    metric: "Automated QA",
    seoTitle: "OruTest Case Study | Easyio Technologies",
    seoDescription: "An isolated staging environment for regression and load tests before release.",
  },
];
