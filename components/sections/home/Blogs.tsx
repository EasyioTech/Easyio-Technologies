'use client';

import { ArrowRight, Clock } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { PremiumHeading } from "@/components/shared/PremiumHeading";
import Magnetic from "@/components/shared/Magnetic";

const blogs = [
  {
    id: "01",
    title: "Best Tech Company in Jammu and Kashmir: The 2026 Definitive Enterprise Guide",
    description: "How modern cloud engineering, custom ERP software, mobile apps, and offline-first tech lead regional business in J&K.",
    category: "Enterprise Tech",
    author: "Engineering Lead",
    date: "Nov 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=800&auto=format&fit=crop",
    slug: "/blog/best-tech-company-in-jammu-and-kashmir"
  },
  {
    id: "02",
    title: "Best Website Designing in Kashmir: The 2026 High-Conversion Web Engineering Guide",
    description: "Why 90% of local websites fail, and how modern UI/UX design, sub-second speed, and local SEO generate daily business inquiries.",
    category: "Web Design",
    author: "Engineering Lead",
    date: "Nov 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&auto=format&fit=crop",
    slug: "/blog/best-website-designing-in-kashmir"
  },
  {
    id: "03",
    title: "Best Infotech Company in Kashmir: The 2026 Enterprise Information Technology Benchmark",
    description: "Beyond hardware repairs: cloud data pipelines, custom ERP software, and cybersecurity engineered for regional enterprises.",
    category: "Infotech Solutions",
    author: "Engineering Lead",
    date: "Nov 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
    slug: "/blog/best-infotech-company-in-kashmir"
  }
];

export default function Blogs() {
  return (
    <section className="pt-14 pb-20 md:pt-24 md:pb-32 bg-transparent relative overflow-hidden mobile-section-content" id="blog">
      {/* Background Subtle Gradient - desktop only */}
      <div className="hidden md:block absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1440px] h-full bg-[radial-gradient(circle_at_50%_0%,#D1FAE5_0%,transparent_50%)] opacity-20" />
      </div>

      <div className="container mx-auto px-5 sm:px-6 relative z-10">
        <div className="max-w-4xl mb-8 md:mb-16">
          <div className="mb-4">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
              Industry Guides &amp; Insights
            </span>
          </div>
          <PremiumHeading 
            text="Latest Engineering Articles"
            highlightWords={["Articles"]}
            as="h2"
            className="text-3xl sm:text-5xl md:text-7xl font-bold tracking-tight text-zinc-950 mb-4 md:mb-6 leading-tight"
          />
          <p className="text-zinc-500 text-sm sm:text-base md:text-lg font-medium leading-relaxed">
            Practical insights on custom software architecture, web design, and digital systems built for Jammu &amp; Kashmir businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-8 md:gap-y-12 gap-x-8 md:gap-x-8 mb-12 md:mb-20">
          {blogs.map((post, i) => (
            <BlogCard key={post.id} post={post} index={i} />
          ))}
        </div>

        <div className="flex justify-center">
          <Magnetic>
            <Link 
              href="/blog" 
              className="inline-flex items-center gap-3 px-8 py-3.5 md:px-10 md:py-4 bg-zinc-950 text-white rounded-2xl text-xs font-bold uppercase tracking-widest group hover:bg-zinc-800 transition-all shadow-xl shadow-zinc-200/50"
            >
              Browse all articles
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}

function BlogCard({ post }: { post: typeof blogs[0]; index: number }) {
  return (
    <div className="group cursor-pointer flex flex-col h-full">
      <Link 
        href={post.slug} 
        className="flex flex-col h-full bg-white rounded-3xl border border-zinc-200/90 overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-zinc-200/50 hover:border-zinc-300"
      >
        {/* Post Image Banner */}
        <div className="relative w-full aspect-[16/10] bg-zinc-100 overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>

        <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
          <div>
            <div className="flex items-center justify-between mb-3 text-xs">
              <span className="px-2.5 py-1 bg-zinc-100 rounded-md text-[11px] font-bold text-zinc-700 uppercase tracking-wider">
                {post.category}
              </span>
              <div className="flex items-center gap-1.5 text-zinc-400 font-medium">
                <Clock className="w-3.5 h-3.5" />
                <span>{post.readTime}</span>
              </div>
            </div>

            <h3 className="text-lg sm:text-xl font-bold text-zinc-950 tracking-tight leading-snug mb-3 group-hover:text-emerald-700 transition-colors">
              {post.title}
            </h3>

            <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed line-clamp-2 mb-6">
              {post.description}
            </p>
          </div>

          <div className="pt-4 border-t border-zinc-100 flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-zinc-900">{post.author}</span>
              <span className="text-[11px] text-zinc-400">{post.date}</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-zinc-50 border border-zinc-200 flex items-center justify-center group-hover:bg-zinc-950 group-hover:text-white group-hover:border-zinc-950 transition-all">
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
