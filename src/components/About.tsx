import React from 'react';
import { GraduationCap, Award, BookOpen, Compass, UserCheck, CheckCircle2, FileCode } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const About: React.FC = () => {
  const { personal, aboutNarrative } = PORTFOLIO_DATA;

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#F8F9FA] text-[#1B2A4A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1B2A4A]/5 border border-[#C9A24B]/30 text-[#1B2A4A] text-xs font-semibold uppercase tracking-wider mb-3">
            Academic Background
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1B2A4A] tracking-tight">
            About Dhwani Gangal
          </h2>
          <div className="gold-divider mx-auto mt-4" />
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-sans">
            Theoretical physicist bridging quantum optical state formalisms with early cosmos evolution and physics education.
          </p>
        </div>

        {/* Two-Column Grid: Narrative and Academic Credentials Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white p-7 sm:p-9 rounded-2xl shadow-sm border border-slate-200/80 space-y-5">
              <h3 className="text-2xl font-serif font-bold text-[#1B2A4A] flex items-center gap-3">
                <span>Academic Journey & Research Vision</span>
              </h3>
              
              <div className="space-y-4 text-slate-700 leading-relaxed font-sans text-base sm:text-[17px]">
                <p>
                  <strong>Dhwani Gangal</strong> is a theoretical physicist specializing in cosmology, with a Ph.D. in Science (thesis submitted) from <strong>Malaviya National Institute of Technology (MNIT), Jaipur</strong>, focused on <em>"Some Studies on Quantum States in Oscillating FRW Universe"</em> under the supervision of <strong>Dr. K. Venkataratnam Kamma</strong>. She holds an M.Sc. in Physics from the <strong>University of Rajasthan</strong> and is <strong>GATE-qualified</strong> in Physics.
                </p>
                <p>
                  Her research explores the fertile intersection of <strong>quantum optics and cosmology</strong> — investigating how non-classical quantum states (squeezed states, coherent states, and displaced number states) behave in the early universe, oscillating spacetime metrics, and during cosmic inflation. Through analytical tools like cosmological Mandel’s Q parameter, she probes the super-Poissonian quantum nature of primordial inflaton fields and their density perturbations.
                </p>
                <p>
                  Alongside active theoretical research, Dhwani is an experienced physics educator with <strong>over 6 years of undergraduate teaching experience</strong> across multiple collegiate institutions in Jaipur. She is the author of a comprehensive textbook on <em>Mathematical Physics and Special Theory of Relativity</em> (Thakur Publication, 2025). Her work is driven by a dual passion for uncovering fundamental cosmological mysteries while mentoring and empowering the next generation of physicists.
                </p>
              </div>

              {/* Core Strengths Checklist */}
              <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#C9A24B] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-slate-800">
                    FRW Quantum State Analytics
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#C9A24B] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-slate-800">
                    Inflationary Perturbation Theory
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#C9A24B] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-slate-800">
                    Published Physics Textbook Author
                  </span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#C9A24B] shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-slate-800">
                    6+ Years Physics Pedagogy
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Faculty Dossier & Institutional Profile Card */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Main Institutional Profile Box */}
            <div className="bg-[#1B2A4A] text-white p-7 sm:p-8 rounded-2xl shadow-md border-t-4 border-[#C9A24B] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C9A24B]/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-700">
                <div className="p-2.5 rounded-lg bg-[#C9A24B]/20 text-[#C9A24B]">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-xl text-white">
                    Academic Credentials
                  </h3>
                  <p className="text-xs text-[#E0C074]">
                    Faculty & Research Profile
                  </p>
                </div>
              </div>

              <div className="space-y-4 text-sm font-sans">
                
                {/* Doctoral Information */}
                <div className="space-y-1">
                  <div className="text-xs text-[#C9A24B] uppercase tracking-wider font-semibold">
                    Doctor of Philosophy (Ph.D.)
                  </div>
                  <div className="font-medium text-slate-100">
                    Thesis Submitted (2021 – Present)
                  </div>
                  <div className="text-slate-300 text-xs">
                    Malaviya National Institute of Technology (MNIT), Jaipur
                  </div>
                  <div className="text-xs text-slate-300 bg-white/5 p-2 rounded mt-1 border border-white/5">
                    <span className="text-slate-400">Thesis:</span> <em>"Some Studies on Quantum States in Oscillating FRW Universe"</em>
                  </div>
                  <div className="text-xs text-slate-300">
                    <span className="text-slate-400">Supervisor:</span> <strong>Dr. K. Venkataratnam Kamma</strong>
                  </div>
                </div>

                {/* Master's Information */}
                <div className="pt-3 border-t border-slate-700/60 space-y-1">
                  <div className="text-xs text-[#C9A24B] uppercase tracking-wider font-semibold">
                    Master of Science (M.Sc.)
                  </div>
                  <div className="font-medium text-slate-100">
                    Physics
                  </div>
                  <div className="text-slate-300 text-xs">
                    University of Rajasthan, Jaipur
                  </div>
                </div>

                {/* National Examination */}
                <div className="pt-3 border-t border-slate-700/60 space-y-1">
                  <div className="text-xs text-[#C9A24B] uppercase tracking-wider font-semibold">
                    National Qualifying Examination
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[#C9A24B]/20 text-[#E0C074] text-xs font-semibold border border-[#C9A24B]/30">
                      GATE Qualified
                    </span>
                    <span className="text-xs text-slate-200">Graduate Aptitude Test in Engineering (Physics)</span>
                  </div>
                </div>

                {/* Current Institutional Appointment */}
                <div className="pt-3 border-t border-slate-700/60 space-y-1">
                  <div className="text-xs text-[#C9A24B] uppercase tracking-wider font-semibold">
                    Current Appointment
                  </div>
                  <div className="font-medium text-slate-100">
                    Assistant Professor, Department of Physics
                  </div>
                  <div className="text-xs text-slate-300">
                    Poornima Institute of Engineering & Technology, Jaipur
                  </div>
                </div>

              </div>
            </div>

            {/* Publication Metric Badge */}
            <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#C9A24B]/15 flex items-center justify-center text-[#1B2A4A]">
                  <BookOpen className="w-5 h-5 text-[#C9A24B]" />
                </div>
                <div>
                  <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                    Authored Textbook
                  </div>
                  <div className="text-sm font-semibold text-[#1B2A4A] line-clamp-1">
                    Mathematical Physics & Special Relativity
                  </div>
                </div>
              </div>
              <span className="text-xs font-mono font-bold px-2 py-1 rounded bg-slate-100 text-slate-700">
                2025
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
