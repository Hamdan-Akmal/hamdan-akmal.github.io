import React, { useState } from 'react';
import { ArrowLeft, Check, Copy, Mail, Send } from 'lucide-react';
import { HERO_PROFILE, SectionId } from '../data/portfolioData';

interface ContactViewProps {
  onNavigate: (section: SectionId) => void;
  onSelectSound: () => void;
}

type InquiryType = 'Full-Time Studio Role' | 'Systems & Netcode Consulting' | 'Game Jam / Collaboration';

export function ContactView({ onNavigate, onSelectSound }: ContactViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [inquiryType, setInquiryType] = useState<InquiryType>('Full-Time Studio Role');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    onSelectSound();
    try {
      await navigator.clipboard.writeText(HERO_PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg('Please fill out your name, email, and message before sending.');
      return;
    }
    if (!email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    onSelectSound();
    setErrorMsg('');
    setSubmitted(true);
  };

  return (
    <section aria-label="Contact Me Carrier Dispatch" className="space-y-6">
      <div>
        <button
          type="button"
          onClick={() => onNavigate('map')}
          className="text-xs font-pixel text-[#a9b8cc] hover:text-[#f2b84b] flex items-center gap-1.5 mb-2 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to World Map</span>
        </button>
        <h1 className="font-pixel text-2xl md:text-3xl text-[#f4f0e6]">
          Contact Me · Carrier Dispatch
        </h1>
        <p className="text-sm text-[#a9b8cc] mt-1">
          Reach out for game development roles, game logic consulting, or indie collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Direct Coordinates & Guild Links */}
        <div className="lg:col-span-5 rpg-panel p-5 md:p-6 space-y-5">
          <div>
            <p className="font-pixel text-xs text-[#f2b84b] mb-1">DIRECT CHANNELS</p>
            <h2 className="text-lg font-bold text-[#f4f0e6]">
              Ready for Your Next Party
            </h2>
            <p className="text-sm text-[#a9b8cc] mt-1.5 leading-relaxed">
              {HERO_PROFILE.availability}. Target platforms: {HERO_PROFILE.location}.
            </p>
          </div>

          <div className="rpg-panel-inner p-4 space-y-3">
            <div className="text-xs text-[#a9b8cc]">Direct Email</div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono-tabular text-sm text-[#f4f0e6] truncate">
                {HERO_PROFILE.email}
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="rpg-btn-secondary px-3 py-1.5 text-xs font-pixel flex items-center gap-1.5 shrink-0 cursor-pointer"
              >
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-[#38b764]" aria-hidden="true" />
                ) : (
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                )}
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>

          <div className="space-y-2.5 text-sm">
            <h3 className="font-pixel text-xs text-[#a9b84b]">COMMUNITY PROFILES</h3>
            <div className="rpg-panel-inner p-3.5 space-y-2 text-[#d5deea]">
              <div className="flex justify-between gap-2">
                <span className="text-[#a9b8cc]">GitHub</span>
                <a
                  href="https://github.com/hamdanakmal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-tabular text-[#f2b84b] hover:underline"
                >
                  github.com/hamdanakmal
                </a>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#a9b8cc]">Itch.io</span>
                <a
                  href="https://hamdanakmal.itch.io/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-tabular text-[#f2b84b] hover:underline"
                >
                  hamdanakmal.itch.io
                </a>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#a9b8cc]">LinkedIn</span>
                <a
                  href="https://www.linkedin.com/in/hamdan-akmal-236710434/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-tabular text-[#f2b84b] hover:underline"
                >
                  in/hamdan-akmal-236710434
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Carrier Message Board Form */}
        <div className="lg:col-span-7 rpg-panel p-5 md:p-6">
          {submitted ? (
            <div className="rpg-panel-inner p-6 space-y-4">
              <div className="flex items-center gap-2 text-[#38b764] font-pixel text-sm">
                <Mail className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>DISPATCH PREPARED</span>
              </div>
              <p className="text-sm text-[#d5deea] leading-relaxed">
                Thanks, <strong className="text-[#f4f0e6]">{name}</strong>! Your message regarding{' '}
                <strong className="text-[#f4f0e6]">{inquiryType}</strong> is ready to send via your mail client or direct email.
              </p>
              <div className="bg-[#0b1017] border border-[#2b3c52] p-3.5 text-xs text-[#a9b8cc] space-y-1 font-mono-tabular">
                <div>From: {name} &lt;{email}&gt;</div>
                <div>Topic: {inquiryType}</div>
                <div className="pt-1 text-[#f4f0e6] whitespace-pre-wrap">{message}</div>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`mailto:${HERO_PROFILE.email}?subject=${encodeURIComponent(
                    `[${inquiryType}] Message from ${name}`
                  )}&body=${encodeURIComponent(message)}`}
                  className="rpg-btn-primary px-4 py-2 text-xs font-pixel inline-flex items-center gap-2"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Open in Email App</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="rpg-btn-secondary px-4 py-2 text-xs font-pixel cursor-pointer"
                >
                  Write Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <h2 className="font-pixel text-sm text-[#f4f0e6]">
                Send a Carrier Pigeon
              </h2>

              {errorMsg && (
                <div
                  role="alert"
                  className="p-3 bg-[#36161b] border-2 border-[#d64545] text-xs text-[#ffd6d6]"
                >
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs text-[#a9b8cc] mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Chen"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0b1017] border-2 border-[#2b3c52] text-[#f4f0e6] placeholder:text-[#5c728f] focus:border-[#f2b84b] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs text-[#a9b8cc] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@studio.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#0b1017] border-2 border-[#2b3c52] text-[#f4f0e6] placeholder:text-[#5c728f] focus:border-[#f2b84b] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <span className="block text-xs text-[#a9b8cc] mb-1.5">Quest Type</span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {(
                    [
                      'Full-Time Studio Role',
                      'Systems & Netcode Consulting',
                      'Game Jam / Collaboration',
                    ] as InquiryType[]
                  ).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setInquiryType(type)}
                      className={`px-3 py-2 text-xs text-left border-2 cursor-pointer transition-colors ${
                        inquiryType === type
                          ? 'bg-[#1c2838] border-[#f2b84b] text-[#f4f0e6]'
                          : 'bg-[#0b1017] border-[#2b3c52] text-[#a9b8cc] hover:text-[#f4f0e6]'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs text-[#a9b8cc] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your game project, team, or role..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#0b1017] border-2 border-[#2b3c52] text-[#f4f0e6] placeholder:text-[#5c728f] focus:border-[#f2b84b] focus:outline-none resize-y"
                />
              </div>

              <div className="pt-1 flex justify-end">
                <button
                  type="submit"
                  className="rpg-btn-primary px-5 py-2.5 text-xs font-pixel flex items-center gap-2 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
