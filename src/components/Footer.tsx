import React from 'react';
import { ArrowUpRight, Globe, Mail, MessageCircle, Share2 } from 'lucide-react';
import { StarDecor } from './StarDecor';
import { soundEngine } from '../utils/sound';

interface FooterProps {
  onOpenModal: (mode: 'apply' | 'login') => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenModal }) => {
  return (
    <footer className="pt-8 pb-14 px-4 sm:px-8">
      <div className="max-w-[1360px] mx-auto rounded-[36px] bg-[#0d1714] bg-arch-grid-dark border border-white/12 text-white p-8 sm:p-14 lg:p-16 glow-dark relative overflow-hidden">
        {/* Ambient Glow */}
        <div
          className="pointer-events-none absolute -top-24 -left-24 w-[380px] h-[380px] rounded-full bg-[#7be04a]/15 blur-[120px]"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Side: Brand, Nav Links, Socials, Copyright */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-10">
            <div>
              <a href="#home" className="inline-flex items-center gap-2">
                <span className="font-['Fraunces'] font-bold text-[36px] tracking-tight lowercase text-white">
                  cadence
                </span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#b8f27c] shadow-[0_0_12px_rgba(184,242,124,0.9)]" />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-6 text-[16px] text-white/80">
              <div className="space-y-3 flex flex-col">
                <a href="#home" className="hover:text-[#b8f27c] transition-colors">
                  Home
                </a>
                <a href="#about" className="hover:text-[#b8f27c] transition-colors">
                  About
                </a>
                <a href="#how-it-works" className="hover:text-[#b8f27c] transition-colors">
                  How It Works
                </a>
                <a href="#testimonials" className="hover:text-[#b8f27c] transition-colors">
                  Member Stories
                </a>
                <a href="#pricing" className="hover:text-[#b8f27c] transition-colors">
                  Events
                </a>
              </div>

              <div className="space-y-3 flex flex-col">
                <a href="#faq" className="hover:text-[#b8f27c] transition-colors">
                  FAQ
                </a>
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    onOpenModal('apply');
                  }}
                  onMouseEnter={() => soundEngine.playHover()}
                  className="text-left hover:text-[#b8f27c] transition-colors cursor-pointer"
                >
                  Contact
                </button>
                <a href="#home" className="hover:text-[#b8f27c] transition-colors">
                  Privacy Policy
                </a>
                <a href="#home" className="hover:text-[#b8f27c] transition-colors">
                  Terms of Service
                </a>
              </div>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-3">
              {[
                { icon: Globe, label: 'Website' },
                { icon: Share2, label: 'Community' },
                { icon: MessageCircle, label: 'Discussions' },
                { icon: Mail, label: 'Email' },
              ].map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#home"
                  aria-label={label}
                  className="w-10 h-10 rounded-xl border border-white/15 bg-white/5 flex items-center justify-center text-white/80 hover:bg-[#b8f27c] hover:text-[#0b1612] hover:border-[#b8f27c] transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>

            <p className="text-[14px] leading-[1.6] text-white/60">
              © 2026 Cadence Collective. All rights reserved.
              <br />
              Powered by connection, clarity, and community.
            </p>
          </div>

          {/* Right Side: Highlighted CTA Card */}
          <div className="lg:col-span-7 flex items-center">
            <div className="w-full rounded-[28px] bg-gradient-to-br from-[#c6f38b] via-[#b8ee7c] to-[#9fe670] bg-arch-grid-accent text-[#0b1612] p-8 sm:p-12 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              <div className="relative z-10 max-w-[480px]">
                <h3 className="font-['Fraunces'] text-[34px] sm:text-[42px] leading-tight text-[#0b1612]">
                  Let’s Get <span className="italic font-bold">Started!</span>
                </h3>

                <p className="mt-4 text-[17px] leading-[1.55] text-[#0b1612]/80">
                  Join a supportive circle of minds and start growing with intention.
                </p>
                <p className="mt-4 text-[17px] leading-[1.55] text-[#0b1612]/80">
                  There’s a seat at the table waiting for you.
                </p>

                <button
                  onClick={() => {
                    soundEngine.playClick();
                    onOpenModal('apply');
                  }}
                  onMouseEnter={() => soundEngine.playHover()}
                  className="mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#0b1612] text-white text-[16px] font-medium hover:bg-[#172b24] shadow-[0_10px_28px_rgba(11,22,18,0.35)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
                >
                  Join Cadence
                  <ArrowUpRight className="w-4 h-4 text-[#b8f27c]" />
                </button>
              </div>

              {/* Decorative Stars */}
              <StarDecor
                variant="outline"
                className="hidden sm:block absolute -bottom-8 right-10 w-36 h-36 text-[#0b1612]/80 rotate-12"
              />
              <StarDecor
                variant="filled"
                className="hidden sm:block absolute bottom-4 right-28 w-20 h-20 text-[#0b1612] -rotate-12"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
