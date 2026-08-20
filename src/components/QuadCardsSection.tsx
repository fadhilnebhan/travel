import React from 'react';
import { Compass, ShieldCheck, Sparkles, Clock, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

interface FeatureCardData {
  id: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

const leftCards: FeatureCardData[] = [
  {
    id: 'feature-card-1',
    icon: <Compass className="w-4 h-4 text-[#0066FF] stroke-[2.2]" />,
    title: 'Curated Itineraries',
    description:
      'Tailor-made schedules crafted by local experts to ensure seamless transitions between iconic sights and secret enclaves.',
  },
  {
    id: 'feature-card-2',
    icon: <ShieldCheck className="w-4 h-4 text-[#0066FF] stroke-[2.2]" />,
    title: 'Bespoke Hospitality',
    description:
      'Handpicked boutique accommodations and five-star luxury suites vetted for exceptional standards and Parisian charm.',
  },
];

const rightCards: FeatureCardData[] = [
  {
    id: 'feature-card-3',
    icon: <Sparkles className="w-4 h-4 text-[#0066FF] stroke-[2.2]" />,
    title: 'VIP Private Access',
    description:
      'Skip-the-line privileges and private after-hours viewings at world-renowned museums, historic landmarks, and private galleries.',
  },
  {
    id: 'feature-card-4',
    icon: <Clock className="w-4 h-4 text-[#0066FF] stroke-[2.2]" />,
    title: '24/7 Dedicated Concierge',
    description:
      'On-demand local specialists ready to handle private dining reservations, luxury chauffeur transfers, and spontaneous requests.',
  },
];

export function QuadCardsSection() {
  return (
    <section
      id="quad-cards-feature-section"
      className="relative w-full bg-transparent text-white font-['DM_Sans',sans-serif] overflow-hidden border-t border-white/10 select-none py-20 sm:py-28"
    >
      {/* Ambient background glow matching dark minimal theme */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-white/[0.02] rounded-full blur-[140px]" />
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-600/[0.02] rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col items-center">
        {/* ============================================================ */}
        {/* 3-COLUMN LAYOUT: 2 CARDS LEFT | EMPTY CENTER | 2 CARDS RIGHT */}
        {/* ============================================================ */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* LEFT COLUMN: 2 Cards Stacked Vertically */}
          <div className="lg:col-span-4 flex flex-col gap-6 items-center lg:items-start w-full">
            {leftCards.map((card, idx) => (
              <motion.div
                key={card.id}
                id={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-[340px] bg-white/[0.08] backdrop-blur-2xl border border-white/15 rounded-2xl p-5 sm:p-6 shadow-2xl hover:border-white/25 hover:bg-white/[0.12] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Icon badge matching banner style */}
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-md mb-3">
                    {card.icon}
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight mb-2">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-neutral-300 leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CENTER AREA: Kept Empty for Future Visual Component */}
          <div
            id="center-visual-reserved-space"
            className="lg:col-span-4 w-full h-40 sm:h-64 lg:h-[460px] flex items-center justify-center pointer-events-none"
            aria-hidden="true"
          >
            {/* Empty space strictly preserved without any visible component */}
          </div>

          {/* RIGHT COLUMN: 2 Cards Stacked Vertically */}
          <div className="lg:col-span-4 flex flex-col gap-6 items-center lg:items-end w-full">
            {rightCards.map((card, idx) => (
              <motion.div
                key={card.id}
                id={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-[340px] bg-white/[0.08] backdrop-blur-2xl border border-white/15 rounded-2xl p-5 sm:p-6 shadow-2xl hover:border-white/25 hover:bg-white/[0.12] transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Icon badge matching banner style */}
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-md mb-3">
                    {card.icon}
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold text-white tracking-tight mb-2">
                    {card.title}
                  </h3>

                  <p className="text-xs sm:text-[13px] text-neutral-300 leading-relaxed font-normal">
                    {card.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
