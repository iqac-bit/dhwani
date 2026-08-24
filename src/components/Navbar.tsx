import React, { useState, useEffect } from 'react';
import { Menu, X, FileText, Sparkles, Mail, ExternalLink } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface NavbarProps {
  onOpenCVModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCVModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About', href: '#about', id: 'about' },
    { name: 'Research', href: '#research', id: 'research' },
    { name: 'Publications', href: '#publications', id: 'publications' },
    { name: 'Teaching', href: '#teaching', id: 'teaching' },
    { name: 'Lectures & Talks', href: '#lectures', id: 'lectures' },
    { name: 'Experience', href: '#experience', id: 'experience' },
    { name: 'Achievements', href: '#achievements', id: 'achievements' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Section scrollspy
      const sections = navLinks.map((link) => document.getElementById(link.id));
      const scrollPosition = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const navHeight = 72;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const offsetPosition = elementPosition - navHeight;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header
      id="main-navigation-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#121D34]/95 backdrop-blur-md shadow-lg border-b border-[#C9A24B]/20 py-3'
          : 'bg-[#1B2A4A] border-b border-[#C9A24B]/15 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Logo */}
        <a
          id="nav-brand-link"
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-3 group text-left"
        >
          <div className="w-10 h-10 rounded-full border border-[#C9A24B]/50 bg-[#1B2A4A] flex items-center justify-center text-[#C9A24B] font-serif font-bold text-lg shadow-sm group-hover:border-[#C9A24B] group-hover:scale-105 transition-all">
            DH
          </div>
          <div>
            <div className="font-serif font-semibold text-white text-base sm:text-lg tracking-wide group-hover:text-[#C9A24B] transition-colors">
              {PORTFOLIO_DATA.personal.name}
            </div>
            <div className="text-xs text-slate-300 font-sans tracking-tight">
              Assistant Professor • Physicist
            </div>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav id="desktop-nav-menu" className="hidden lg:flex items-center gap-1 xl:gap-2">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                id={`nav-link-${link.id}`}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`relative px-3 py-2 text-xs xl:text-sm font-medium tracking-wide transition-all rounded-md whitespace-nowrap ${
                  isActive
                    ? 'text-[#C9A24B] font-semibold bg-[#C9A24B]/10'
                    : 'text-slate-200 hover:text-[#C9A24B] hover:bg-white/5'
                }`}
              >
                {link.name}
                {isActive && (
                  <span
                    className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#C9A24B] rounded-full"
                    aria-hidden="true"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden sm:flex items-center gap-3">
          {onOpenCVModal && (
            <button
              id="nav-cv-button"
              onClick={onOpenCVModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#121D34] bg-[#C9A24B] hover:bg-[#E0C074] transition-all shadow-sm active:scale-95"
              title="View Academic Curriculum Vitae"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Faculty CV</span>
            </button>
          )}

          <a
            id="nav-contact-cta"
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-medium text-white border border-[#C9A24B]/40 hover:border-[#C9A24B] hover:bg-[#C9A24B]/15 transition-all"
          >
            <Mail className="w-3.5 h-3.5 text-[#C9A24B]" />
            <span>Get in Touch</span>
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex lg:hidden items-center gap-2">
          {onOpenCVModal && (
            <button
              id="mobile-cv-quick-btn"
              onClick={onOpenCVModal}
              className="px-2.5 py-1 text-xs font-medium bg-[#C9A24B] text-[#121D34] rounded-md font-sans"
            >
              CV
            </button>
          )}
          <button
            id="mobile-menu-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden bg-[#121D34] border-t border-[#C9A24B]/20 px-4 pt-3 pb-6 space-y-1 shadow-2xl animate-in slide-in-from-top duration-200"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                id={`mobile-nav-link-${link.id}`}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#C9A24B] bg-[#C9A24B]/15 font-semibold'
                    : 'text-slate-200 hover:bg-white/5 hover:text-[#C9A24B]'
                }`}
              >
                {link.name}
              </a>
            );
          })}
          <div className="pt-4 border-t border-slate-700/60 flex flex-col gap-2">
            {onOpenCVModal && (
              <button
                id="mobile-drawer-cv-btn"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenCVModal();
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#C9A24B] text-[#121D34] font-semibold text-sm hover:bg-[#E0C074] transition-all"
              >
                <FileText className="w-4 h-4" />
                <span>View Academic Curriculum Vitae</span>
              </button>
            )}
            <a
              id="mobile-drawer-orcid-btn"
              href={PORTFOLIO_DATA.personal.orcidUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-[#C9A24B]/40 text-slate-200 text-sm hover:bg-white/5 transition-all"
            >
              <ExternalLink className="w-4 h-4 text-[#C9A24B]" />
              <span>ORCID Record (0009-0007-5698-0676)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
