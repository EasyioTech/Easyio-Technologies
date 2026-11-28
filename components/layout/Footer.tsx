'use client';

import Link from "next/link";
import Image from "next/image";
import { Mail, Instagram, Linkedin, Github } from "lucide-react";
import { footerLinks, siteConfig } from "@/config/site";
import { m } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-white px-6 py-20 relative overflow-hidden border-t border-zinc-100">
      
      {/* Kashmir Landscape Background Artwork */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <Image
          src="/footer-image.png"
          alt="Kashmir Valley landscape background"
          fill
          className="object-cover object-bottom opacity-35"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/80 to-transparent" />
      </div>

      <div className="max-w-[1600px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 mb-20 md:mb-28">
          
          {/* Brand Identity / Logo System */}
          <m.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-12 xl:col-span-5 flex flex-col items-start text-left"
          >
            <Link href="/" className="mb-8 group inline-block">
              <Image
                src="/images/easyio_logo_full.png"
                alt="Easyio Technologies"
                width={220}
                height={59}
                className="h-11 sm:h-12 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105 origin-left"
                priority
              />
            </Link>

            <p className="text-xl md:text-2xl font-bold text-zinc-600 tracking-tight leading-snug mb-8 max-w-sm">
               Building custom software, web platforms, and mobile applications for ambitious businesses.
            </p>

            <div className="flex flex-col gap-6 w-full">
              <a href={`mailto:${siteConfig.email.contact}`} className="flex items-center gap-4 text-zinc-500 hover:text-zinc-950 transition-colors group">
                 <div className="w-12 h-12 rounded-2xl border border-zinc-200 flex items-center justify-center group-hover:border-zinc-300 group-hover:bg-zinc-100 transition-all shadow-sm">
                    <Mail className="w-5 h-5 text-zinc-500 group-hover:text-zinc-950 transition-colors" />
                 </div>
                 <span className="text-xl font-bold tracking-tight uppercase italic">{siteConfig.email.contact}</span>
              </a>
            </div>
          </m.div>

          {/* Navigation Systems */}
          <div className="lg:col-span-12 xl:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-10 md:gap-12">
            {Object.entries(footerLinks).map(([key, section], index) => (
                <m.div 
                  key={key}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index }}
                >
                  <h4 className="text-[11px] font-bold text-zinc-950 uppercase tracking-[0.3em] mb-8">
                    {section.title}
                  </h4>
                  <ul className="space-y-4">
                    {section.links.map((link) => (
                      <li key={link.label}>
                        <Link href={link.href} className="text-sm md:text-base font-bold text-zinc-500 hover:text-zinc-950 transition-all flex items-center gap-3 group relative w-fit">
                          <span className="absolute -inset-x-3 -inset-y-1 bg-[#FEF9C3] scale-x-0 group-hover:scale-x-100 transition-transform origin-left -z-10 rounded-lg" />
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
          className="pt-8 border-t border-zinc-200/80 flex flex-col md:flex-row items-center justify-between gap-6"
        >
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 sm:gap-6 text-zinc-500 text-xs font-medium">
               <span>Sopore &amp; Srinagar, Jammu &amp; Kashmir</span>
               <span className="text-zinc-300 hidden sm:inline">•</span>
               <span>{siteConfig.phone}</span>
               <span className="text-zinc-300 hidden sm:inline">•</span>
               <span>{siteConfig.email.contact}</span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-8">
               <span className="text-xs text-zinc-400 font-medium">
                 © 2026 Easyio Technologies. All rights reserved.
               </span>
               <div className="flex items-center gap-2.5">
                  <a
                    href={siteConfig.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Instagram"
                    className="w-9 h-9 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-500 hover:text-zinc-950 hover:border-zinc-400 hover:bg-zinc-50 transition-all"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="w-9 h-9 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-500 hover:text-zinc-950 hover:border-zinc-400 hover:bg-zinc-50 transition-all"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="w-9 h-9 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-500 hover:text-zinc-950 hover:border-zinc-400 hover:bg-zinc-50 transition-all"
                  >
                    <Github className="w-4 h-4" />
                  </a>
               </div>
            </div>
        </m.div>
      </div>
    </footer>
  );
}
