'use client';

import { FadeIn, TextReveal } from "@/components/shared/Animations";
import { ArrowLeft, ExternalLink, Cpu, Globe, Shield, Box, Zap } from "lucide-react";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote";
import { components } from "@/components/sections/blog/PostLayout"; import Image from "next/image";
// Reuse high-fidelity MDX components

const iconMap: Record<string, any> = {
  INDUSTRIAL_LOGIC: Cpu,
  DISTRIBUTED_SYSTEMS: Globe,
  FINTECH_SECURITY: Shield,
  AI_INFRASTRUCTURE: Zap,
  CLOUD_ARCHITECTURE: Box,
};

interface ProjectLayoutProps {
  project: any;
}

function ProjectStudy({ project }: { project: any }) {
  return (
    <div className="space-y-12 not-prose text-zinc-600 leading-relaxed">
      <section className="space-y-4">
        <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-950">About the product</h2>
        <p className="text-base sm:text-lg">{project.overview || project.description}</p>
      </section>

      {project.features?.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-950">What it does</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {project.features.map((feature: string) => (
              <li key={feature} className="p-5 rounded-2xl bg-zinc-50 border border-zinc-200 text-sm font-semibold text-zinc-900">
                {feature}
              </li>
            ))}
          </ul>
        </section>
      )}

      {project.audience && (
        <section className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-zinc-950">Who it is for</h2>
          <p className="text-base sm:text-lg">{project.audience}</p>
        </section>
      )}
    </div>
  );
}

export default function ProjectLayout({ project }: ProjectLayoutProps) {
  const Icon = iconMap[project.category || ''] || Cpu;
  const tags = project.tags || [];

  return (
    <div className="bg-white min-h-screen pt-32 pb-24 transition-colors">
      <div className="container mx-auto px-6">
        {/* Navigation */}
        <Link href="/case-studies" className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-400 hover:text-zinc-950 transition-colors mb-12">
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          All case studies
        </Link>

        {/* Header Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-end mb-24">
          <div className="max-w-3xl">
            <FadeIn>
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 rounded-xl bg-zinc-950 text-white">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-black uppercase tracking-[0.3em] text-zinc-400">
                  Case Study
                </span>
              </div>
            </FadeIn>

            <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-zinc-950 mb-12 leading-none uppercase italic">
              <TextReveal>{project.title}</TextReveal>
            </h1>

            <FadeIn delay={0.4}>
              <p className="text-2xl text-zinc-500 font-medium italic leading-relaxed">
                {project.description}
              </p>
            </FadeIn>
          </div>

          <FadeIn delay={0.6}>
            <div className="flex flex-col gap-8 lg:text-right lg:items-end">
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Deployed Status</span>
                <p className="text-xs font-bold uppercase tracking-wider text-zinc-900 flex items-center gap-2 lg:justify-end">
                   Production Live
                </p>
              </div>
              
              {project.link && (
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-zinc-950 text-white rounded-2xl text-xs font-bold uppercase tracking-[0.2em] hover:scale-105 transition-transform"
                >
                  Visit Live Project <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </FadeIn>
        </div>

        {/* Hero Image */}
        {project.image && (
          <FadeIn delay={0.8}>
            <div className="relative aspect-[21/9] mb-24 rounded-[3rem] overflow-hidden border border-zinc-200 shadow-2xl">
              <Image 
                src={project.image} 
                alt={project.title}
                className="object-cover"
              fill />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/40 to-transparent" />
            </div>
          </FadeIn>
        )}

        {/* Content Section */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-20">
          <main className="prose prose-zinc max-w-none">
            <FadeIn delay={1}>
               {project.content ? (
                 <div className="prose-h2:italic prose-h2:uppercase prose-h2:font-black prose-h2:tracking-tighter prose-h2:text-4xl">
                   {/* In a real app we'd use MDXRemote, but for simplicity if content is just raw text we handle it */}
                   <div dangerouslySetInnerHTML={{ __html: project.content.replace(/\n/g, '<br/>') }} />
                 </div>
               ) : (
                 <ProjectStudy project={project} />
               )}
            </FadeIn>
          </main>

          {/* Sidebar / Specs */}
          <aside>
            <FadeIn delay={1.2}>
              <div className="sticky top-40 space-y-12">
                <div className="p-10 rounded-[2.5rem] bg-zinc-50 border border-zinc-200">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 mb-8 border-b border-zinc-200 pb-4">
                    At a glance
                  </h4>
                  <div className="space-y-6">
                    <div>
                      <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest block mb-1">Focus areas</span>
                      <div className="flex flex-wrap gap-2 mt-2">
                         {tags.map((tag: string) => (
                           <span key={tag} className="px-3 py-1 bg-white border border-zinc-200 rounded-lg text-[10px] font-mono text-zinc-500 uppercase">{tag}</span>
                         ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-10 py-8">
                   <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-zinc-400 mb-6">Talk to us</h4>
                   <p className="text-xs text-zinc-500 mb-8 italic leading-relaxed">
                     Interested in a similar system for your business?
                   </p>
                   <Link href="/contact" className="text-xs font-black uppercase tracking-[0.2em] text-zinc-950 border-b-2 border-zinc-950 pb-1 group flex items-center gap-2 w-fit">
                      Contact us <ArrowLeft className="w-4 h-4 rotate-180 transition-transform group-hover:translate-x-1" />
                   </Link>
                </div>
              </div>
            </FadeIn>
          </aside>
        </div>
      </div>
    </div>
  );
}
