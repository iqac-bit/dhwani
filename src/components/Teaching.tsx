import React from 'react';
import { BookOpen, GraduationCap, Users, Lightbulb, Compass, Award, CheckCircle } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

export const Teaching: React.FC = () => {
  const { courses, pedagogyPillars } = PORTFOLIO_DATA;

  return (
    <section id="teaching" className="py-20 lg:py-28 bg-white text-[#1B2A4A] relative border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1B2A4A]/5 border border-[#C9A24B]/30 text-[#1B2A4A] text-xs font-semibold uppercase tracking-wider mb-3">
            Pedagogy & Curriculum
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1B2A4A] tracking-tight">
            Teaching & Academic Contribution
          </h2>
          <div className="gold-divider mx-auto mt-4" />
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-sans">
            Over six years of collegiate physics education, nurturing deep theoretical rigor, problem-solving intuition, and research enthusiasm.
          </p>
        </div>

        {/* Pedagogical Philosophy Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pedagogyPillars.map((pillar, idx) => (
            <div
              key={pillar.title}
              className="bg-[#F8F9FA] p-6 rounded-xl border border-slate-200 hover:border-[#C9A24B] transition-all group"
            >
              <div className="w-10 h-10 rounded-lg bg-white shadow-xs border border-slate-200 flex items-center justify-center text-[#C9A24B] mb-4 group-hover:bg-[#1B2A4A] group-hover:text-[#E0C074] transition-colors">
                <Lightbulb className="w-5 h-5" />
              </div>
              <h4 className="font-serif font-bold text-base text-[#1B2A4A] mb-2">
                {pillar.title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

        {/* Undergraduate Physics Course Cards */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-200">
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#1B2A4A] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#C9A24B]" />
              <span>Core Undergraduate Physics Modules</span>
            </h3>
            <span className="text-xs font-mono text-slate-500 hidden sm:inline-block">
              B.Sc. / B.Tech / B.Sc.-B.Ed Curriculum
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div
                key={course.id}
                id={`course-card-${course.id}`}
                className="bg-[#F8F9FA] rounded-xl p-6 border border-slate-200/90 hover:border-[#C9A24B] hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs font-bold text-[#A78233] bg-[#C9A24B]/10 px-2 py-0.5 rounded border border-[#C9A24B]/20">
                      {course.code}
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium">
                      {course.level}
                    </span>
                  </div>

                  <h4 className="font-serif font-bold text-lg text-[#1B2A4A] mb-2 leading-snug">
                    {course.title}
                  </h4>

                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed mb-4">
                    {course.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-200 flex flex-wrap gap-1.5">
                  {course.topics.map((topic) => (
                    <span
                      key={topic}
                      className="text-[10px] font-sans px-2 py-0.5 rounded bg-white text-slate-700 border border-slate-200"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Required Mandatory Illustrative Curriculum Note */}
        <div className="mt-8 p-4 rounded-xl bg-amber-50/70 border border-amber-200/70 text-center">
          <p className="text-xs sm:text-sm text-amber-900 font-sans italic">
            * Course list is illustrative — to be updated with exact curriculum.
          </p>
        </div>

        {/* Textbook Integration Callout */}
        <div className="mt-10 bg-[#1B2A4A] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs uppercase tracking-wider text-[#E0C074] font-semibold font-mono">
              Prescribed Textbook Reference
            </span>
            <h4 className="text-xl font-serif font-bold text-white">
              Mathematical Physics and Special Theory of Relativity
            </h4>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl font-sans">
              Author: Dhwani Gangal • First Edition 2025 • Published by Thakur Publication for Integrated Degree Curricula.
            </p>
          </div>
          <a
            href="#publications"
            className="shrink-0 px-4 py-2.5 rounded-lg bg-[#C9A24B] hover:bg-[#E0C074] text-[#121D34] font-semibold text-xs transition-all shadow"
          >
            View Book Details
          </a>
        </div>

      </div>
    </section>
  );
};
