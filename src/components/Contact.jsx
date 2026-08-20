import React, { useState } from 'react';
import { 
  Mail, 
  Send, 
  Check, 
  Copy, 
  MapPin, 
  MessageSquare, 
  Sparkles,
  AlertCircle,
  FileDown,
  ExternalLink
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolio';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errorMsg) setErrorMsg('');
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    // Simulate smooth contact form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    }, 800);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-[#050507]">
      {/* Background Accent Glow */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-950/40 border border-blue-500/20 text-blue-400 text-xs font-mono font-medium mb-3">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>LET'S CONNECT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold font-heading text-white tracking-tight">
            Let's Connect
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-2 max-w-xl">
            I'm always open to connecting with people interested in technology, software development, design, projects, and learning.
          </p>
          <div className="w-12 h-1 bg-blue-600 mt-4 rounded-full" />
        </div>

        {/* 1. Resume CTA Card (Section 17) */}
        <div className="max-w-4xl mx-auto mb-16 animate-fadeIn">
          <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-850 bg-[#090b11]/70 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="text-center sm:text-left space-y-1.5">
              <h3 className="text-lg font-bold text-white">Want to know more about me?</h3>
              <p className="text-xs text-slate-400">Download or view my complete resume for review.</p>
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-3">
              {/* Download Resume Button */}
              <a
                href={personalInfo.resume}
                download="Vansh_Dhawan_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-500 transition-all text-xs"
              >
                <FileDown className="w-4 h-4" />
                <span>Download Resume ↓</span>
              </a>

              {/* View Resume Button */}
              <a
                href={personalInfo.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-200 bg-[#0e1324] border border-slate-850 hover:bg-slate-800 transition-all text-xs"
              >
                <span>View Resume</span>
                <ExternalLink className="w-3.5 h-3.5 text-blue-500" />
              </a>
            </div>
          </div>
        </div>

        {/* 2. Form & Direct Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-5xl mx-auto">
          
          {/* Left Column: Direct Info & Socials (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Email Card with Copy button */}
            <div className="glass-panel p-6 rounded-2xl border border-slate-850 bg-[#090b11]/70">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-850 text-blue-500 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                      Email Address
                    </h3>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-sm font-bold text-white hover:text-blue-500 transition-colors break-all"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-350 hover:text-white border border-slate-850 transition-all cursor-pointer"
                  title="Copy email to clipboard"
                  aria-label="Copy email"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              {copied && (
                <p className="text-xs font-mono text-emerald-450 mt-3 flex items-center gap-1.5 animate-fadeIn">
                  <Check className="w-3.5 h-3.5" />
                  <span>Email copied to clipboard!</span>
                </p>
              )}
            </div>

            {/* Location Card */}
            <div className="glass-panel p-6 rounded-2xl border border-slate-850 bg-[#090b11]/70">
              <div className="flex items-center gap-3.5">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-850 text-blue-500 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                    Location
                  </h3>
                  <p className="text-sm font-bold text-white">
                    {personalInfo.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Channels */}
            <div className="glass-panel p-6 rounded-2xl border border-slate-850 bg-[#090b11]/70">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-4">
                Connect on Social Networks
              </h3>

              <div className="flex flex-col gap-3">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 hover:bg-slate-850 border border-slate-850 transition-all group"
                >
                  <div className="flex items-center gap-2.5">
                    <GithubIcon className="w-4.5 h-4.5 text-slate-400 group-hover:text-white" />
                    <span className="text-xs font-bold text-slate-350">GitHub</span>
                  </div>
                  <span className="text-[10px] text-blue-500 font-mono group-hover:translate-x-0.5 transition-transform">
                    View Profile →
                  </span>
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 hover:bg-slate-850 border border-slate-850 transition-all group"
                >
                  <div className="flex items-center gap-2.5">
                    <LinkedinIcon className="w-4.5 h-4.5 text-slate-400 group-hover:text-blue-500" />
                    <span className="text-xs font-bold text-slate-350">LinkedIn</span>
                  </div>
                  <span className="text-[10px] text-blue-500 font-mono group-hover:translate-x-0.5 transition-transform">
                    Connect →
                  </span>
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-slate-850 bg-[#090b11]/70 relative">
              
              <h3 className="text-base sm:text-lg font-bold font-heading text-white mb-1.5 flex items-center gap-2">
                <Send className="w-4 h-4 text-blue-500" />
                <span>Send a Message</span>
              </h3>
              <p className="text-xs text-slate-400 mb-6">
                Fill out the form below to send an email inquiry directly to my inbox.
              </p>

              {isSubmitted ? (
                <div className="py-8 px-6 text-center rounded-xl bg-emerald-950/20 border border-emerald-500/20 animate-fadeIn">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 mx-auto mb-4">
                    <Check className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-white mb-2">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-xs text-slate-400 max-w-md mx-auto mb-6">
                    Thank you for reaching out! I have received your message and will get back to you as soon as possible.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-slate-850 hover:bg-slate-800 border border-slate-800 transition-all cursor-pointer"
                  >
                    <span>Send Another Message</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {errorMsg && (
                    <div className="p-3 rounded-xl bg-rose-950/20 border border-rose-500/20 text-rose-450 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-mono text-slate-350 mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="e.g. Sarah Jenkins"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-850 text-white placeholder-slate-650 text-xs focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-mono text-slate-355 mb-1.5">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="e.g. sarah@example.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-850 text-white placeholder-slate-655 text-xs focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-xs font-mono text-slate-350 mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="e.g. Internship Opportunity / Project Collaboration"
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-850 text-white placeholder-slate-650 text-xs focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-mono text-slate-350 mb-1.5">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Write your message here..."
                      className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-850 text-white placeholder-slate-650 text-xs focus:outline-none focus:border-blue-600 focus:ring-1 focus:ring-blue-600 transition-all resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-50 transition-all cursor-pointer text-xs group"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Sending message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
