'use client';

import { m } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useState, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { PremiumHeading } from "@/components/shared/PremiumHeading";
import Image from "next/image";
import Link from "next/link";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

interface Project {
  id: string;
  domain?: string;
  liveUrl?: string;
  title: string;
  image: string;
  tags: string[];
  summary?: string;
  metric?: string;
  url?: string;
}

const FEATURED_PROJECTS: Project[] = [
  {
    id: "p-orupos",
    domain: "orupos.in",
    liveUrl: "https://orupos.in",
    title: "OruPos — Restaurant POS & QR Contactless System",
    summary: "Zero-subscription restaurant POS platform engineered with real-time table management, QR contactless ordering, kitchen KOTs, automated GST billing, and daily sales analytics.",
    image: "/projects/orupos.jpg",
    tags: ["Restaurant POS", "QR Ordering", "GST Billing"],
    metric: "₹0 Monthly Fee",
    url: "https://orupos.in",
  },
  {
    id: "p-oruerp",
    domain: "oruerp.com",
    liveUrl: "https://oruerp.com",
    title: "Oru ERP — Multi-Branch Enterprise ERP Platform",
    summary: "High-throughput operational ERP engineered for apple cold storages, wholesale mandi traders, multi-branch distribution, and real-time ledger accounting across Kashmir & India.",
    image: "/projects/oruerp.png",
    tags: ["Enterprise ERP", "Supply Chain", "Mandi Software"],
    metric: "₹1.4Cr/mo Volume",
    url: "https://oruerp.com",
  },
  {
    id: "p-orulabs",
    domain: "orulabs.in",
    liveUrl: "https://orulabs.in",
    title: "OruLabs — Live Training & Virtual Classroom Platform",
    summary: "Interactive real-time training platform for educators and institutions. Features sub-second WebRTC video, live engagement analytics, interactive whiteboards, and automated attendance.",
    image: "/projects/orulabs.png",
    tags: ["EdTech", "WebRTC", "Virtual Classrooms"],
    metric: "14,000+ Learners",
    url: "https://orulabs.in",
  },
  {
    id: "p-getoru",
    domain: "get-oru.com",
    liveUrl: "https://get-oru.com",
    title: "Oru — Multi-Tenant E-Commerce Storefront Engine",
    summary: "Turnkey e-commerce platform empowering Kashmiri merchants, artisans, and retailers to launch high-conversion online stores with instant UPI/bank payouts, automated logistics, and zero coding.",
    image: "/projects/get-oru.jpg",
    tags: ["E-Commerce", "SaaS Platform", "UPI Payments"],
    metric: "Sub-1s Page Speed",
    url: "https://get-oru.com",
  },
  {
    id: "p-archly",
    domain: "archly.cloud",
    liveUrl: "https://archly.cloud",
    title: "Archly — Cloud Infrastructure & Microservices Engine",
    summary: "Resilient cloud hosting and orchestration platform built for high-concurrency microservices, automated container failovers, multi-region routing, and zero-downtime CI/CD deployments.",
    image: "/projects/archly.png",
    tags: ["Cloud Infrastructure", "DevOps", "Microservices"],
    metric: "99.99% Uptime SLA",
    url: "https://archly.cloud",
  },
  {
    id: "p-check402",
    domain: "check402.com",
    liveUrl: "https://check402.com",
    title: "Check402 — HTTP 402 Payment & API Paywall Middleware",
    summary: "High-security API monetization gateway enforcing cryptographic micropayments, HTTP 402 Payment Required protocols, dynamic token bucket rate-limiting, and fraud prevention.",
    image: "/projects/check402.png",
    tags: ["FinTech Security", "API Gateway", "Monetization"],
    metric: "<12ms Edge Latency",
    url: "https://check402.com",
  },
  {
    id: "p-orutest",
    domain: "orutest.site",
    liveUrl: "https://orutest.site",
    title: "OruTest — Distributed QA & Staging Sandbox",
    summary: "Isolated cloud testing sandbox and automated QA suite for end-to-end regression testing, WebSocket stress-testing, and real-time load benchmarking before production deployment.",
    image: "/projects/orutest.png",
    tags: ["QA Automation", "Stress Testing", "DevTools"],
    metric: "100% Automated Coverage",
    url: "https://orutest.site",
  },
];

