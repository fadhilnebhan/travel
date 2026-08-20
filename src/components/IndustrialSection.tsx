import React from 'react';
import { motion } from 'motion/react';

const partnerBrands = [
  {
    name: 'CONSTRUCTION',
    symbol: (
      <div className="flex items-center gap-2.5">
        <div className="w-5 h-7 border border-white/80 rounded-sm flex flex-col justify-end p-0.5">
          <div className="w-full h-2.5 bg-white/70" />
        </div>
        <span className="font-extrabold text-xs tracking-[0.25em] text-white font-['DM_Sans']">
          CONSTRUCTION
        </span>
      </div>
    ),
  },
  {
    name: 'CONDON CONSTRUCTION',
    symbol: (
      <div className="flex items-center gap-2.5">
        <div className="w-6 h-6 rounded-full border border-white/80 flex flex-col justify-center gap-0.5 items-center p-1">
          <div className="w-full h-0.5 bg-white" />
          <div className="w-full h-0.5 bg-white" />
          <div className="w-3/4 h-0.5 bg-white" />
        </div>
        <div className="flex flex-col text-left">
          <span className="font-extrabold text-[11px] tracking-[0.2em] text-white leading-tight font-['DM_Sans']">
            CONDON
          </span>
          <span className="font-light text-[9px] tracking-[0.25em] text-neutral-300 leading-tight font-['DM_Sans']">
            CONSTRUCTION
          </span>
        </div>
      </div>
    ),
  },
  {
    name: 'Morrison Construction',
    symbol: (
      <div className="flex items-center gap-2">
        <div className="flex flex-col text-left">
          <span className="font-bold text-sm text-white tracking-wide font-['DM_Sans']">
            Morrison
          </span>
          <span className="font-normal text-[10px] text-neutral-300 tracking-wider font-['DM_Sans']">
            Construction
          </span>
        </div>
        <div className="w-3.5 h-3.5 rounded-tr-xl rounded-bl-xl bg-white/80 rotate-12 ml-1" />
      </div>
    ),
  },
  {
    name: 'TOWER GROUP',
    symbol: (
      <div className="flex items-end gap-1 h-6">
        <div className="w-1.5 h-3 bg-white/70" />
        <div className="w-2 h-6 bg-white flex flex-col justify-start">
          <div className="w-3 -ml-0.5 h-1 bg-white" />
        </div>
        <div className="w-1.5 h-4 bg-white/70" />
      </div>
    ),
  },
  {
    name: 'HIGHRISE INFRA',
    symbol: (
      <div className="flex items-end gap-1 h-6">
        <div className="w-1.5 h-2.5 border border-white" />
        <div className="w-1.5 h-5 border border-white" />
        <div className="w-1.5 h-4 border border-white" />
      </div>
    ),
  },
  {
    name: 'SKANSKA',
    symbol: (
      <span className="font-black text-sm tracking-[0.3em] text-white font-['DM_Sans']">
        SKANSKA
      </span>
    ),
  },
  {
    name: 'ARUP',
    symbol: (
      <span className="font-extrabold text-sm tracking-[0.35em] text-white font-['DM_Sans']">
        ARUP
      </span>
    ),
  },
];

export function IndustrialSection() {
  return (
    <section
      id="trusted-brands-section"
      className="relative w-full bg-transparent text-white font-['DM_Sans',sans-serif] overflow-hidden border-t border-white/10 select-none py-28 sm:py-36"
    >
      {/* Central Ambient Glow - Warm Maroon/Crimson Halo matching reference */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden">
        <div className="w-[600px] sm:w-[800px] h-[360px] sm:h-[480px] bg-[#4a0e0e]/30 rounded-full blur-[140px] -translate-y-10" />
        <div className="w-[300px] sm:w-[450px] h-[200px] sm:h-[280px] bg-[#661010]/20 rounded-full blur-[90px] -translate-y-10" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 flex flex-col items-center justify-center text-center">
        {/* ============================================================ */}
        {/* MAIN HEADLINE: EXACT 3-LINE MATCH WITH EDITORIAL ITALIC SERIF */}
        {/* ============================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center space-y-1 sm:space-y-2"
        >
          {/* Line 1: Proudly Trusted (Editorial Italic Serif) */}
          <h2 className="font-editorial-italic text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-normal italic text-white tracking-tight leading-[1.08]">
            Proudly Trusted
          </h2>

          {/* Line 2: by Leading Brands (Clean DM Sans / Bold Sans-serif) */}
          <h2 className="font-['DM_Sans',sans-serif] text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-semibold text-white tracking-tight leading-[1.08]">
            by Leading Brands
          </h2>

          {/* Line 3: Across Industries® (Editorial Italic Serif with red registered mark) */}
          <div className="inline-flex items-center justify-center">
            <h2 className="font-editorial-italic text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-normal italic text-white tracking-tight leading-[1.08]">
              Across Industries
            </h2>
            {/* Red Circle Registered Mark `®` */}
            <span className="ml-1 sm:ml-2 -mt-4 sm:-mt-8 inline-flex items-center justify-center text-[#E53935] text-xs sm:text-base md:text-lg font-normal">
              ®
            </span>
          </div>
        </motion.div>

        {/* ============================================================ */}
        {/* SUBTITLE: 3-LINE FORMAT MATCHING REFERENCE                   */}
        {/* ============================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 sm:mt-10 max-w-md text-center text-neutral-300 font-['DM_Sans',sans-serif] text-xs sm:text-sm md:text-[15px] font-normal leading-relaxed tracking-wide space-y-0.5"
        >
          <p className="italic">We've partnered with leading</p>
          <p>brands to deliver innovative and impactful</p>
          <p>architectural solutions</p>
        </motion.div>

        {/* ============================================================ */}
        {/* BOTTOM BRAND LOGOS ROW WITH TOP DIVIDER LINE                 */}
        {/* ============================================================ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="w-full mt-20 sm:mt-24 pt-8 border-t border-white/10"
        >
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 md:gap-14 opacity-80 hover:opacity-100 transition-opacity">
            {partnerBrands.map((brand, idx) => (
              <div
                key={brand.name || idx}
                className="flex items-center justify-center text-white transition-transform duration-200 hover:scale-105"
                title={brand.name}
              >
                {brand.symbol}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
