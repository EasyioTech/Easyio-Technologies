'use client';

import Link from "next/link";
import Image from "next/image";
import { Mail, Instagram, Linkedin, Github } from "lucide-react";
import { footerLinks, siteConfig } from "@/config/site";
import { m } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-white px-6 pt-16 pb-12 relative overflow-hidden border-t border-zinc-100">
      
      {/* Kashmir Landscape Background Artwork - Crisp, Rich & Vibrant */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <Image
          src="/footer-image.png"
          alt="Kashmir Valley landscape background"
          fill
          className="object-cover object-bottom opacity-75 sm:opacity-85"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/50 to-transparent" />
      </div>

      <div className="max-w-[1600px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-12 md:mb-16">
          
          {/* Brand Identity / Logo System */}
          <m.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-12 xl:col-span-5 flex flex-col items-start text-left"
          >
            <Link href="/" className="mb-6 group inline-block">
              <Image
                src="/images/easyio_logo_full.png"
                alt="Easyio Technologies"
                width={220}
                height={59}
                className="h-11 sm:h-12 md:h-13 w-auto object-contain transition-transform duration-300 group-hover:scale-105 origin-left"
                priority
              />
            </Link>

            <p className="text-base sm:text-lg md:text-xl font-bold text-zinc-800 tracking-tight leading-snug mb-6 max-w-sm">
               Building custom software, web platforms, and mobile applications for ambitious businesses.
            </p>

            <div className="flex flex-col gap-6 w-full">
              <a href={`mailto:${siteConfig.email.contact}`} className="flex items-center gap-4 text-zinc-700 hover:text-zinc-950 transition-colors group">
                 <div className="w-11 h-11 rounded-2xl border border-zinc-300 bg-white/80 flex items-center justify-center group-hover:border-zinc-400 group-hover:bg-white transition-all shadow-xs">
                    <Mail className="w-4 h-4 text-zinc-700 group-hover:text-zinc-950 transition-colors" />
                 </div>
                 <span className="text-base sm:text-lg font-bold tracking-tight uppercase italic">{siteConfig.email.contact}</span>
              </a>
            </div>
          </m.div>

          {/* Navigation Systems */}
          <div className="lg:col-span-12 xl:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
            {Object.entries(footerLinks).map(([key, section], index) => (
                <m.div 
                  key={key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                >
                  <h4 className="text-[11px] font-bold text-zinc-950 uppercase tracking-[0.25em] mb-5">
                    {section.title}
                  </h4>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.label}>
                        <Link href={link.href} className="text-sm font-semibold text-zinc-800 hover:text-zinc-950 transition-all flex items-center gap-3 group relative w-fit">
                          <span className="absolute -inset-x-2 -inset-y-0.5 bg-[#FEF9C3]/80 scale-x-0 group-hover:scale-x-100 transition-transform origin-left -z-10 rounded-md" />
                          <span className="tracking-tight">{link.label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </m.div>
              ))}
          </div>
        </div>

        {/* Bottom Footer Bar */}
        <m.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="pt-6 border-t border-zinc-300/80 flex flex-col md:flex-row items-center justify-between gap-5"
        >
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-5 text-zinc-800 text-xs font-semibold">
               <span>Sopore &amp; Srinagar, Jammu &amp; Kashmir</span>
               <span className="text-zinc-400 hidden sm:inline">•</span>
               <span>{siteConfig.phone}</span>
               <span className="text-zinc-400 hidden sm:inline">•</span>
               <span>{siteConfig.email.contact}</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
               <span className="text-xs text-zinc-700 font-semibold">
                 © 2026 Easyio Technologies. All rights reserved.
               </span>
               <div className="flex items-center gap-2">
                  <a
                    href={siteConfig.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-8 h-8 rounded-full border border-zinc-300 bg-white/80 flex items-center justify-center text-zinc-700 hover:text-zinc-950 hover:border-zinc-400 hover:bg-white transition-all shadow-2xs"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-8 h-8 rounded-full border border-zinc-300 bg-white/80 flex items-center justify-center text-zinc-700 hover:text-zinc-950 hover:border-zinc-400 hover:bg-white transition-all shadow-2xs"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="w-8 h-8 rounded-full border border-zinc-300 bg-white/80 flex items-center justify-center text-zinc-700 hover:text-zinc-950 hover:border-zinc-400 hover:bg-white transition-all shadow-2xs"
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>
               </div>
            </div>
        </m.div>
      </div>
    </footer>
  );
}
