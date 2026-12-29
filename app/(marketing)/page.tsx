import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { generateMetadata } from "@/lib/seo";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import PageWrapper from "@/components/layout/PageWrapper";
import Hero from "@/components/sections/home/Hero";
import EngineFeatures from "@/components/sections/home/EngineFeatures";
import Services from "@/components/sections/home/Services";
import Testimonials from "@/components/sections/home/Testimonials";
import FAQ from "@/components/sections/home/FAQ";
import CTA from "@/components/sections/home/CTA";


// ISR caching strategy replaces force-dynamic for better TTFB
export const revalidate = 3600;

import Protocol from "@/components/sections/home/Protocol";
import Showcase from "@/components/sections/home/Showcase";
import { getProjects } from "@/lib/projects";
import { featuredProjects } from "@/config/projects";
import Blogs from "@/components/sections/home/Blogs";
import LocalAdvantage from "@/components/sections/home/LocalAdvantage";
import GlobalAdvantage from "@/components/sections/home/GlobalAdvantage";
import Guarantees from "@/components/sections/home/Guarantees";

import MarqueeText from "@/components/sections/home/MarqueeText";

export const metadata = generateMetadata({
  title: "Easyio Technologies | Website, App & ERP Developers, Kashmir",
  description:
    "Easyio Technologies builds websites, mobile apps and ERP software for businesses in Sopore, Srinagar and across Kashmir. Talk to our team about your project.",
  keywords: [
    "best tech company in kashmir",
    "best software company in kashmir",
    "top tech companies in kashmir",
    "best tech company in sopore",
    "best software company in sopore",
    "software company in sopore",
    "software development company in srinagar",
    "it company in kashmir",
    "custom erp software kashmir"
  ],
  canonicalUrl: "https://easyio.tech",
});

const SectionLoader = () => (
  <div className="w-full h-96 flex items-center justify-center py-20">
    <div className="space-y-8 w-full max-w-4xl px-4">
      <Skeleton className="h-20 w-3/4 mx-auto rounded-full" />
      <Skeleton className="h-96 w-full rounded-[3.5rem]" />
    </div>
  </div>
);

export default async function HomePage() {
  const showcaseProjects = (await getProjects()).filter(
    (p) => featuredProjects.some((f) => f.slug === p.slug) || p.featured === "true"
  );

  return (
    <PageWrapper>
      <main className="w-full relative overflow-hidden">
        <Hero />

        <Suspense fallback={<SectionLoader />}>
            <EngineFeatures />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
            <Services />
        </Suspense>

        <MarqueeText />

        <Suspense fallback={<SectionLoader />}>
            <GlobalAdvantage />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
            <Protocol />
        </Suspense>
        
        <LocalAdvantage />

        <Guarantees />

        <Suspense fallback={<SectionLoader />}>
            <Showcase projects={showcaseProjects} />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
            <Testimonials />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
            <Blogs />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
            <FAQ />
        </Suspense>

        <Suspense fallback={<SectionLoader />}>
            <CTA />
        </Suspense>
      </main>
    </PageWrapper>
  );
}
