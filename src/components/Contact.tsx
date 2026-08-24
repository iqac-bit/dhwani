import React, { useState } from 'react';
import { Mail, MapPin, ExternalLink, Copy, Check, Send, Sparkles, Building, User, MessageSquare } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface ContactProps {
  onShowToast?: (msg: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ onShowToast }) => {
  const { personal } = PORTFOLIO_DATA;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personal.email).then(() => {
      setCopiedEmail(true);
      if (onShowToast) onShowToast('Email address copied to clipboard!');
      setTimeout(() => setCopiedEmail(false), 2500);
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      if (onShowToast) onShowToast('Please fill out all required fields.');
      return;
    }

    setIsSubmitting(true);

    // Simulate sending message
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      if (onShowToast) {
        onShowToast('Thank you! Your message has been sent successfully.');
      }
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitSuccess(false), 6000);
    }, 800);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#1B2A4A] text-white relative overflow-hidden">
      {/* Background Subtle Starfield Gradient */}
      <div
        className="absolute top-1/3 left-10 w-96 h-96 bg-[#C9A24B]/10 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-10 w-80 h-80 bg-[#253963]/60 rounded-full blur-3xl pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#C9A24B]/20 text-[#E0C074] text-xs font-semibold uppercase tracking-wider mb-3 border border-[#C9A24B]/30">
            Get in Touch
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
            Academic Inquiries & Collaboration
          </h2>
          <div className="gold-divider mx-auto mt-4" />
          <p className="mt-4 text-base sm:text-lg text-slate-300 font-sans">
            Open for theoretical physics research collaborations, conference invitations, academic seminars, and student mentorship.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          
          {/* Left Column: Direct Contact Information Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Email Card */}
            <div className="bg-[#121D34] rounded-2xl p-6 sm:p-7 border border-[#C9A24B]/30 shadow-lg relative group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#C9A24B]/20 flex items-center justify-center text-[#C9A24B] shrink-0 border border-[#C9A24B]/30">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs uppercase tracking-wider text-[#E0C074] font-semibold">
                    Direct Email
                  </div>
                  <a
                    href={`mailto:${personal.email}`}
                    className="text-base sm:text-lg font-mono font-medium text-white hover:text-[#C9A24B] transition-colors break-all block mt-1"
                  >
                    {personal.email}
                  </a>
                  
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/10 hover:bg-white/20 text-xs font-medium text-slate-200 transition-all border border-white/10"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-300">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#C9A24B]" />
                          <span>Copy Address</span>
                        </>
                      )}
                    </button>
                    <a
                      href={`mailto:${personal.email}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#C9A24B] hover:bg-[#E0C074] text-[#121D34] text-xs font-semibold transition-all"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Compose</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* ORCID Profile Card */}
            <div className="bg-[#121D34] rounded-2xl p-6 sm:p-7 border border-[#C9A24B]/30 shadow-lg group">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0 border border-emerald-500/30 font-bold font-mono">
                  iD
                </div>
                <div className="flex-1">
                  <div className="text-xs uppercase tracking-wider text-[#E0C074] font-semibold">
                    Digital Author Record (ORCID)
                  </div>
                  <div className="text-sm font-mono text-white mt-1">
                    {personal.orcid}
                  </div>
                  <div className="mt-3">
                    <a
                      href={personal.orcidUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-medium text-white border border-white/10 transition-all"
                    >
                      <span>Open Verified ORCID Page</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#C9A24B]" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Institutional Address Card */}
            <div className="bg-[#121D34] rounded-2xl p-6 sm:p-7 border border-[#C9A24B]/30 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#C9A24B]/20 flex items-center justify-center text-[#C9A24B] shrink-0 border border-[#C9A24B]/30">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-[#E0C074] font-semibold">
                    Institutional Affiliation
                  </div>
                  <div className="text-sm font-semibold text-white mt-1">
                    {personal.department}
                  </div>
                  <div className="text-xs text-slate-300 font-sans mt-0.5 leading-relaxed">
                    {personal.institution}
                  </div>
                  <div className="text-xs text-slate-400 font-sans mt-0.5">
                    {personal.location}
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#121D34] rounded-2xl p-7 sm:p-9 border border-[#C9A24B]/40 shadow-2xl relative">
              <h3 className="text-xl font-serif font-bold text-white mb-2">
                Send an Academic Inquiry
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mb-6 font-sans">
                Please leave your details below and Dhwani will respond promptly to your message.
              </p>

              {submitSuccess && (
                <div className="mb-6 p-4 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 text-sm flex items-center gap-3">
                  <Check className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Thank you! Your message has been recorded and will be addressed shortly.</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                      Your Full Name <span className="text-[#C9A24B]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="contact-form-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Prof. / Dr. / Scholar Name"
                        className="w-full px-4 py-2.5 rounded-lg bg-[#1B2A4A] border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-hidden focus:border-[#C9A24B] focus:ring-1 focus:ring-[#C9A24B] transition-all"
                      />
                    </div>
                  </div>

                  {/* Email Input */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                      Email Address <span className="text-[#C9A24B]">*</span>
                    </label>
                    <div className="relative">
                      <input
                        id="contact-form-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@university.edu"
                        className="w-full px-4 py-2.5 rounded-lg bg-[#1B2A4A] border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-hidden focus:border-[#C9A24B] focus:ring-1 focus:ring-[#C9A24B] transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* Subject Input */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Subject / Purpose
                  </label>
                  <input
                    id="contact-form-subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Research Collaboration, Seminar Invitation, Student Inquiry..."
                    className="w-full px-4 py-2.5 rounded-lg bg-[#1B2A4A] border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-hidden focus:border-[#C9A24B] focus:ring-1 focus:ring-[#C9A24B] transition-all"
                  />
                </div>

                {/* Message Field */}
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Message Content <span className="text-[#C9A24B]">*</span>
                  </label>
                  <textarea
                    id="contact-form-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Write your inquiry or proposal details here..."
                    className="w-full px-4 py-2.5 rounded-lg bg-[#1B2A4A] border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-hidden focus:border-[#C9A24B] focus:ring-1 focus:ring-[#C9A24B] transition-all resize-none"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    id="contact-form-submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-lg bg-[#C9A24B] hover:bg-[#E0C074] text-[#121D34] font-semibold text-sm transition-all shadow-md active:scale-98 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Sending inquiry...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
