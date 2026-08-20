import React, { useState } from 'react';
import { Quote, ArrowLeft, ArrowRight, TrendingUp, Sparkles, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Testimonial {
  id: string;
  quote: string;
  author: string;
  company: string;
  role: string;
  image: string;
  metrics: {
    value: string;
    label: string;
  }[];
}

const testimonials: Testimonial[] = [
  {
    id: 'bernice-tay',
    quote:
      '“I WASTED MY TIME WITH OTHER AGENCIES, BUT WITH OMNI, WE INCREASED OUR REVENUE AND GOT MORE STUDENTS WITH LOW CPL AND HIGH ROAS”',
    author: 'BERNICE TAY',
    company: 'Bright Culture',
    role: 'Founder & Managing Director',
    image:
      '/eiffel-tower.jpg',
    metrics: [
      { value: '$15-25', label: 'CPL' },
      { value: '263', label: 'Registrations per cycle' },
      { value: '11.11X', label: 'ROAS for Crash Course' },
    ],
  },
  {
    id: 'marcus-vance',
    quote:
      '«SCALING OUR ACQUISITION CHANNEL USED TO BE A BOTTLENECK. THE PRECISION IN TARGETING AND CREATIVE ITERATIONS TRIPLED OUR CONVERSION RATE WITHIN 60 DAYS.»',
    author: 'MARCUS VANCE',
    company: 'Apex Logistics Europe',
    role: 'Chief Commercial Officer',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
    metrics: [
      { value: '$8.40', label: 'Average CAC' },
      { value: '412K', label: 'Monthly Active Leads' },
      { value: '7.85X', label: 'Annual Blended ROAS' },
    ],
  },
];

export function TestimonialSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = testimonials[currentIndex];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section
      id="testimonial-case-study-section"
      className="relative w-full bg-transparent text-white font-['DM_Sans',sans-serif] overflow-hidden border-t border-white/10 select-none py-20 sm:py-28"
    >
      {/* Subtle Blue Radial Ambient Glow for the background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[700px] h-[500px] bg-blue-600/[0.04] rounded-full blur-[140px]" />
        <div className="absolute bottom-10 left-1/3 w-[500px] h-[350px] bg-blue-400/[0.03] rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col items-center">
        {/* Top Eyebrow Tag */}
        <div className="flex items-center gap-2 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#0066FF] shadow-[0_0_8px_#0066FF]" />
          <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#0066FF] uppercase">
            Client Success & Impact
          </span>
        </div>

        {/* ============================================================ */}
        {/* MAIN CASE STUDY CONTAINER (2-COLUMN MATCHING REFERENCE)      */}
        {/* ============================================================ */}
        <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT: Portrait Photograph Card (Clean image, no overlay) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-4 lg:col-span-4 rounded-[32px] overflow-hidden border border-white/10 shadow-2xl relative min-h-[380px] sm:min-h-[460px] flex flex-col"
          >
            <img
              src={current.image}
              alt="Eiffel Tower"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
            />
          </motion.div>

          {/* RIGHT: Blue Gradient Testimonial & Metrics Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="md:col-span-8 lg:col-span-8 rounded-[32px] p-8 sm:p-10 lg:p-12 relative flex flex-col justify-between shadow-2xl overflow-hidden border border-white/20 backdrop-blur-[40px]"
            style={{
              background:
                'linear-gradient(135deg, rgba(37, 99, 235, 0.45) 0%, rgba(15, 23, 42, 0.6) 100%)',
              boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
            }}
          >
            {/* Ambient Blue Internal Glow Flare */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/[0.15] rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-600/[0.1] rounded-full blur-2xl pointer-events-none" />

            {/* Top Quote Content */}
            <div className="relative z-10">
              <p className="text-xl sm:text-2xl lg:text-[26px] font-bold text-white tracking-wide leading-[1.4] uppercase font-['DM_Sans']">
                « I WASTED MY TIME WITH OTHER AGENCIES, BUT WITH OMNI, WE INCREASED OUR REVENUE AND GOT MORE STUDENTS WITH LOW CPL AND HIGH ROAS »
              </p>
            </div>

            {/* Middle: 3 Key High-Impact Metrics */}
            <div className="relative z-10 my-10 sm:my-12 pt-8 border-t border-white/20 grid grid-cols-3 gap-4 sm:gap-6">
              <div className="flex flex-col">
                <span className="text-3xl sm:text-5xl lg:text-[56px] font-bold text-white tracking-tight leading-none mb-2">
                  $15-25
                </span>
                <span className="text-[10px] sm:text-xs text-neutral-300 font-medium uppercase tracking-[0.1em]">
                  CPL
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl sm:text-5xl lg:text-[56px] font-bold text-white tracking-tight leading-none mb-2">
                  263
                </span>
                <span className="text-[10px] sm:text-xs text-neutral-300 font-medium uppercase tracking-[0.1em]">
                  Webinar attendees
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl sm:text-5xl lg:text-[56px] font-bold text-white tracking-tight leading-none mb-2">
                  11.11X
                </span>
                <span className="text-[10px] sm:text-xs text-neutral-300 font-medium uppercase tracking-[0.1em]">
                  ROAS for Crash Course
                </span>
              </div>
            </div>

            {/* Bottom: Author Signature & Navigation Arrows */}
            <div className="relative z-10 flex items-end justify-between pt-6 border-t border-white/10">
              <div>
                <div className="text-xs sm:text-sm font-bold text-white tracking-[0.15em] uppercase font-['DM_Sans']">
                  — BERNICE TAY
                </div>
                <div className="text-[11px] sm:text-xs text-neutral-300 font-medium mt-1 tracking-wide">
                  Bright Culture
                </div>
              </div>

              {/* Slider Controls */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                  aria-label="Previous testimonial"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
                  aria-label="Next testimonial"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
