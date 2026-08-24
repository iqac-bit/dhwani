import React from 'react';
import { Sparkles, Atom, Orbit, Activity, Compass, ArrowRight, Layers, Binary } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const ResearchInterests: React.FC = () => {
  const { researchInterests } = PORTFOLIO_DATA;

  // Icon mapping
  const getIcon = (id: string) => {
    switch (id) {
      case 'early-universe':
        return <Sparkles className="w-6 h-6 text-[#C9A24B]" />;
      case 'quantum-optics':
        return <Atom className="w-6 h-6 text-[#C9A24B]" />;
      case 'inflationary-cosmology':
        return <Orbit className="w-6 h-6 text-[#C9A24B]" />;
      case 'perturbation-theory':
        return <Activity className="w-6 h-6 text-[#C9A24B]" />;
      case 'qft-curved-spacetime':
        return <Compass className="w-6 h-6 text-[#C9A24B]" />;
      default:
        return <Layers className="w-6 h-6 text-[#C9A24B]" />;
    }
  };

  return (
    <section id="research" className="py-20 lg:py-28 bg-white text-[#1B2A4A] relative border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1B2A4A]/5 border border-[#C9A24B]/30 text-[#1B2A4A] text-xs font-semibold uppercase tracking-wider mb-3">
            Theoretical Domains
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1B2A4A] tracking-tight">
            Research Interests & Focus Areas
          </h2>
          <div className="gold-divider mx-auto mt-4" />
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-sans">
            Investigating non-classical quantum state dynamics, cosmological inflation, and perturbation signatures in expanding spacetimes.
          </p>
        </div>

        {/* 5 Focus Areas Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {researchInterests.map((interest, index) => {
            return (
              <div
                key={interest.id}
                id={`research-card-${interest.id}`}
                className={`group relative bg-[#F8F9FA] rounded-2xl p-7 sm:p-8 border border-slate-200 transition-all duration-300 hover:border-[#C9A24B] hover:shadow-xl hover:-translate-y-1 ${
                  index === 0 ? 'lg:col-span-2' : ''
                }`}
              >
                {/* Accent Top Border on Hover */}
                <div className="absolute top-0 left-8 right-8 h-1 bg-[#C9A24B] rounded-t opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="flex items-start justify-between mb-5">
                  <div className="w-13 h-13 rounded-xl bg-white p-3 shadow-xs border border-slate-200 group-hover:border-[#C9A24B]/60 group-hover:bg-[#1B2A4A] group-hover:text-white transition-all flex items-center justify-center">
                    {getIcon(interest.id)}
                  </div>
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#1B2A4A]/5 text-[#1B2A4A] border border-slate-200/80">
                    {interest.tag}
                  </span>
                </div>

                <h3 className="text-xl font-serif font-bold text-[#1B2A4A] mb-3 group-hover:text-[#1B2A4A] transition-colors leading-snug">
                  {interest.title}
                </h3>

                <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans mb-4">
                  {interest.summary}
                </p>

                {/* Additional Physics Insight Tag */}
                <div className="pt-4 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono text-[12px] text-[#A78233] font-medium">
                    {interest.id === 'early-universe' && 'FRW Metric • Singularity Analytics'}
                    {interest.id === 'quantum-optics' && 'Squeezed & Coherent States • Inflaton'}
                    {interest.id === 'inflationary-cosmology' && 'Hilltop Potentials • Reheating Bounds'}
                    {interest.id === 'perturbation-theory' && 'Primordial Power Spectra • CMB'}
                    {interest.id === 'qft-curved-spacetime' && "Mandel's Q Parameter • Particle Creation"}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C9A24B] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Theoretical Framework Banner */}
        <div className="mt-12 bg-gradient-to-r from-[#1B2A4A] via-[#253963] to-[#1B2A4A] text-white rounded-2xl p-6 sm:p-8 shadow-md border border-[#C9A24B]/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="font-serif font-bold text-lg text-[#E0C074]">
              Core Theoretical Formulation
            </h4>
            <p className="text-sm text-slate-200 max-w-2xl font-sans">
              Applying non-classical quantum state operators and super-Poissonian statistics to analyze primordial scalar fluctuations in oscillating cosmological geometries.
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-3">
            <a
              href="#publications"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C9A24B] text-[#121D34] font-semibold text-xs hover:bg-[#E0C074] transition-all shadow"
            >
              <span>Explore Research Papers</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
