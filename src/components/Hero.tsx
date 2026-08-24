import React, { useState } from 'react';
import { Mail, BookOpen, FileText, ArrowDown, ExternalLink, Award, Sparkles, Orbit, Compass, Eye, Layers } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { CosmicCanvas } from './CosmicCanvas';
import DigitalPetalsShader from '@/components/ui/digital-petals-shader';

interface HeroProps {
  onOpenCVModal?: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenCVModal }) => {
  const { personal } = PORTFOLIO_DATA;
  const [activeVisualizer, setActiveVisualizer] = useState<'petals' | 'cosmic'>('petals');

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const navHeight = 72;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - navHeight;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center justify-center bg-[#1B2A4A] overflow-hidden pt-28 pb-16 lg:py-32"
    >
      {/* Dynamic Background: Either Digital Petals Shader or Cosmic Particle Canvas */}
      {activeVisualizer === 'petals' ? (
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-40">
          <DigitalPetalsShader
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
            }}
          />
        </div>
      ) : (
        <CosmicCanvas />
      )}

      {/* Subtle Radial Glow in Background */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C9A24B]/10 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-[#253963]/40 rounded-full blur-[100px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Visualizer Mode Switcher Pill */}
        <div className="flex justify-end mb-4">
          <div className="inline-flex items-center gap-1 p-1 bg-black/40 backdrop-blur-md rounded-full border border-white/15 text-xs text-slate-300 shadow-lg">
            <span className="px-2.5 text-[11px] font-medium text-slate-400 flex items-center gap-1">
              <Layers className="w-3 h-3 text-[#C9A24B]" />
              Interactive Background:
            </span>
            <button
              id="hero-toggle-petals-btn"
              onClick={() => setActiveVisualizer('petals')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                activeVisualizer === 'petals'
                  ? 'bg-[#C9A24B] text-[#121D34] font-bold shadow-xs'
                  : 'hover:text-white hover:bg-white/10'
              }`}
            >
              Digital Petals (WebGL)
            </button>
            <button
              id="hero-toggle-cosmic-btn"
              onClick={() => setActiveVisualizer('cosmic')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                activeVisualizer === 'cosmic'
                  ? 'bg-[#C9A24B] text-[#121D34] font-bold shadow-xs'
                  : 'hover:text-white hover:bg-white/10'
              }`}
            >
              Quantum Orbits
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Academic Credentials & Hero Text */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Top Academic Tag / Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C9A24B]/15 border border-[#C9A24B]/30 text-[#E0C074] text-xs sm:text-sm font-medium tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A24B]" />
              <span>Theoretical Cosmology & Quantum States in Early Universe</span>
            </div>

            {/* Main Name Heading */}
            <div>
              <h1
                id="hero-academic-name"
                className="text-4xl sm:text-5xl lg:text-6xl font-serif text-white font-bold tracking-tight leading-tight"
              >
                {personal.name}
              </h1>
              
              <div className="mt-2 text-sm sm:text-base font-sans font-medium text-[#C9A24B] tracking-wider uppercase">
                {personal.degrees}
              </div>
            </div>

            {/* Designation & Institutional Affiliation */}
            <div className="space-y-1 text-slate-200">
              <p className="text-lg sm:text-xl font-medium text-slate-100">
                {personal.designation}, <span className="text-[#E0C074]">{personal.department}</span>
              </p>
              <p className="text-sm sm:text-base text-slate-300 font-sans">
                {personal.institution}, Jaipur, India
              </p>
            </div>

            {/* Tagline */}
            <div className="relative py-3 pl-4 border-l-2 border-[#C9A24B]/60 text-left my-4">
              <p className="text-base sm:text-lg italic font-serif text-slate-200 text-opacity-95 leading-relaxed">
                "{personal.tagline}"
              </p>
            </div>

            {/* Quick Metadata Highlights */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start pt-1">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-slate-300">
                <Award className="w-3 h-3 text-[#C9A24B]" />
                Ph.D. (Thesis Submitted, MNIT Jaipur)
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-slate-300">
                <Orbit className="w-3 h-3 text-[#C9A24B]" />
                GATE Qualified (Physics)
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-slate-300">
                <BookOpen className="w-3 h-3 text-[#C9A24B]" />
                8 Papers • 1 Textbook
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/5 border border-white/10 text-xs text-slate-300">
                <Compass className="w-3 h-3 text-[#C9A24B]" />
                6+ Years Teaching
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3.5 justify-center lg:justify-start pt-4">
              <a
                id="hero-get-in-touch-btn"
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#C9A24B] hover:bg-[#E0C074] text-[#121D34] font-semibold text-sm transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
              >
                <Mail className="w-4 h-4" />
                <span>Get in Touch</span>
              </a>

              <a
                id="hero-publications-btn"
                href="#publications"
                onClick={(e) => scrollToSection(e, 'publications')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-[#C9A24B]/50 hover:border-[#C9A24B] bg-[#1B2A4A]/60 hover:bg-[#C9A24B]/10 text-white font-medium text-sm transition-all"
              >
                <BookOpen className="w-4 h-4 text-[#C9A24B]" />
                <span>View Publications</span>
              </a>

              {onOpenCVModal && (
                <button
                  id="hero-cv-btn"
                  onClick={onOpenCVModal}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-white/10 hover:bg-white/15 text-slate-100 text-sm font-medium border border-white/10 transition-all"
                >
                  <FileText className="w-4 h-4 text-[#E0C074]" />
                  <span>Curriculum Vitae</span>
                </button>
              )}
            </div>

            {/* Quick Identifier & Links */}
            <div className="pt-2 flex items-center justify-center lg:justify-start gap-4 text-xs text-slate-400">
              <a
                id="hero-orcid-link"
                href={personal.orcidUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#C9A24B] transition-colors"
              >
                <span className="font-mono text-[#C9A24B]">ORCID:</span> {personal.orcid}
                <ExternalLink className="w-3 h-3 ml-0.5" />
              </a>
              <span className="text-slate-600">•</span>
              <span className="text-slate-300 font-sans">Jaipur, Rajasthan, India</span>
            </div>
          </div>

          {/* Right Column: User Uploaded Portrait Photo with Academic Gold Framing */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group max-w-sm sm:max-w-md w-full">
              
              {/* Outer Golden Glow & Academic Framing */}
              <div className="absolute -inset-1.5 bg-gradient-to-tr from-[#C9A24B] via-[#E0C074] to-[#1B2A4A] rounded-2xl blur-sm opacity-60 group-hover:opacity-85 transition-opacity" />
              
              {/* Decorative Corner Filigree Marks */}
              <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-[#C9A24B] z-20" />
              <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-[#C9A24B] z-20" />

              {/* Photo Container Card */}
              <div className="relative rounded-xl overflow-hidden bg-[#121D34] border border-[#C9A24B]/40 shadow-2xl">
                
                {/* Photo Element */}
                <div className="aspect-[3/4] w-full overflow-hidden bg-slate-900 relative">
                  <img
                    id="faculty-portrait-image"
                    src={personal.photoUrl || personal.photoDirectUrl}
                    alt="Dhwani Gangal, Assistant Professor of Physics"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                    loading="eager"
                    onError={(e) => {
                      const target = e.currentTarget;
                      if (personal.photoDirectUrl && target.src !== personal.photoDirectUrl) {
                        target.src = personal.photoDirectUrl;
                      }
                    }}
                  />
                  
                  {/* Subtle Gradient Overlay at the bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#121D34] via-[#121D34]/60 to-transparent" />
                </div>

                {/* Bottom Overlay Info Banner */}
                <div className="p-4 sm:p-5 bg-[#121D34] border-t border-[#C9A24B]/30 relative z-10 text-left">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-serif font-bold text-white text-base sm:text-lg">
                        Dhwani Gangal
                      </h3>
                      <p className="text-xs text-[#E0C074] font-medium">
                        Theoretical Cosmologist & Educator
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="inline-block px-2.5 py-1 rounded bg-[#C9A24B]/20 text-[#E0C074] font-mono text-[11px] font-semibold border border-[#C9A24B]/30">
                        PIET Jaipur
                      </span>
                    </div>
                  </div>
                  <div className="mt-2.5 pt-2.5 border-t border-slate-700/60 flex items-center justify-between text-xs text-slate-300">
                    <span className="truncate pr-2">Thesis: Quantum States in FRW Universe</span>
                    <span className="text-[#C9A24B] font-semibold shrink-0">MNIT Jaipur</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom Section Down Indicator */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-slate-400 hover:text-[#C9A24B] transition-colors hidden md:block">
        <a
          href="#about"
          onClick={(e) => scrollToSection(e, 'about')}
          className="flex flex-col items-center gap-1 text-xs"
          aria-label="Scroll to About Section"
        >
          <span className="text-[11px] tracking-wider uppercase text-slate-400">Discover</span>
          <ArrowDown className="w-4 h-4 animate-bounce text-[#C9A24B]" />
        </a>
      </div>
    </section>
  );
};
