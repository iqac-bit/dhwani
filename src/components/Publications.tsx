import React, { useState, useMemo } from 'react';
import { BookOpen, ExternalLink, Copy, Check, Search, Filter, Sparkles, BookCheck, Quote, BarChart2 } from 'lucide-react';
import { PORTFOLIO_DATA, Publication } from '../data/portfolioData';

interface PublicationsProps {
  onSelectCitation?: (pub: Publication) => void;
  onShowToast?: (msg: string) => void;
}

export const Publications: React.FC<PublicationsProps> = ({ onSelectCitation, onShowToast }) => {
  const { publications, personal } = PORTFOLIO_DATA;
  const [filterCategory, setFilterCategory] = useState<'all' | 'book' | 'cosmology' | 'applied'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filtered publications
  const filteredPublications = useMemo(() => {
    return publications.filter((pub) => {
      const matchesCategory = filterCategory === 'all' || pub.category === filterCategory;
      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !searchQuery ||
        pub.title.toLowerCase().includes(q) ||
        (pub.hindiTitle && pub.hindiTitle.toLowerCase().includes(q)) ||
        pub.authors.some((a) => a.toLowerCase().includes(q)) ||
        pub.venue.toLowerCase().includes(q) ||
        (pub.isbn && pub.isbn.includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [publications, filterCategory, searchQuery]);

  const bookPublication = useMemo(() => {
    return publications.find((p) => p.type === 'book');
  }, [publications]);

  const copyToClipboard = (pub: Publication, e: React.MouseEvent) => {
    e.stopPropagation();
    let citationText = '';
    if (pub.type === 'book') {
      citationText = `${pub.authors.join(', ')} (${pub.year}). ${pub.title}. ${pub.venue}. ISBN: ${pub.isbn}.`;
    } else {
      const volPart = pub.volume ? `, ${pub.volume}` : '';
      const issuePart = pub.issue ? `(${pub.issue})` : '';
      const pagesPart = pub.pages ? `, ${pub.pages}` : '';
      const doiPart = pub.doi ? ` DOI: ${pub.doi}` : '';
      citationText = `${pub.authors.join(', ')} (${pub.year}). "${pub.title}." ${pub.venue}${volPart}${issuePart}${pagesPart}.${doiPart}`;
    }

    navigator.clipboard.writeText(citationText).then(() => {
      setCopiedId(pub.id);
      if (onShowToast) {
        onShowToast('Citation copied to clipboard!');
      }
      setTimeout(() => setCopiedId(null), 2500);
    });
  };

  return (
    <section id="publications" className="py-20 lg:py-28 bg-[#F8F9FA] text-[#1B2A4A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1B2A4A]/5 border border-[#C9A24B]/30 text-[#1B2A4A] text-xs font-semibold uppercase tracking-wider mb-3">
            Scholarly Output
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1B2A4A] tracking-tight">
            Publications & Academic Works
          </h2>
          <div className="gold-divider mx-auto mt-4" />
          <p className="mt-4 text-base sm:text-lg text-slate-600 font-sans">
            Peer-reviewed research articles in theoretical cosmology, quantum states in curved spacetime, nanomaterials, and published textbooks.
          </p>
        </div>

        {/* Required Academic Metric Stats Bar */}
        <div
          id="publications-stats-bar"
          className="mb-12 bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80 max-w-4xl mx-auto"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-slate-200">
            <div className="pt-2 md:pt-0">
              <div className="text-3xl sm:text-4xl font-serif font-bold text-[#1B2A4A]">
                {personal.stats.papers}
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-wide mt-1">
                Published Papers
              </div>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-serif font-bold text-[#C9A24B]">
                {personal.stats.citations}
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-wide mt-1">
                Citations
              </div>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-serif font-bold text-[#1B2A4A]">
                {personal.stats.impactFactor}
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-wide mt-1">
                Cumulative Impact
              </div>
            </div>
            <div className="pt-4 md:pt-0">
              <div className="text-3xl sm:text-4xl font-serif font-bold text-[#C9A24B]">
                {personal.stats.books}
              </div>
              <div className="text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-wide mt-1">
                Book Published
              </div>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-400 font-mono">
              8 Published Papers | 21 Citations | Impact Factor: 15 | 1 Book Published
            </p>
          </div>
        </div>

        {/* Featured Textbook Card */}
        {bookPublication && (
          <div className="mb-14 bg-gradient-to-br from-[#1B2A4A] via-[#121D34] to-[#1B2A4A] rounded-2xl p-7 sm:p-9 text-white border border-[#C9A24B]/40 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#C9A24B]/10 rounded-full blur-3xl pointer-events-none" />
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C9A24B]/20 text-[#E0C074] text-xs font-semibold uppercase tracking-wider border border-[#C9A24B]/30">
                  <BookCheck className="w-3.5 h-3.5" />
                  <span>Featured Academic Textbook (2025)</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-tight">
                  {bookPublication.title}
                </h3>
                
                {bookPublication.hindiTitle && (
                  <p className="text-lg text-[#E0C074] font-serif">
                    {bookPublication.hindiTitle}
                  </p>
                )}

                <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
                  {bookPublication.abstract}
                </p>

                <div className="flex flex-wrap gap-4 pt-2 text-xs sm:text-sm text-slate-300">
                  <div>
                    <span className="text-[#C9A24B] font-semibold">Author:</span> {bookPublication.authors.join(', ')}
                  </div>
                  <div>
                    <span className="text-[#C9A24B] font-semibold">Publisher:</span> {bookPublication.venue}
                  </div>
                  <div>
                    <span className="text-[#C9A24B] font-semibold">ISBN:</span> <span className="font-mono">{bookPublication.isbn}</span>
                  </div>
                </div>

                <div className="pt-4 flex flex-wrap gap-3">
                  <button
                    onClick={(e) => copyToClipboard(bookPublication, e)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#C9A24B] text-[#121D34] font-semibold text-xs hover:bg-[#E0C074] transition-all shadow"
                  >
                    {copiedId === bookPublication.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Citation Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Book Citation</span>
                      </>
                    )}
                  </button>

                  {onSelectCitation && (
                    <button
                      onClick={() => onSelectCitation(bookPublication)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 text-white font-medium text-xs hover:bg-white/15 border border-white/10 transition-all"
                    >
                      <Quote className="w-3.5 h-3.5 text-[#C9A24B]" />
                      <span>BibTeX / APA Format</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Visual Book Spine / Mockup Badge */}
              <div className="lg:col-span-4 flex justify-center">
                <div className="w-48 sm:w-56 aspect-[3/4] rounded-lg bg-gradient-to-tr from-[#0F172A] to-[#1E293B] border-2 border-[#C9A24B] p-5 flex flex-col justify-between shadow-2xl relative group transform rotate-1 hover:rotate-0 transition-transform">
                  <div className="space-y-2">
                    <div className="w-8 h-8 rounded bg-[#C9A24B]/20 flex items-center justify-center text-[#C9A24B]">
                      <BookOpen className="w-4 h-4" />
                    </div>
                    <div className="text-[11px] font-mono text-[#E0C074] uppercase tracking-wider">
                      B.Sc.-B.Ed Integrated Degree
                    </div>
                    <div className="font-serif font-bold text-sm text-white line-clamp-3">
                      Mathematical Physics & Special Relativity
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-slate-700 space-y-1">
                    <div className="text-[10px] text-slate-400">Author</div>
                    <div className="text-xs font-semibold text-white">Dhwani Gangal</div>
                    <div className="text-[9px] text-[#C9A24B] font-mono">Thakur Publication • 2025</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Filter Controls & Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          
          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 w-full md:w-auto">
            <button
              onClick={() => setFilterCategory('all')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                filterCategory === 'all'
                  ? 'bg-[#1B2A4A] text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              All Publications ({publications.length})
            </button>
            <button
              onClick={() => setFilterCategory('cosmology')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                filterCategory === 'cosmology'
                  ? 'bg-[#1B2A4A] text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Cosmology & Quantum Optics
            </button>
            <button
              onClick={() => setFilterCategory('applied')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                filterCategory === 'applied'
                  ? 'bg-[#1B2A4A] text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Nanomaterials & Applied Physics
            </button>
            <button
              onClick={() => setFilterCategory('book')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                filterCategory === 'book'
                  ? 'bg-[#1B2A4A] text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Books
            </button>
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search title, author, journal..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-hidden focus:border-[#C9A24B] focus:ring-1 focus:ring-[#C9A24B] transition-all"
            />
          </div>

        </div>

        {/* Numbered Academic Citation List */}
        <div className="space-y-4">
          {filteredPublications.map((pub, index) => {
            const isJournal = pub.type === 'journal';
            return (
              <div
                key={pub.id}
                id={`publication-item-${pub.id}`}
                className="bg-white rounded-xl p-6 sm:p-7 border border-slate-200/90 shadow-xs hover:shadow-md hover:border-[#C9A24B] transition-all group relative"
              >
                <div className="flex items-start gap-4">
                  
                  {/* Number Badge */}
                  <div className="w-8 h-8 rounded-full bg-[#1B2A4A]/5 group-hover:bg-[#1B2A4A] group-hover:text-white text-[#1B2A4A] font-serif font-bold text-sm flex items-center justify-center shrink-0 transition-colors">
                    {index + 1}
                  </div>

                  <div className="flex-1 space-y-2">
                    
                    {/* Authors & Year */}
                    <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-700">
                      <span className="font-semibold text-slate-900">
                        {pub.authors.map((author, aIdx) => {
                          const isDhwani = author.includes('Dhwani Gangal');
                          return (
                            <React.Fragment key={author}>
                              {isDhwani ? (
                                <strong className="text-[#1B2A4A] font-bold underline decoration-[#C9A24B] decoration-2 underline-offset-2">
                                  {author}
                                </strong>
                              ) : (
                                <span>{author}</span>
                              )}
                              {aIdx < pub.authors.length - 1 ? ', ' : ''}
                            </React.Fragment>
                          );
                        })}
                      </span>
                      <span className="text-slate-400">•</span>
                      <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                        {pub.year}
                      </span>
                      {pub.category === 'cosmology' && (
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#C9A24B]/15 text-[#A78233] font-semibold">
                          Cosmology
                        </span>
                      )}
                    </div>

                    {/* Paper Title */}
                    <h4 className="text-base sm:text-lg font-serif font-bold text-[#1B2A4A] group-hover:text-[#1B2A4A] transition-colors leading-snug">
                      "{pub.title}"
                    </h4>

                    {/* Venue, Volume, Issue, Pages, ISBN */}
                    <div className="text-xs sm:text-sm text-slate-600 italic font-sans">
                      <span className="font-semibold text-slate-800 not-italic">{pub.venue}</span>
                      {pub.volume && <span>, Vol. {pub.volume}</span>}
                      {pub.issue && <span>, Issue {pub.issue}</span>}
                      {pub.pages && <span>, pp. {pub.pages}</span>}
                      {pub.isbn && <span className="not-italic"> (ISBN: {pub.isbn})</span>}
                    </div>

                    {/* Abstract brief snippet if available */}
                    {pub.abstract && (
                      <p className="text-xs text-slate-500 font-sans line-clamp-2 pt-1">
                        {pub.abstract}
                      </p>
                    )}

                    {/* DOI and Citation Action Links */}
                    <div className="pt-3 flex flex-wrap items-center gap-3 text-xs">
                      {pub.doi ? (
                        <a
                          href={pub.doi.startsWith('http') ? pub.doi : `https://doi.org/${pub.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#A78233] hover:text-[#1B2A4A] font-medium transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          <span className="underline decoration-dotted">
                            DOI: {pub.doi.replace('https://doi.org/', '')}
                          </span>
                        </a>
                      ) : (
                        <span className="text-slate-400 italic">Peer-Reviewed Journal Publication</span>
                      )}

                      <span className="text-slate-300">|</span>

                      <button
                        onClick={(e) => copyToClipboard(pub, e)}
                        className="inline-flex items-center gap-1 text-slate-600 hover:text-[#1B2A4A] transition-colors font-medium"
                      >
                        {copiedId === pub.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                            <span className="text-emerald-700">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5 text-[#C9A24B]" />
                            <span>Copy Citation</span>
                          </>
                        )}
                      </button>

                      {onSelectCitation && (
                        <>
                          <span className="text-slate-300">|</span>
                          <button
                            onClick={() => onSelectCitation(pub)}
                            className="inline-flex items-center gap-1 text-slate-600 hover:text-[#1B2A4A] transition-colors font-medium"
                          >
                            <Quote className="w-3.5 h-3.5 text-[#C9A24B]" />
                            <span>Cite (BibTeX)</span>
                          </button>
                        </>
                      )}
                    </div>

                  </div>

                </div>
              </div>
            );
          })}

          {filteredPublications.length === 0 && (
            <div className="text-center py-12 bg-white rounded-xl border border-slate-200 text-slate-500">
              <p>No publications found matching "{searchQuery}".</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setFilterCategory('all');
                }}
                className="mt-2 text-xs text-[#C9A24B] font-semibold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>

      </div>
    </section>
  );
};
