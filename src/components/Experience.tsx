import React from 'react';
import { Briefcase, Building2, MapPin, Calendar, CheckCircle, GraduationCap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Experience: React.FC = () => {
  const { experience } = PORTFOLIO_DATA;

  return (
    <section id="experience" className="py-20 lg:py-28 bg-[#F8F9FA] text-[#1B2A4A] relative">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1B2A4A]/5 border border-[#C9A24B]/30 text-[#1B2A4A] text-xs font-semibold uppercase tracking-wider mb-3">
            Academic Track Record
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1B2A4A] tracking-tight">
            Experience & Career Timeline
          </h2>
          <div className="gold-divider mx-auto mt-4" />
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-sans">
            A progressive history of university teaching, departmental leadership, and doctoral theoretical research in Jaipur.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10 space-y-8 sm:space-y-12 before:absolute before:left-2.5 sm:before:left-4 before:top-3 before:bottom-3 before:w-0.5 before:bg-gradient-to-b before:from-[#C9A24B] before:via-[#C9A24B]/60 before:to-slate-300">
          
          {experience.map((item, index) => {
            const isCurrent = item.period.includes('Present');
            const isPhD = item.role.includes('Ph.D.');

            return (
              <div
                key={item.id}
                id={`timeline-item-${item.id}`}
                className="relative group"
              >
                {/* Timeline Marker Node (Gold Accent) */}
                <div
                  className={`absolute -left-6 sm:-left-10 top-1.5 w-6 sm:w-8 h-6 sm:h-8 rounded-full border-2 sm:border-3 flex items-center justify-center transition-all ${
                    isCurrent
                      ? 'bg-[#C9A24B] border-[#1B2A4A] text-[#1B2A4A] shadow-md ring-4 ring-[#C9A24B]/20 scale-110'
                      : 'bg-white border-[#C9A24B] text-[#C9A24B] group-hover:bg-[#C9A24B] group-hover:text-white'
                  }`}
                >
                  {isPhD ? (
                    <GraduationCap className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                  ) : (
                    <Briefcase className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                  )}
                </div>

                {/* Timeline Card */}
                <div className="bg-white rounded-2xl p-6 sm:p-7 border border-slate-200 shadow-xs hover:shadow-md hover:border-[#C9A24B] transition-all">
                  
                  {/* Top Bar: Role & Period */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg sm:text-xl font-serif font-bold text-[#1B2A4A] leading-snug">
                        {item.role}
                      </h3>
                      <div className="text-sm font-semibold text-[#A78233] flex items-center gap-1.5 mt-0.5">
                        <Building2 className="w-4 h-4 shrink-0" />
                        <span>{item.institution}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {item.status && (
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#C9A24B]/15 text-[#A78233] border border-[#C9A24B]/30">
                          {item.status}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">
                        <Calendar className="w-3 h-3 text-[#C9A24B]" />
                        {item.period}
                      </span>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-4 font-sans">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{item.location}</span>
                  </div>

                  {/* Responsibilities list */}
                  <ul className="space-y-2 pt-2 border-t border-slate-100">
                    {item.responsibilities.map((resp, rIdx) => (
                      <li key={rIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600 font-sans">
                        <CheckCircle className="w-4 h-4 text-[#C9A24B] shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                </div>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};
