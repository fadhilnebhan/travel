import React, { useState } from 'react';
import { Sparkles, ArrowUpRight, Check, Send, X, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface StudioCard {
  tag: string;
  title: string;
  description: string;
  offsetClass: string;
  minHeightClass: string;
}

const studioCards: StudioCard[] = [
  {
    tag: 'Strategy',
    title: 'Bold strategies that shape identities',
    description: 'We craft concepts that define unique brands and strengthen their presence across all global touchpoints.',
    offsetClass: 'md:translate-y-0',
    minHeightClass: 'min-h-[380px]',
  },
  {
    tag: 'Growth',
    title: 'Driving measurable growth through impact',
    description: 'Focused on reach, engagement, and real sales — not empty vanity noise, building authentic resonance.',
    offsetClass: 'md:translate-y-12',
    minHeightClass: 'min-h-[340px]',
  },
  {
    tag: 'Creative',
    title: 'Creative processes with rapid delivery',
    description: 'Ideas turn into results fast, without losing quality, bespoke aesthetic polish, or strategic relevance.',
    offsetClass: 'md:-translate-y-6',
    minHeightClass: 'min-h-[420px]',
  },
  {
    tag: 'Powerful',
    title: 'A dedicated team behind success',
    description: 'Our senior specialists guide every pivotal step, from conceptual launch to compounding international scale.',
    offsetClass: 'md:translate-y-8',
    minHeightClass: 'min-h-[360px]',
  },
];

export function KineticStudioSection() {
  const [selectedCard, setSelectedCard] = useState<StudioCard | null>(null);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({
    name: '',
    email: '',
    brand: '',
    objective: 'Brand Strategy',
  });

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySubmitted(true);
    setTimeout(() => {
      setInquirySubmitted(false);
      setSelectedCard(null);
      setInquiryForm({ name: '', email: '', brand: '', objective: 'Brand Strategy' });
    }, 2200);
  };

  return (
    <section
      id="kinetic-studio-section"
      className="relative w-full bg-transparent text-white font-['DM_Sans',sans-serif] overflow-hidden border-t border-white/10 select-none py-20 sm:py-28"
    >
      {/* Ambient background glow matching dark minimal theme */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[400px] bg-white/[0.03] rounded-full blur-[140px]" />
        <div className="absolute bottom-1/3 left-1/4 w-[500px] h-[400px] bg-white/[0.02] rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col items-center">
        {/* ============================================================ */}
        {/* 1. TOP LABEL: ABOUT STUDIO WITH LIGHT GRAY / WHITE ACCENT   */}
        {/* ============================================================ */}
        <div className="flex items-center gap-2 mb-6">
          <span className="w-2 h-2 rounded-full bg-white/90 shadow-[0_0_6px_rgba(255,255,255,0.6)]" />
          <span className="text-xs sm:text-sm font-semibold tracking-wider text-neutral-300 uppercase font-['DM_Sans']">
            About studio
          </span>
        </div>

        {/* ============================================================ */}
        {/* 2. MAIN HEADLINE WITH FROSTED WHITE / LIGHT GRAY PILLS       */}
        {/* ============================================================ */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl text-center flex flex-col items-center"
        >
          <div className="relative inline-flex items-center justify-center mb-1">
            {/* White / Light Gray Decorative Star/Asterisk Icon */}
            <span className="text-white/90 text-xl sm:text-2xl mr-2.5 font-bold inline-block animate-pulse">
              ✱
            </span>
            <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-[64px] font-medium tracking-tight text-white leading-[1.12]">
              Kinetic Studio — is an SMM
            </h2>
          </div>

          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-[64px] font-medium tracking-tight leading-[1.15] text-center">
            <span className="text-white">agency of bold </span>
            <span className="inline-flex items-center align-middle mx-1 px-3.5 py-1 rounded-full bg-white/15 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold tracking-wider shadow-lg border border-white/30 backdrop-blur-md transition-colors">
              CREATIVE
            </span>
            <span className="text-neutral-400"> creators that</span>
          </h2>

          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-[64px] font-medium tracking-tight leading-[1.15] text-center text-neutral-400">
            delivers the power of social media
          </h2>

          <h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-[64px] font-medium tracking-tight leading-[1.15] text-center text-neutral-400">
            with{' '}
            <span className="inline-flex items-center align-middle mx-1 px-3.5 py-1 rounded-full bg-white/15 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold tracking-wider shadow-lg border border-white/30 backdrop-blur-md transition-colors">
              ⚡ SMM
            </span>{' '}
            <span className="text-neutral-300">cutting-edge strategy</span>
          </h2>

          {/* Subtext description below headline */}
          <p className="mt-6 text-xs sm:text-sm md:text-base text-neutral-400 max-w-xl text-center leading-relaxed font-normal font-['DM_Sans']">
            Delivering measurable organic growth, brand authority, and boundary-pushing social creative strategy for forward-thinking international brands.
          </p>
        </motion.div>

        {/* ============================================================ */}
        {/* 3. FOUR STAGGERED INFORMATION CARDS (SAME GLASS AS BANNER)  */}
        {/* ============================================================ */}
        <div className="w-full mt-16 sm:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
          {studioCards.map((card, idx) => (
            <motion.div
              key={card.tag}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className={`w-full ${card.offsetClass} ${card.minHeightClass} backdrop-blur-2xl border border-white/10 rounded-3xl p-6 sm:p-7 shadow-2xl hover:border-white/25 hover:shadow-blue-900/10 transition-all duration-300 flex flex-col justify-between group cursor-pointer`}
              onClick={() => setSelectedCard(card)}
              style={{
                background: 'linear-gradient(to bottom, rgba(28, 43, 77, 0.05) 0%, rgba(11, 19, 43, 0.2) 50%, rgba(5, 10, 31, 0.55) 100%)'
              }}
            >
              {/* Card Top: Pill Tag */}
              <div className="flex items-center justify-between w-full">
                <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/[0.08] border border-white/15 text-xs font-medium text-white/90 tracking-wide">
                  {card.tag}
                </span>

                <div className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white/60 opacity-0 group-hover:opacity-100 group-hover:text-white transition-all">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>

              {/* Card Bottom: Light Gray / White Accent Dot + Headline + Subtext */}
              <div className="mt-auto pt-16">
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.6)]" />
                </div>

                <h3 className="text-lg sm:text-xl font-medium text-white tracking-tight leading-snug mb-2.5">
                  {card.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-neutral-300 font-normal leading-relaxed">
                  {card.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ============================================================ */}
        {/* 4. FOOTER SYMBOL MARK                                        */}
        {/* ============================================================ */}
        <div className="mt-20 flex flex-col items-center">
          <div className="w-10 h-10 rounded-2xl bg-white/[0.08] border border-white/15 flex items-center justify-center text-white shadow-xl hover:scale-105 transition-transform cursor-pointer">
            {/* Custom Stylized Kinetic Mark in White */}
            <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
              <path d="M6 4h4v7H6V4zm8 0h4v16h-4V4zM6 13h4v7H6v-7z" fill="white" />
            </svg>
          </div>
          <span className="mt-3 text-[11px] font-semibold tracking-[0.3em] text-neutral-400 uppercase">
            Kinetic Studio Architecture
          </span>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 5. INQUIRY / STRATEGY DRILL-DOWN MODAL                       */}
      {/* ============================================================ */}
      <AnimatePresence>
        {selectedCard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCard(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-neutral-950 border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 text-white font-['DM_Sans']"
            >
              <button
                type="button"
                onClick={() => setSelectedCard(null)}
                className="absolute top-5 right-5 p-2 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-medium mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{selectedCard.tag} Module</span>
                </div>
                <h3 className="text-2xl font-semibold text-white tracking-tight">
                  {selectedCard.title}
                </h3>
                <p className="text-sm text-neutral-400 mt-1">
                  {selectedCard.description}
                </p>
              </div>

              {inquirySubmitted ? (
                <div className="py-10 flex flex-col items-center justify-center text-center">
                  <div className="w-12 h-12 rounded-full bg-white/20 text-white flex items-center justify-center mb-3 border border-white/30">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-medium text-white">Inquiry Received</h4>
                  <p className="text-sm text-neutral-400 mt-1 max-w-xs">
                    Our creative directors will evaluate your campaign requirements and connect within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleInquiry} className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                      Your Name
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Samuel Ortiz"
                      value={inquiryForm.name}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/40"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                      Work Email
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="samuel@brand.com"
                      value={inquiryForm.email}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/40"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                      Brand / Social Channels
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. @brandhandle or brand.com"
                      value={inquiryForm.brand}
                      onChange={(e) => setInquiryForm({ ...inquiryForm, brand: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/40"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                    >
                      <span>Explore Strategy Collaboration</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
