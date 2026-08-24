import React from 'react';
import { Trophy, Award, Users, Presentation, ShieldCheck, Calendar, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Achievements: React.FC = () => {
  const { achievements } = PORTFOLIO_DATA;

  const getAchievementIcon = (type: string) => {
    switch (type) {
      case 'award':
        return <Trophy className="w-6 h-6 text-[#C9A24B]" />;
      case 'leadership':
        return <ShieldCheck className="w-6 h-6 text-[#C9A24B]" />;
      case 'event':
        return <Users className="w-6 h-6 text-[#C9A24B]" />;
      case 'conference':
        return <Presentation className="w-6 h-6 text-[#C9A24B]" />;
      default:
        return <Award className="w-6 h-6 text-[#C9A24B]" />;
    }
  };

  return (
    <section id="achievements" className="py-20 lg:py-28 bg-white text-[#1B2A4A] relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1B2A4A]/5 border border-[#C9A24B]/30 text-[#1B2A4A] text-xs font-semibold uppercase tracking-wider mb-3">
            Honors & Leadership
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1B2A4A] tracking-tight">
            Achievements & Recognition
          </h2>
          <div className="gold-divider mx-auto mt-4" />
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-sans">
            Competitive awards, institutional quality leadership, national event coordination, and international conference presentations.
          </p>
        </div>

        {/* Grid of Achievements */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {achievements.map((item, index) => (
            <div
              key={item.id}
              id={`achievement-card-${item.id}`}
              className={`bg-[#F8F9FA] rounded-2xl p-7 border border-slate-200 hover:border-[#C9A24B] hover:shadow-lg transition-all group flex flex-col justify-between ${
                index === 4 ? 'md:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div>
                {/* Header: Icon + Year */}
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-white shadow-xs border border-slate-200 group-hover:bg-[#1B2A4A] group-hover:text-white transition-colors flex items-center justify-center">
                    {getAchievementIcon(item.type)}
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {item.badgeText && (
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#C9A24B]/15 text-[#A78233] border border-[#C9A24B]/30">
                        {item.badgeText}
                      </span>
                    )}
                    <span className="text-xs font-mono font-semibold text-slate-600 bg-white px-2 py-0.5 rounded border border-slate-200">
                      {item.year}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-serif font-bold text-[#1B2A4A] mb-2 leading-snug">
                  {item.title}
                </h3>

                <div className="text-xs font-semibold text-[#A78233] uppercase tracking-wider mb-3">
                  {item.organization}
                </div>

                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>

              {item.type === 'conference' && (
                <div className="mt-5 pt-4 border-t border-slate-200/80 flex flex-wrap gap-2">
                  <span className="text-[11px] font-medium px-2 py-1 rounded bg-white text-[#1B2A4A] border border-slate-200">
                    Cosmology from Home 2025
                  </span>
                  <span className="text-[11px] font-medium px-2 py-1 rounded bg-white text-[#1B2A4A] border border-slate-200">
                    26th DAE BRNS Symposium (BHU 2024)
                  </span>
                  <span className="text-[11px] font-medium px-2 py-1 rounded bg-white text-[#1B2A4A] border border-slate-200">
                    17th PPC 2024 (IIT Hyderabad)
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
