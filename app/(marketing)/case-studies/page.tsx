import { ArrowUpRight, Cpu, Zap, Globe, Shield, Box, MessageCircle } from "lucide-react";
import PageWrapper from "@/components/layout/PageWrapper";
import { FadeIn } from "@/components/shared/Animations";
import { PremiumHeading, PremiumSubheading } from "@/components/shared/PremiumHeading";
import { db } from "@/lib/db";
import { projects } from "@/lib/db/schema";
import { desc } from "drizzle-orm";
import Link from "next/link";
import { CACHE_TAGS, CACHE_DURATION, cacheQuery } from "@/lib/cache";
import Image from "next/image";

export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Case Studies & Portfolio | Easyio Technologies",
  description: "Concrete technical outcomes for ambitious organizations. Explore our production deployments in enterprise ERP software, cloud commerce, and EdTech systems.",
  keywords: "software case studies kashmir, it projects srinagar, easyio portfolio, enterprise automation results"
};

const iconMap: Record<string, any> = {
  INDUSTRIAL_LOGIC: Cpu,
  DISTRIBUTED_SYSTEMS: Globe,
  FINTECH_SECURITY: Shield,
  AI_INFRASTRUCTURE: Zap,
  CLOUD_ARCHITECTURE: Box,
};

const categoryLabelMap: Record<string, string> = {
  INDUSTRIAL_LOGIC: "Hospitality & Automation",
  DISTRIBUTED_SYSTEMS: "Enterprise ERP",
  FINTECH_SECURITY: "FinTech & Billing",
  AI_INFRASTRUCTURE: "EdTech & Streaming",
  CLOUD_ARCHITECTURE: "Global E-Commerce",
};

const getCachedProjects = cacheQuery(
  async () => await db.select().from(projects).orderBy(desc(projects.createdAt)),
  [CACHE_TAGS.PROJECTS],
  CACHE_DURATION.MEDIUM
);

