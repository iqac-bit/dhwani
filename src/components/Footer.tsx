import React from 'react';
import { ArrowUp, Mail, ExternalLink, Sparkles, Heart } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer id="portfolio-footer" className="bg-[#121D34] text-slate-400 border-t border-[#C9A24B]/20 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          
          {/* Col 1: Bio / Academic Branding */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full border border-[#C9A24B] bg-[#1B2A4A] flex items-center justify-center text-[#C9A24B] font-serif font-bold text-sm">
                DH
              </div>
              <div className="font-serif font-bold text-white text-lg tracking-wide">
                Dhwani Gangal
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-md font-sans leading-relaxed">
              Assistant Professor, Department of Physics, Poornima Institute of Engineering & Technology, Jaipur. Theoretical physicist unraveling quantum states in oscillating FRW cosmologies and early universe inflationary models.
            </p>
          </div>

          {/* Col 2: Quick Links */}
          <div className="md:col-span-3 space-y-2">
            <div className="text-xs uppercase tracking-wider text-[#C9A24B] font-semibold">
              Quick Navigation
            </div>
            <ul className="space-y-1.5 text-xs text-slate-300">
              <li>
                <a href="#about" className="hover:text-[#C9A24B] transition-colors">Academic Profile</a>
              </li>
              <li>
                <a href="#research" className="hover:text-[#C9A24B] transition-colors">Research Interests</a>
              </li>
              <li>
                <a href="#publications" className="hover:text-[#C9A24B] transition-colors">Publications & Textbooks</a>
              </li>
              <li>
                <a href="#teaching" className="hover:text-[#C9A24B] transition-colors">Teaching Curriculum</a>
              </li>
              <li>
                <a href="#lectures" className="hover:text-[#C9A24B] transition-colors">Lectures & Talks</a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[#C9A24B] transition-colors">Experience Timeline</a>
              </li>
            </ul>
          </div>

          {/* Col 3: Research IDs & Back to Top */}
          <div className="md:col-span-3 space-y-3 flex flex-col justify-between">
            <div className="space-y-1.5">
              <div className="text-xs uppercase tracking-wider text-[#C9A24B] font-semibold">
                Verified Records
              </div>
              <a
                href={PORTFOLIO_DATA.personal.orcidUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-slate-300 hover:text-[#C9A24B] transition-colors"
              >
                <span className="font-mono text-emerald-400 font-bold">iD</span>
                <span>ORCID: {PORTFOLIO_DATA.personal.orcid}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <div className="text-xs text-slate-400">
                MNIT Jaipur • Poornima Institute
              </div>
            </div>

            <div>
              <button
                id="footer-back-to-top-btn"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#1B2A4A] hover:bg-[#C9A24B] hover:text-[#121D34] text-slate-200 text-xs font-medium border border-slate-700 hover:border-[#C9A24B] transition-all"
              >
                <ArrowUp className="w-3.5 h-3.5" />
                <span>Back to top</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Timestamp */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-sans">
          <div>
            © 2026 Dhwani Gangal. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            <span>Department of Physics, PIET Jaipur</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
