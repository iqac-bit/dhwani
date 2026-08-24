import React, { useState } from 'react';
import {
  Play,
  Video,
  ExternalLink,
  Tv,
  BookOpen,
  Atom,
  Newspaper,
  CheckCircle2,
  Sparkles,
  Search,
  Filter,
  Maximize2
} from 'lucide-react';
import { PORTFOLIO_DATA, VideoLecture } from '../data/portfolioData';

interface LecturesAndTalksProps {
  onShowToast?: (msg: string) => void;
}

export const LecturesAndTalks: React.FC<LecturesAndTalksProps> = ({ onShowToast }) => {
  const { videos } = PORTFOLIO_DATA;
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'teaching' | 'research' | 'media'>('all');
  const [activeVideo, setActiveVideo] = useState<VideoLecture>(videos[0]);
  const [isPlayingInline, setIsPlayingInline] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredVideos = videos.filter((vid) => {
    const matchesCategory = selectedCategory === 'all' || vid.category === selectedCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      vid.title.toLowerCase().includes(query) ||
      (vid.hindiTitle && vid.hindiTitle.toLowerCase().includes(query)) ||
      vid.description.toLowerCase().includes(query) ||
      (vid.topics && vid.topics.some((t) => t.toLowerCase().includes(query)));

    return matchesCategory && matchesSearch;
  });

  const handleSelectVideo = (vid: VideoLecture) => {
    setActiveVideo(vid);
    setIsPlayingInline(true);
    // Smooth scroll to player container if on mobile
    const playerEl = document.getElementById('video-theater-player');
    if (playerEl && window.innerWidth < 768) {
      playerEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const getCategoryIcon = (category: VideoLecture['category']) => {
    switch (category) {
      case 'teaching':
        return <BookOpen className="w-3.5 h-3.5" />;
      case 'research':
        return <Atom className="w-3.5 h-3.5" />;
      case 'media':
        return <Newspaper className="w-3.5 h-3.5" />;
    }
  };

  return (
    <section
      id="lectures"
      className="py-20 sm:py-24 bg-[#F4F6F9] text-[#1B2A4A] relative border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6 border-b border-slate-200 pb-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1B2A4A]/5 border border-[#1B2A4A]/10 text-xs font-semibold uppercase tracking-wider text-[#A78233]">
              <Video className="w-3.5 h-3.5 text-[#C9A24B]" />
              <span>Pedagogy & Scholarly Outreach</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1B2A4A] tracking-tight">
              Recorded Lectures, Talks & Media
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl font-sans">
              Curated collection of university video lectures in nuclear physics & electrodynamics, conference research talks in theoretical cosmology, and news media profiles.
            </p>
          </div>

          {/* Stats Badges */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="px-4 py-2 bg-white rounded-xl border border-slate-200 shadow-xs text-center">
              <span className="block text-xl font-bold font-serif text-[#1B2A4A]">5</span>
              <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Video Records</span>
            </div>
            <div className="px-4 py-2 bg-white rounded-xl border border-slate-200 shadow-xs text-center">
              <span className="block text-xl font-bold font-serif text-[#A78233]">3</span>
              <span className="text-[11px] font-medium text-slate-500 uppercase tracking-wider">Categories</span>
            </div>
          </div>
        </div>

        {/* Featured Video Theater Player */}
        <div
          id="video-theater-player"
          className="mb-12 bg-[#121D34] rounded-2xl border border-[#C9A24B]/30 shadow-xl overflow-hidden text-white"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Player Frame / Embed */}
            <div className="lg:col-span-8 bg-black relative aspect-video flex items-center justify-center">
              {isPlayingInline ? (
                <iframe
                  id="active-youtube-iframe"
                  src={`${activeVideo.embedUrl}?autoplay=1&rel=0&modestbranding=1`}
                  title={activeVideo.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              ) : (
                <div
                  className="w-full h-full relative cursor-pointer group"
                  onClick={() => setIsPlayingInline(true)}
                >
                  <img
                    src={activeVideo.thumbnailUrl}
                    alt={activeVideo.title}
                    className="w-full h-full object-cover opacity-85 group-hover:opacity-95 transition-opacity"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
                  
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#C9A24B] text-[#121D34] flex items-center justify-center shadow-2xl group-hover:scale-110 group-hover:bg-[#E0C074] transition-all">
                      <Play className="w-8 h-8 fill-current ml-1" />
                    </div>
                  </div>

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-md bg-black/70 backdrop-blur-md text-xs font-semibold text-[#C9A24B] border border-white/10 flex items-center gap-1.5">
                      {getCategoryIcon(activeVideo.category)}
                      {activeVideo.categoryLabel}
                    </span>
                  </div>

                  {/* Bottom Duration / Prompt */}
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-xs text-slate-300">
                    <span className="font-medium bg-black/60 px-2.5 py-1 rounded backdrop-blur-xs">
                      Click to Play Video Lecture
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Video Details Column */}
            <div className="lg:col-span-4 p-6 sm:p-7 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded bg-[#C9A24B]/20 text-[#C9A24B] text-xs font-semibold font-mono uppercase tracking-wider">
                    {activeVideo.badge}
                  </span>
                  <a
                    href={activeVideo.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-slate-300 hover:text-[#C9A24B] transition-colors"
                  >
                    <span>Open on YouTube</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <h3 className="text-lg sm:text-xl font-serif font-bold text-white leading-snug">
                  {activeVideo.title}
                </h3>

                {activeVideo.hindiTitle && (
                  <p className="text-xs text-[#E0C074] font-sans">
                    {activeVideo.hindiTitle}
                  </p>
                )}

                <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                  {activeVideo.description}
                </p>

                {/* Topic tags */}
                {activeVideo.topics && (
                  <div className="pt-2">
                    <span className="text-[11px] uppercase tracking-wider text-slate-400 font-medium block mb-1.5">
                      Key Physics Topics:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeVideo.topics.map((topic, idx) => (
                        <span
                          key={idx}
                          className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 font-sans"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-800 flex items-center gap-3">
                <button
                  id="active-video-play-toggle-btn"
                  onClick={() => setIsPlayingInline(!isPlayingInline)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#C9A24B] hover:bg-[#E0C074] text-[#121D34] font-semibold text-xs transition-all shadow-md active:scale-98"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>{isPlayingInline ? 'Reload Video' : 'Play in Theater'}</span>
                </button>

                <a
                  href={activeVideo.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 transition-colors"
                  title="Watch directly on YouTube"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 w-full sm:w-auto">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                selectedCategory === 'all'
                  ? 'bg-[#1B2A4A] text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              All Videos ({videos.length})
            </button>
            <button
              onClick={() => setSelectedCategory('teaching')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                selectedCategory === 'teaching'
                  ? 'bg-[#1B2A4A] text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-[#C9A24B]" />
              <span>Teaching & Lectures ({videos.filter(v => v.category === 'teaching').length})</span>
            </button>
            <button
              onClick={() => setSelectedCategory('research')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                selectedCategory === 'research'
                  ? 'bg-[#1B2A4A] text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Atom className="w-3.5 h-3.5 text-[#C9A24B]" />
              <span>Research Talks ({videos.filter(v => v.category === 'research').length})</span>
            </button>
            <button
              onClick={() => setSelectedCategory('media')}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                selectedCategory === 'media'
                  ? 'bg-[#1B2A4A] text-white shadow-xs'
                  : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Newspaper className="w-3.5 h-3.5 text-[#C9A24B]" />
              <span>Media Features ({videos.filter(v => v.category === 'media').length})</span>
            </button>
          </div>

          {/* Search Input */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search lectures or topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-300 rounded-lg text-xs focus:outline-hidden focus:ring-2 focus:ring-[#C9A24B] focus:border-transparent transition-all shadow-xs"
            />
          </div>
        </div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => {
            const isSelected = activeVideo.id === video.id;

            return (
              <div
                key={video.id}
                id={`video-card-${video.id}`}
                className={`bg-white rounded-xl border transition-all duration-200 overflow-hidden flex flex-col justify-between group ${
                  isSelected
                    ? 'border-[#C9A24B] shadow-md ring-2 ring-[#C9A24B]/30'
                    : 'border-slate-200 hover:border-[#C9A24B]/60 hover:shadow-lg'
                }`}
              >
                {/* Thumbnail Preview with Play Icon */}
                <div
                  className="relative aspect-video bg-slate-900 overflow-hidden cursor-pointer"
                  onClick={() => handleSelectVideo(video)}
                >
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  
                  {/* Category Pill on thumbnail */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-0.5 rounded-md bg-black/70 backdrop-blur-xs text-[11px] font-semibold text-white border border-white/15 flex items-center gap-1">
                      {getCategoryIcon(video.category)}
                      {video.categoryLabel}
                    </span>
                  </div>

                  {/* Play icon overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-85 group-hover:opacity-100 transition-opacity">
                    <div className="w-11 h-11 rounded-full bg-[#C9A24B] text-[#121D34] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                  </div>

                  {/* Selected Indicator */}
                  {isSelected && (
                    <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider">
                      Currently Selected
                    </div>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-mono font-medium text-[#A78233]">{video.badge}</span>
                      <span className="text-[11px]">YouTube Video</span>
                    </div>

                    <h4
                      onClick={() => handleSelectVideo(video)}
                      className="font-serif font-bold text-sm sm:text-base text-[#1B2A4A] group-hover:text-[#A78233] transition-colors line-clamp-2 cursor-pointer"
                    >
                      {video.title}
                    </h4>

                    <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                      {video.description}
                    </p>
                  </div>

                  {/* Topics Pills */}
                  {video.topics && (
                    <div className="flex flex-wrap gap-1 pt-1">
                      {video.topics.slice(0, 3).map((topic, i) => (
                        <span
                          key={i}
                          className="text-[10px] px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded font-sans"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Card Bottom Controls */}
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      onClick={() => handleSelectVideo(video)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                        isSelected
                          ? 'bg-[#1B2A4A] text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-[#C9A24B] hover:text-[#121D34]'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{isSelected ? 'Loaded in Theater' : 'Watch Here'}</span>
                    </button>

                    <a
                      href={video.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-[#C9A24B] transition-colors p-1"
                      title="Open video on YouTube"
                    >
                      <span className="text-[11px]">YouTube</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty state when search matches nothing */}
        {filteredVideos.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
            <p className="text-slate-500 text-sm">No video lectures found matching "{searchQuery}".</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="mt-3 px-4 py-1.5 rounded-lg bg-[#1B2A4A] text-white text-xs font-medium"
            >
              Reset Filters
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
