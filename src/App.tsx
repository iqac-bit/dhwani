import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ResearchInterests } from './components/ResearchInterests';
import { Publications } from './components/Publications';
import { Teaching } from './components/Teaching';
import { LecturesAndTalks } from './components/LecturesAndTalks';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CitationModal } from './components/CitationModal';
import { AcademicCVModal } from './components/AcademicCVModal';
import { Publication } from './data/portfolioData';
import { CheckCircle2, Sparkles, X } from 'lucide-react';

export default function App() {
  const [selectedCitation, setSelectedCitation] = useState<Publication | null>(null);
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((current) => (current === message ? null : current));
    }, 3500);
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#1B2A4A] flex flex-col selection:bg-[#C9A24B]/30 selection:text-[#1B2A4A]">
      {/* Fixed Sticky Header Navigation */}
      <Navbar onOpenCVModal={() => setIsCVModalOpen(true)} />

      {/* Main Sections */}
      <main className="flex-grow">
        {/* 1. Hero / Home Section */}
        <Hero onOpenCVModal={() => setIsCVModalOpen(true)} />

        {/* 2. About Section */}
        <About />

        {/* 3. Research Interests Section */}
        <ResearchInterests />

        {/* 4. Publications Section */}
        <Publications
          onSelectCitation={(pub) => setSelectedCitation(pub)}
          onShowToast={showToast}
        />

        {/* 5. Teaching Section */}
        <Teaching />

        {/* 6. Recorded Video Lectures & Research Talks */}
        <LecturesAndTalks onShowToast={showToast} />

        {/* 7. Experience / Career Timeline Section */}
        <Experience />

        {/* 7. Achievements & Recognition Section */}
        <Achievements />

        {/* 8. Contact Section */}
        <Contact onShowToast={showToast} />
      </main>

      {/* Footer */}
      <Footer />

      {/* Academic Citation Export Modal */}
      {selectedCitation && (
        <CitationModal
          publication={selectedCitation}
          onClose={() => setSelectedCitation(null)}
          onShowToast={showToast}
        />
      )}

      {/* Academic Faculty CV Preview Modal */}
      <AcademicCVModal
        isOpen={isCVModalOpen}
        onClose={() => setIsCVModalOpen(false)}
      />

      {/* Toast Notification Alert */}
      {toastMessage && (
        <div
          id="app-toast-notification"
          className="fixed bottom-6 right-6 z-50 max-w-sm bg-[#121D34] text-white px-4 py-3 rounded-xl shadow-2xl border border-[#C9A24B]/60 flex items-center gap-3 animate-in slide-in-from-bottom duration-300"
          role="alert"
        >
          <CheckCircle2 className="w-5 h-5 text-[#C9A24B] shrink-0" />
          <p className="text-xs sm:text-sm font-sans flex-1">{toastMessage}</p>
          <button
            onClick={() => setToastMessage(null)}
            className="text-slate-400 hover:text-white p-1"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
