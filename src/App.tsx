/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  Compass,
  ArrowUpRight,
  Menu,
  X,
  Sparkles,
  Check,
  Send,
  MapPin,
  Heart
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { IndustrialSection } from './components/IndustrialSection';
import { KineticStudioSection } from './components/KineticStudioSection';
import { TestimonialSection } from './components/TestimonialSection';
import { QuadCardsSection } from './components/QuadCardsSection';
import { ScrollAnimation } from './components/ScrollAnimation';

export default function App() {
  const [activeNav, setActiveNav] = useState('Home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    dates: '',
    message: '',
  });

  const navItems = ['Home', 'Destinations', 'Experiences', 'Journeys', 'Plan Trip'];

  const handleNavClick = (item: string) => {
    setActiveNav(item);
    if (item === 'Plan Trip') {
      setIsContactModalOpen(true);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setIsContactModalOpen(false);
      setFormData({ name: '', email: '', dates: '', message: '' });
    }, 2000);
  };

  return (
    <div className="min-h-[400vh] w-full bg-transparent flex flex-col items-center relative">
      <ScrollAnimation />
      {/* 900px Height Banner Section (No scroll on first fold, fits cleanly) */}
      <div
        id="paris-banner-container"
        className="relative min-h-[900px] w-full max-w-[1440px] bg-transparent text-white font-['DM_Sans',sans-serif] flex flex-col justify-between overflow-hidden select-none px-6 sm:px-10 lg:px-16 pt-8 pb-10"
      >
        {/* Subtle Ambient Radial Glow on deep black canvas */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[450px] bg-white/[0.025] rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-amber-500/[0.02] rounded-full blur-3xl" />
        </div>

        {/* ============================================================ */}
        {/* 1. HEADER / NAVIGATION BAR (SINGLE LINE CENTERED PILL)       */}
        {/* ============================================================ */}
        <header
          id="banner-header"
          className="relative z-30 w-full flex items-center justify-between"
        >
          {/* Left: Brand Logo (Single line, fixed width balance) */}
          <div id="brand-logo" className="w-36 flex items-center shrink-0">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                setActiveNav('Home');
              }}
              className="group flex items-center gap-1.5 focus:outline-none"
            >
              <span className="text-xl sm:text-2xl font-bold tracking-wider text-white transition-opacity group-hover:opacity-90 whitespace-nowrap">
                PARIS
              </span>
            </a>
          </div>

          {/* Center: Single-line Strictly Centered Floating Capsule Navigation Pill */}
          <div className="flex-1 flex justify-center px-2">
            <nav
              id="center-nav-capsule"
              aria-label="Main Navigation"
              className="hidden md:inline-flex items-center flex-nowrap whitespace-nowrap bg-white/[0.08] backdrop-blur-2xl border border-white/15 rounded-full p-1 shadow-lg"
            >
              {navItems.map((item) => {
                const isActive = activeNav === item;
                return (
                  <button
                    key={item}
                    id={`nav-item-${item.toLowerCase().replace(/\s+/g, '-')}`}
                    type="button"
                    onClick={() => handleNavClick(item)}
                    className={`relative whitespace-nowrap px-4 lg:px-5 py-1.5 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-white text-black shadow-sm font-semibold'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Right: Open Menu button (Single line shrink-0) */}
          <div id="header-right-actions" className="w-36 flex items-center justify-end shrink-0">
            <button
              id="open-menu-button"
              type="button"
              onClick={() => setIsMenuOpen(true)}
              className="flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full border border-white/20 bg-white/[0.08] hover:bg-white/[0.14] active:bg-white/20 text-white text-sm font-medium transition-all duration-150 backdrop-blur-2xl cursor-pointer shadow-sm whitespace-nowrap"
            >
              <span className="hidden sm:inline">Open menu</span>
              <Menu className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </header>

        {/* ============================================================ */}
        {/* 2. HERO MAIN CONTENT (INCREASED TOP GAP, SHIFTED SLIGHTLY DOWN)*/}
        {/* ============================================================ */}
        <main
          id="banner-hero-main"
          className="relative z-20 flex flex-col items-center justify-center text-center max-w-4xl mx-auto w-full pt-8 pb-4 mt-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            {/* Main Headline (54px, font-medium) */}
            <h1
              id="hero-main-title"
              className="text-3xl sm:text-4xl md:text-[54px] font-medium tracking-tight text-white leading-[1.14] max-w-3xl text-center"
            >
              Paris,<br />
              The Way It’s Meant<br />
              to Be Experienced.
            </h1>

            {/* Subtext (regular font weight, elegant sizing) */}
            <p
              id="hero-subtitle"
              className="mt-4 sm:mt-4.5 text-sm sm:text-[16px] text-neutral-300 font-normal max-w-xl text-center leading-relaxed tracking-normal"
            >
              From the glow of the Eiffel Tower to hidden cafés along cobblestone streets, experience Paris through thoughtfully designed journeys made for unforgettable moments.
            </p>

            {/* CTA Button: Explore Paris · Plan Your Trip with Blue Arrow Badge */}
            <div className="mt-5 sm:mt-6">
              <button
                id="cta-explore-paris"
                type="button"
                onClick={() => setIsContactModalOpen(true)}
                className="group bg-white text-black font-medium pl-5 pr-1.5 py-1.5 rounded-full inline-flex items-center gap-3 shadow-xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] hover:bg-neutral-100 cursor-pointer"
              >
                <span className="text-sm font-semibold tracking-tight text-black whitespace-nowrap">
                  Explore Paris · Plan Your Trip
                </span>
                <div className="w-7 h-7 rounded-full bg-[#0066FF] flex items-center justify-center text-white transition-transform duration-200 group-hover:scale-105 shadow-sm shrink-0">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </div>
              </button>
            </div>
          </motion.div>
        </main>

        {/* ============================================================ */}
        {/* 3. BOTTOM FLOATING INFORMATION CARDS (TRANSPARENT BLUR)      */}
        {/* ============================================================ */}
        <footer
          id="banner-bottom-cards-section"
          className="relative z-20 w-full pt-2"
        >
          <div className="w-full flex flex-col md:flex-row items-stretch md:items-end justify-between gap-5">
            {/* Bottom Left Card: Experience Paris in Style */}
            <motion.div
              id="card-experience-paris"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="w-full md:w-[320px] max-w-[320px] bg-white/[0.08] backdrop-blur-2xl border border-white/15 rounded-2xl p-5 shadow-2xl hover:border-white/25 hover:bg-white/[0.12] transition-all duration-300"
            >
              {/* Compass / Journey icon badge */}
              <div
                id="experience-icon-badge"
                className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-md mb-3"
              >
                <Compass className="w-4 h-4 text-[#0066FF] stroke-[2.2]" />
              </div>

              <h2
                id="experience-title"
                className="text-base sm:text-lg font-semibold text-white tracking-tight mb-2"
              >
                Experience Paris in Style
              </h2>

              <p
                id="experience-desc"
                className="text-xs sm:text-[13px] text-neutral-300 leading-relaxed font-normal"
              >
                Iconic landmarks, romantic evenings, and unforgettable Parisian moments—all in one beautifully planned journey.
              </p>
            </motion.div>

            {/* Bottom Right Card: Your Dream Paris Getaway */}
            <motion.div
              id="card-dream-paris"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="w-full md:w-[320px] max-w-[320px] bg-white/[0.08] backdrop-blur-2xl border border-white/15 rounded-2xl p-5 shadow-2xl hover:border-white/25 hover:bg-white/[0.12] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* MapPin / Getaway icon badge */}
                <div
                  id="dream-icon-badge"
                  className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-md mb-3"
                >
                  <MapPin className="w-4 h-4 text-[#0066FF] stroke-[2.2]" />
                </div>

                <h2
                  id="dream-title"
                  className="text-base sm:text-lg font-semibold text-white tracking-tight mb-2"
                >
                  Your Dream Paris Getaway
                </h2>

                <p
                  id="dream-desc"
                  className="text-xs sm:text-[13px] text-neutral-300 leading-relaxed font-normal"
                >
                  From the Eiffel Tower to charming hidden streets, discover a Paris experience tailored entirely to you.
                </p>
              </div>
            </motion.div>
          </div>
        </footer>

        {/* ============================================================ */}
        {/* 4. MODALS & SLIDE-OVER PANELS                                */}
        {/* ============================================================ */}

        {/* Full-Screen / Drawer Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex flex-col p-6 sm:p-10 justify-between"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold tracking-wider text-white">PARIS</span>
                <button
                  id="close-menu-button"
                  type="button"
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col gap-5 my-auto max-w-sm mx-auto w-full text-center">
                {navItems.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      handleNavClick(item);
                      setIsMenuOpen(false);
                    }}
                    className={`text-2xl font-medium py-3 px-6 rounded-2xl transition-colors cursor-pointer ${
                      activeNav === item
                        ? 'bg-white text-black font-semibold'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-white/10 text-xs text-neutral-400">
                <span>© {new Date().getFullYear()} Paris Journeys</span>
                <span>Bespoke Travel Experience</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Plan Your Trip Consultation Modal */}
        <AnimatePresence>
          {isContactModalOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsContactModalOpen(false)}
                className="absolute inset-0 bg-black/80 backdrop-blur-md"
              />

              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-lg bg-neutral-950 border border-white/20 rounded-3xl p-6 sm:p-8 shadow-2xl z-10"
              >
                <button
                  type="button"
                  onClick={() => setIsContactModalOpen(false)}
                  className="absolute top-5 right-5 p-2 rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="mb-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium mb-3">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Curated Paris Itinerary</span>
                  </div>
                  <h3 className="text-2xl font-semibold text-white tracking-tight">
                    Explore Paris · Plan Your Trip
                  </h3>
                  <p className="text-sm text-neutral-400 mt-1">
                    Tell us what you desire, and our local concierges will curate an unforgettable Parisian getaway.
                  </p>
                </div>

                {formSubmitted ? (
                  <div className="py-12 flex flex-col items-center justify-center text-center">
                    <div className="w-12 h-12 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center mb-3">
                      <Check className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-medium text-white">Merci beaucoup!</h4>
                    <p className="text-sm text-neutral-400 mt-1 max-w-xs">
                      Our Parisian travel designers will create your custom journey and reach out shortly.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                        Full Name
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Julian Vance"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/40"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="julian@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/40"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                        Preferred Travel Dates or Season
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Spring in Paris / October 2026"
                        value={formData.dates}
                        onChange={(e) => setFormData({ ...formData, dates: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/40"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-neutral-300 mb-1.5">
                        Special Requests or Interests
                      </label>
                      <textarea
                        rows={3}
                        placeholder="E.g. Michelin dining, private Louvre tour, boutique hotel in Le Marais..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-white/40 focus:ring-1 focus:ring-white/40 resize-none"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full py-3 rounded-xl bg-white text-black font-semibold text-sm hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                      >
                        <span>Start Planning</span>
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* ============================================================ */}
      {/* SECOND SECTION: INDUSTRIAL & COMMERCIAL ARCHITECTURE          */}
      {/* ============================================================ */}
      <IndustrialSection />

      {/* ============================================================ */}
      {/* THIRD SECTION: KINETIC STUDIO SMM & FOUR STAGGERED CARDS      */}
      {/* ============================================================ */}
      <KineticStudioSection />

      {/* ============================================================ */}
      {/* FOURTH SECTION: CLIENT TESTIMONIAL & METRICS CASE STUDY       */}
      {/* ============================================================ */}
      <TestimonialSection />

      {/* ============================================================ */}
      {/* FIFTH SECTION: 4 BANNER-STYLE CARDS WITH CENTER RESERVED SPACE */}
      {/* ============================================================ */}
      <QuadCardsSection />
    </div>
  );
}
