import React, { useState } from 'react';
import { X, Copy, Check, Quote, FileCode, BookOpen } from 'lucide-react';
import { Publication } from '../data/portfolioData';

interface CitationModalProps {
  publication: Publication | null;
  onClose: () => void;
  onShowToast?: (msg: string) => void;
}

export const CitationModal: React.FC<CitationModalProps> = ({ publication, onClose, onShowToast }) => {
  if (!publication) return null;

  const [activeTab, setActiveTab] = useState<'bibtex' | 'apa' | 'mla'>('bibtex');
  const [copied, setCopied] = useState(false);

  // Generate citation formats
  const generateBibTeX = () => {
    const citationKey = `${publication.authors[0].split(' ').pop()?.toLowerCase() || 'paper'}${publication.year}${publication.id.replace('-', '')}`;
    if (publication.type === 'book') {
      return `@book{${citationKey},
  author    = {${publication.authors.join(' and ')}},
  title     = {${publication.title}},
  publisher = {${publication.venue}},
  year      = {${publication.year}},
  isbn      = {${publication.isbn || ''}}
}`;
    }
    return `@article{${citationKey},
  author  = {${publication.authors.join(' and ')}},
  title   = {${publication.title}},
  journal = {${publication.venue}},
  year    = {${publication.year}},
  ${publication.volume ? `volume  = {${publication.volume}},` : ''}
  ${publication.issue ? `number  = {${publication.issue}},` : ''}
  ${publication.pages ? `pages   = {${publication.pages}},` : ''}
  ${publication.doi ? `doi     = {${publication.doi}}` : ''}
}`;
  };

  const generateAPA = () => {
    if (publication.type === 'book') {
      return `${publication.authors.join(', ')} (${publication.year}). ${publication.title}. ${publication.venue}. ISBN: ${publication.isbn}`;
    }
    const vol = publication.volume ? `, ${publication.volume}` : '';
    const issue = publication.issue ? `(${publication.issue})` : '';
    const pages = publication.pages ? `, ${publication.pages}` : '';
    const doi = publication.doi ? ` https://doi.org/${publication.doi.replace('https://doi.org/', '')}` : '';
    return `${publication.authors.join(', ')} (${publication.year}). ${publication.title}. ${publication.venue}${vol}${issue}${pages}.${doi}`;
  };

  const generateMLA = () => {
    if (publication.type === 'book') {
      return `${publication.authors.join(', ')}. ${publication.title}. ${publication.venue}, ${publication.year}.`;
    }
    const vol = publication.volume ? `vol. ${publication.volume}, ` : '';
    const issue = publication.issue ? `no. ${publication.issue}, ` : '';
    const yr = `${publication.year}, `;
    const pages = publication.pages ? `pp. ${publication.pages}.` : '';
    return `${publication.authors.join(', ')}. "${publication.title}." ${publication.venue}, ${vol}${issue}${yr}${pages}`;
  };

  const getCurrentText = () => {
    switch (activeTab) {
      case 'bibtex':
        return generateBibTeX();
      case 'apa':
        return generateAPA();
      case 'mla':
        return generateMLA();
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getCurrentText()).then(() => {
      setCopied(true);
      if (onShowToast) onShowToast(`Copied ${activeTab.toUpperCase()} citation!`);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div
      id="citation-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="citation-modal-content"
        className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-7 shadow-2xl border border-slate-200 text-[#1B2A4A] relative space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-[#C9A24B]/15 text-[#A78233]">
              <Quote className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-[#1B2A4A]">
                Cite Publication
              </h3>
              <p className="text-xs text-slate-500 font-sans">
                Export standard citation data for academic bibliography
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Selected Paper Title */}
        <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs font-sans text-slate-700">
          <span className="font-semibold text-[#1B2A4A] block mb-1">Title:</span>
          "{publication.title}"
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-slate-200 pb-2">
          <button
            onClick={() => setActiveTab('bibtex')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold font-mono transition-all ${
              activeTab === 'bibtex'
                ? 'bg-[#1B2A4A] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            BibTeX
          </button>
          <button
            onClick={() => setActiveTab('apa')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold font-mono transition-all ${
              activeTab === 'apa'
                ? 'bg-[#1B2A4A] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            APA Format
          </button>
          <button
            onClick={() => setActiveTab('mla')}
            className={`px-3 py-1.5 rounded-md text-xs font-semibold font-mono transition-all ${
              activeTab === 'mla'
                ? 'bg-[#1B2A4A] text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            MLA Format
          </button>
        </div>

        {/* Code / Text Block */}
        <div className="relative">
          <pre className="p-4 rounded-xl bg-slate-900 text-slate-100 text-xs font-mono overflow-x-auto whitespace-pre-wrap leading-relaxed max-h-56">
            {getCurrentText()}
          </pre>
        </div>

        {/* Modal Action Buttons */}
        <div className="flex items-center justify-between pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 text-xs font-medium hover:bg-slate-100 transition-colors"
          >
            Close
          </button>

          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-[#C9A24B] hover:bg-[#E0C074] text-[#121D34] font-semibold text-xs transition-all shadow-sm active:scale-95"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-900" />
                <span>Copied to Clipboard</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy {activeTab.toUpperCase()}</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
