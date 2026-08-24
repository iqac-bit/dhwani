import React from 'react';
import { X, Printer, Download, Mail, ExternalLink, GraduationCap, BookOpen, Briefcase, Award } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface AcademicCVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AcademicCVModal: React.FC<AcademicCVModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const { personal, publications, experience, achievements, courses } = PORTFOLIO_DATA;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      id="cv-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="cv-modal-container"
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-200 text-[#1B2A4A] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Control Bar */}
        <div className="bg-[#1B2A4A] text-white px-6 py-4 flex items-center justify-between border-b border-[#C9A24B]/30 shrink-0">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="w-5 h-5 text-[#C9A24B]" />
            <h3 className="font-serif font-bold text-base sm:text-lg text-white">
              Curriculum Vitae — Dhwani Gangal
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#C9A24B] hover:bg-[#E0C074] text-[#121D34] text-xs font-semibold transition-all shadow-xs"
              title="Print CV Document"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close CV Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable CV Body Scrollable */}
        <div className="overflow-y-auto p-6 sm:p-10 font-sans text-slate-800 space-y-8 bg-[#FAFBFD]">
          
          {/* CV Header */}
          <div className="border-b-2 border-[#1B2A4A] pb-6">
            <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#1B2A4A]">
                  {personal.name}
                </h1>
                <p className="text-sm sm:text-base font-semibold text-[#A78233] mt-0.5">
                  {personal.designation}, {personal.department}
                </p>
                <p className="text-xs sm:text-sm text-slate-600">
                  {personal.institution}, Jaipur, Rajasthan, India
                </p>
              </div>

              <div className="text-xs space-y-1 text-slate-600 text-left sm:text-right">
                <div>
                  <span className="font-semibold text-slate-900">Email:</span> {personal.email}
                </div>
                <div>
                  <span className="font-semibold text-slate-900">ORCID:</span> {personal.orcid}
                </div>
                <div>
                  <span className="font-semibold text-slate-900">Specialization:</span> Theoretical Cosmology
                </div>
              </div>
            </div>
          </div>

          {/* Research Profile Summary */}
          <div className="space-y-2">
            <h2 className="text-xs uppercase tracking-wider font-bold text-[#1B2A4A] border-b border-slate-300 pb-1">
              Executive Research Summary
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Physicist specializing in cosmological field theory and quantum optics in curved spacetimes. Doctoral thesis completed on quantum states in oscillating FRW universes at MNIT Jaipur. Author of 1 university textbook and 8 peer-reviewed research publications across theoretical cosmology and applied nanomaterials. Over 6 years of university-level physics teaching experience.
            </p>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs uppercase tracking-wider font-bold text-[#1B2A4A] border-b border-slate-300 pb-1">
              Education & Qualifications
            </h2>
            <div className="space-y-2.5 text-xs sm:text-sm">
              <div className="flex justify-between items-start">
                <div>
                  <div className="font-bold text-slate-900">
                    Doctor of Philosophy (Ph.D.) in Science (Physics) — Thesis Submitted
                  </div>
                  <div className="text-slate-600 text-xs">
                    Malaviya National Institute of Technology (MNIT), Jaipur
                  </div>
                  <div className="text-slate-700 text-xs mt-0.5 italic">
                    Thesis: "Some Studies on Quantum States in Oscillating FRW Universe" (Supervisor: Dr. K. Venkataratnam Kamma)
                  </div>
                </div>
                <span className="font-mono text-xs text-slate-500 font-semibold shrink-0">2021 – Present</span>
              </div>

              <div className="flex justify-between items-start pt-2 border-t border-slate-200">
                <div>
                  <div className="font-bold text-slate-900">Master of Science (M.Sc.) in Physics</div>
                  <div className="text-slate-600 text-xs">University of Rajasthan, Jaipur</div>
                </div>
              </div>

              <div className="flex justify-between items-start pt-2 border-t border-slate-200">
                <div>
                  <div className="font-bold text-slate-900">GATE Qualified (Physics)</div>
                  <div className="text-slate-600 text-xs">Graduate Aptitude Test in Engineering, Govt. of India</div>
                </div>
                <span className="font-mono text-xs text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded">Qualified</span>
              </div>
            </div>
          </div>

          {/* Academic Appointments */}
          <div className="space-y-3">
            <h2 className="text-xs uppercase tracking-wider font-bold text-[#1B2A4A] border-b border-slate-300 pb-1">
              Academic Appointments & Teaching Experience
            </h2>
            <div className="space-y-3 text-xs sm:text-sm">
              {experience.map((exp) => (
                <div key={exp.id} className="flex justify-between items-start">
                  <div>
                    <div className="font-bold text-slate-900">{exp.role}</div>
                    <div className="text-xs text-slate-600">{exp.institution}, {exp.location}</div>
                  </div>
                  <span className="font-mono text-xs text-slate-500 font-medium shrink-0">{exp.period}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Publications */}
          <div className="space-y-3">
            <h2 className="text-xs uppercase tracking-wider font-bold text-[#1B2A4A] border-b border-slate-300 pb-1">
              Authored Textbooks & Peer-Reviewed Publications
            </h2>
            
            <div className="space-y-3 text-xs">
              <div className="bg-amber-50/80 p-3 rounded border border-amber-200">
                <span className="font-bold text-amber-900 uppercase text-[11px] block">Authored Textbook:</span>
                <span className="font-bold text-slate-900">Dhwani Gangal</span> (2025). <em>Mathematical Physics and Special Theory of Relativity</em>. Thakur Publication, Lucknow. ISBN: 978-93-6180-551-6.
              </div>

              <ol className="list-decimal list-inside space-y-2 text-slate-800">
                {publications.filter(p => p.type === 'journal').map((pub) => (
                  <li key={pub.id} className="leading-relaxed">
                    <span className="font-semibold">{pub.authors.join(', ')}</span> ({pub.year}). "{pub.title}." <em>{pub.venue}</em>{pub.volume ? `, ${pub.volume}` : ''}{pub.issue ? `(${pub.issue})` : ''}{pub.pages ? `, pp. ${pub.pages}` : ''}.
                    {pub.doi && <span className="font-mono text-[11px] text-slate-500 block pl-4">DOI: {pub.doi}</span>}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          {/* Honors & Awards */}
          <div className="space-y-3">
            <h2 className="text-xs uppercase tracking-wider font-bold text-[#1B2A4A] border-b border-slate-300 pb-1">
              Honors, Recognition & Institutional Leadership
            </h2>
            <ul className="space-y-2 text-xs text-slate-700">
              {achievements.map((ach) => (
                <li key={ach.id} className="flex justify-between items-start">
                  <div>
                    <span className="font-bold text-slate-900">{ach.title}</span> — {ach.organization}
                    <p className="text-slate-600 text-[11px]">{ach.description}</p>
                  </div>
                  <span className="font-mono text-slate-500 font-semibold shrink-0 pl-2">{ach.year}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Modal Footer */}
        <div className="bg-slate-100 px-6 py-3 border-t border-slate-200 flex justify-between items-center text-xs text-slate-500 shrink-0">
          <span>Official Faculty Dossier • Dhwani Gangal</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded bg-[#1B2A4A] text-white hover:bg-[#253963] transition-colors"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