export default async function CaseStudiesPage() {
  let deployments: any[] = [];
  try {
    deployments = await getCachedProjects();
  } catch (e) {
    console.error("Failed to fetch case studies:", e);
  }

  if (!deployments || deployments.length === 0) {
    deployments = [
      {
        slug: "orupos-restaurant-pos-system",
        title: "OruPos — Zero-Subscription Restaurant POS System",
        description: "Zero-subscription restaurant POS platform engineered with real-time table management, QR contactless ordering, kitchen KOTs, automated GST billing, and daily sales analytics.",
        category: "FINTECH_SECURITY",
        image: "/projects/orupos.jpg",
        link: "https://orupos.in"
      },
      {
        slug: "oruerp-agency-enterprise-platform",
        title: "Oru ERP — Multi-Branch Enterprise ERP Platform",
        description: "High-throughput operational ERP engineered for apple cold storages, wholesale mandi traders, multi-branch distribution, and real-time ledger accounting across Kashmir & India.",
        category: "DISTRIBUTED_SYSTEMS",
        image: "/projects/oruerp.png",
        link: "https://oruerp.com"
      },
      {
        slug: "orulabs-realtime-training-platform",
        title: "OruLabs — Live Training & Virtual Classroom Platform",
        description: "Interactive real-time training platform for educators and institutions. Features sub-second WebRTC video, live engagement analytics, interactive whiteboards, and automated attendance.",
        category: "AI_INFRASTRUCTURE",
        image: "/projects/orulabs.png",
        link: "https://orulabs.in"
      },
      {
        slug: "get-oru-ecommerce-store-builder",
        title: "Oru — Multi-Tenant E-Commerce Storefront Engine",
        description: "Turnkey e-commerce platform empowering Kashmiri merchants, artisans, and retailers to launch high-conversion online stores with instant UPI/bank payouts, automated logistics, and zero coding.",
        category: "CLOUD_ARCHITECTURE",
        image: "/projects/get-oru.jpg",
        link: "https://get-oru.com"
      },
      {
        slug: "archly-cloud-microservices-infrastructure",
        title: "Archly — Cloud Infrastructure & Microservices Engine",
        description: "Resilient cloud hosting and orchestration platform built for high-concurrency microservices, automated container failovers, multi-region routing, and zero-downtime CI/CD deployments.",
        category: "CLOUD_ARCHITECTURE",
        image: "/projects/archly.png",
        link: "https://archly.cloud"
      },
      {
        slug: "check402-http-payment-gateway",
        title: "Check402 — HTTP 402 Payment & API Paywall Middleware",
        description: "High-security API monetization gateway enforcing cryptographic micropayments, HTTP 402 Payment Required protocols, dynamic token bucket rate-limiting, and fraud prevention.",
        category: "FINTECH_SECURITY",
        image: "/projects/check402.png",
        link: "https://check402.com"
      },
      {
        slug: "orutest-automated-qa-sandbox",
        title: "OruTest — Distributed QA & Staging Sandbox",
        description: "Isolated cloud testing sandbox and automated QA suite for end-to-end regression testing, WebSocket stress-testing, and real-time load benchmarking before production deployment.",
        category: "INDUSTRIAL_LOGIC",
        image: "/projects/orutest.png",
        link: "https://orutest.site"
      }
    ];
  }

  return (
    <PageWrapper>
      <section className="pt-32 md:pt-44 pb-20 md:pb-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-6">
          {/* Header */}
          <div className="max-w-3xl mb-14 md:mb-20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-zinc-200/90 text-zinc-700 text-xs font-semibold shadow-2xs mb-6">
              <span>Selected Deployments</span>
            </div>

            <PremiumHeading
              text="Proven outcomes in production."
              highlightWords={["outcomes", "production."]}
              className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-zinc-950 mb-6 leading-[1.06]"
              highlightClassName="font-serif italic text-emerald-700 font-medium"
            />

            <PremiumSubheading
              delay={0.2}
              text="Explore how we transform complex operational bottlenecks into reliable, high-speed software platforms for businesses in Kashmir and worldwide."
              className="text-base sm:text-lg md:text-xl text-zinc-600 leading-relaxed"
            />
          </div>

          {/* Project Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-20 md:mb-28">
            {deployments.map((p, i) => {
              const Icon = iconMap[p.category || ''] || Cpu;
              const categoryLabel = categoryLabelMap[p.category || ''] || p.category || 'Case Study';
              return (
                <FadeIn key={p.slug} delay={60 * i}>
                  <Link
                    href={`/case-studies/${p.slug}`}
                    className="group border border-zinc-200/90 rounded-3xl p-6 sm:p-7 bg-white hover:border-zinc-950 hover:shadow-xl hover:shadow-zinc-200/40 transition-all duration-300 h-full flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-center mb-5">
                        <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-200/80 flex items-center justify-center group-hover:bg-zinc-950 transition-colors">
                          <Icon className="w-5 h-5 text-zinc-700 group-hover:text-white transition-colors" />
                        </div>
                        <span className="text-[11px] font-mono font-bold tracking-wider text-emerald-800 bg-emerald-50 border border-emerald-200/70 px-3 py-1 rounded-full">
                          {categoryLabel}
                        </span>
                      </div>

                      {p.image && (
                        <div className="mb-6 rounded-2xl overflow-hidden aspect-[16/10] border border-zinc-100 bg-zinc-100 relative">
                          <Image
                            src={p.image}
                            alt={p.title}
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                            fill
                          />
                        </div>
                      )}

                      <h2 className="text-xl sm:text-2xl font-bold tracking-tight mb-2.5 text-zinc-950 group-hover:text-emerald-700 transition-colors">
                        {p.title}
                      </h2>
                      <p className="text-sm sm:text-base text-zinc-600 mb-6 leading-relaxed line-clamp-3">
                        {p.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-zinc-100 inline-flex items-center justify-between text-xs font-bold uppercase tracking-wider text-zinc-800 group-hover:text-zinc-950 transition-colors">
                      <span>Read Case Study</span>
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </Link>
                </FadeIn>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <FadeIn>
            <div className="p-8 sm:p-12 md:p-16 border border-zinc-200/90 rounded-3xl text-center bg-white shadow-sm max-w-4xl mx-auto">
              <h2 className="text-3xl sm:text-4xl font-black tracking-tight mb-4 text-zinc-950">
                Ready to build your next flagship system?
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 mb-8 max-w-xl mx-auto leading-relaxed">
                These platforms were architected by our senior{' '}
                <Link href="/software-development-company-in-kashmir" className="text-emerald-700 font-semibold hover:underline">
                  software engineering
                </Link>{' '}
                and{' '}
                <Link href="/web-development-company-in-srinagar" className="text-emerald-700 font-semibold hover:underline">
                  web development
                </Link>{' '}
                teams. Let&apos;s discuss what we can build for your organization.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link
                  href="/contact"
                  className="h-12 px-7 rounded-full bg-zinc-950 hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors shadow-sm"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href="https://wa.me/916005659527?text=Hi%20Easyio%2C%20I%20reviewed%20your%20case%20studies%20and%20want%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-12 px-6 rounded-full bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-zinc-900 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-600" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageWrapper>
  );
}