export default function Showcase({ initialProjects = [] }: { initialProjects?: any[] }) {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const displayProjects = useMemo(() => {
    // If database projects exist and have custom items, prefer them; otherwise show the complete official 7 projects
    if (initialProjects && initialProjects.length >= 7) {
      return initialProjects.map((p, idx) => ({
        id: p.id || `p-${idx}`,
        domain: p.domain || (p.link ? new URL(p.link).hostname : undefined),
        liveUrl: p.link || p.url || `https://${p.domain}`,
        title: p.title,
        summary: p.description || "Custom software solutions built to solve real-world business challenges.",
        image: p.image || "/projects/oruerp.png",
        tags: Array.isArray(p.tags) && p.tags.length > 0 ? p.tags : ["Engineering"],
        metric: p.metadata?.metric || "Production Live",
        url: p.link || (p.slug ? `/case-studies/${p.slug}` : "/case-studies")
      }));
    }
    return FEATURED_PROJECTS;
  }, [initialProjects]);

  useEffect(() => {
    if (!carouselApi) return;
    const updateSelection = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
    };
    updateSelection();
    carouselApi.on("select", updateSelection);
    carouselApi.on("reInit", updateSelection);
    return () => {
      carouselApi.off("select", updateSelection);
      carouselApi.off("reInit", updateSelection);
    };
  }, [carouselApi]);

  return (
    <section className="pt-14 pb-20 md:pt-24 md:pb-32 relative overflow-hidden bg-transparent mobile-section-content" id="work">
      {/* Hero-style Gradient Backdrop - desktop only */}
      <div className="hidden md:block absolute inset-0 z-0 pointer-events-none">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[1440px] h-full bg-[radial-gradient(circle_at_50%_100%,#FEF9C3_0%,transparent_50%)] opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 relative z-10">
        <div className="mb-8 flex flex-col justify-between md:mb-16 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 md:mb-6">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-500">
                Production Deployments
              </span>
            </div>
            <PremiumHeading 
              text="Featured Platforms &amp; Software Systems"
              highlightWords={["Platforms", "Systems"]}
              as="h2"
              className="text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-950 mb-3 md:mb-6 leading-tight"
            />
            <p className="text-zinc-600 text-sm sm:text-base md:text-lg font-medium leading-relaxed max-w-xl">
              Explore live platforms, ERP suites, and digital products engineered by Easyio Technologies for businesses across Kashmir, India, and global markets.
            </p>
          </div>
          <div className="mt-6 md:mt-8 flex shrink-0 items-center justify-start gap-3 md:gap-4">
            <Button
              size="icon"
              variant="outline"
              onClick={() => carouselApi?.scrollPrev()}
              disabled={!mounted || !canScrollPrev}
              aria-label="Previous project"
              className="w-11 h-11 md:w-13 md:h-13 rounded-full border-zinc-200 hover:bg-white hover:border-zinc-950 transition-all disabled:opacity-30 flex items-center justify-center p-0 cursor-pointer shadow-xs active:scale-95"
            >
              <ArrowLeft className="size-4 md:size-5" />
            </Button>
            <Button
              size="icon"
              variant="outline"
              onClick={() => carouselApi?.scrollNext()}
              disabled={!mounted || !canScrollNext}
              aria-label="Next project"
              className="w-11 h-11 md:w-13 md:h-13 rounded-full border-zinc-200 hover:bg-white hover:border-zinc-950 transition-all disabled:opacity-30 flex items-center justify-center p-0 cursor-pointer shadow-xs active:scale-95"
            >
              <ArrowRight className="size-4 md:size-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="w-full relative z-10 px-5 sm:px-6 lg:px-0 overflow-visible select-none">
        <Carousel
          setApi={setCarouselApi}
          opts={{
            align: "start",
            containScroll: "trimSnaps",
            dragFree: true,
            duration: 25,
            skipSnaps: false,
          }}
          className="relative lg:left-[calc((100vw-1280px)/2)]"
        >
          <CarouselContent className="-ml-3 md:-ml-8 cursor-grab active:cursor-grabbing select-none">
            {displayProjects.map((project, idx) => (
              <CarouselItem 
                key={project.id} 
                className="pl-3 md:pl-8 basis-[88%] sm:basis-[72%] md:basis-[520px] select-none will-change-transform"
              >
                <div 
                  className="group relative flex flex-col bg-white border border-zinc-200/90 rounded-[2rem] md:rounded-[2.5rem] p-4 sm:p-5 md:p-6 shadow-sm hover:shadow-xl transition-shadow duration-300 h-full select-none"
                >
                  {/* Thumbnail Container */}
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[1.25rem] md:rounded-[1.75rem] mb-4 md:mb-6 bg-zinc-100 border border-zinc-200/70 select-none">
                    <Image
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 pointer-events-none select-none"
                      fill 
                      sizes="(max-width: 640px) 88vw, (max-width: 1024px) 72vw, 520px"
                      priority={idx < 2}
                      draggable={false}
                    />
                    
                    {/* Tags pill */}
                    <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex flex-wrap gap-1.5 z-20 pointer-events-none">
                      {project.tags.map((tag: string) => (
                        <span 
                          key={tag} 
                          className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-900 bg-white/95 border border-zinc-200 rounded-full shadow-2xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Metric pill */}
                    {project.metric && (
                      <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 pointer-events-none">
                        <span className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-zinc-950 bg-[#FEF9C3] border border-amber-200 rounded-full shadow-2xs">
                          {project.metric}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  {/* Card Content */}
                  <div className="px-1 md:px-2 flex flex-col flex-grow">
                    {project.domain && (
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <span className="text-[11px] font-mono font-bold text-zinc-500 uppercase tracking-widest">
                          {project.domain}
                        </span>
                      </div>
                    )}

                    <h3 className="text-xl sm:text-2xl font-bold text-zinc-950 mb-2 md:mb-3 tracking-tight group-hover:text-zinc-700 transition-colors line-clamp-2">
                      {project.title}
                    </h3>
                    
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed mb-6 line-clamp-3">
                      {project.summary}
                    </p>
                    
                    <div className="mt-auto pt-2">
                      <a 
                        href={project.liveUrl || project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between w-full p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-zinc-950 hover:bg-zinc-800 text-[11px] sm:text-xs font-bold tracking-widest text-white uppercase transition-colors cursor-pointer shadow-xs active:scale-[0.99]"
                      >
                        <span>Visit {project.domain || "Platform"}</span>
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 flex items-center justify-center text-white transition-colors">
                          <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>

      {/* Bottom Showcase CTA */}
      <div className="max-w-7xl mx-auto px-5 sm:px-6 mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-zinc-100">
        <p className="text-xs sm:text-sm font-medium text-zinc-600">
          Want a similar high-performance software system or platform built for your business?
        </p>
        <div className="flex items-center gap-3">
          <Link
            href="/case-studies"
            className="px-5 py-2.5 rounded-full border border-zinc-200 text-xs font-bold uppercase tracking-wider text-zinc-800 hover:bg-zinc-50 transition-all"
          >
            All Case Studies
          </Link>
          <Link
            href="/contact"
            className="px-5 py-2.5 rounded-full bg-zinc-950 text-white text-xs font-bold uppercase tracking-wider hover:bg-zinc-800 transition-all shadow-md active:scale-98"
          >
            Discuss Your Project &rarr;
          </Link>
        </div>
      </div>

    </section>
  );
}
