import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { StarDecor } from './StarDecor';
import { soundEngine } from '../utils/sound';

interface HeroProps {
  onOpenModal: (mode: 'apply' | 'login') => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenModal }) => {
  return (
    <section id="home" className="pt-8 pb-6 px-4 sm:px-8">
      <div className="max-w-[1360px] mx-auto relative overflow-hidden rounded-[36px] bg-gradient-to-br from-[#c6f38b] via-[#b8ee7c] to-[#9fe670] bg-arch-grid-accent glow-sage border border-[#0b1612]/12 px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
        {/* Ambient Radial Glow Orbs */}
        <div
          className="pointer-events-none absolute -top-28 -left-28 w-[420px] h-[420px] rounded-full bg-white/45 blur-3xl animate-pulse-glow"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 right-12 w-[480px] h-[480px] rounded-full bg-[#4ade80]/30 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-7">
            <h1 className="font-['Fraunces'] text-[44px] sm:text-[60px] lg:text-[74px] leading-[1.04] tracking-[-0.02em] text-[#0b1612]">
              <span className="italic font-bold">Level Up</span> with a
              <br />
              Curated Mastermind
              <br />
              Circle
            </h1>

            <p className="text-[17px] sm:text-[19px] leading-[1.6] text-[#0b1612]/80 max-w-[540px]">
              Cadence connects ambitious founders, creatives, and operators into small, handpicked
              groups for candid feedback, strategy sessions, and real accountability.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => {
                  soundEngine.playClick();
                  onOpenModal('apply');
                }}
                onMouseEnter={() => soundEngine.playHover()}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#0b1612] text-white text-[16px] font-medium hover:bg-[#172b24] shadow-[0_12px_30px_-8px_rgba(11,22,18,0.45)] hover:shadow-[0_16px_36px_-6px_rgba(11,22,18,0.6)] hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                Apply Now
                <ArrowUpRight className="w-4 h-4 text-[#b8f27c]" />
              </button>

              <a
                href="#how-it-works"
                onClick={() => soundEngine.playClick()}
                onMouseEnter={() => soundEngine.playHover()}
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl border border-[#0b1612]/30 bg-white/40 backdrop-blur-sm text-[#0b1612] text-[16px] font-medium hover:bg-white/75 hover:border-[#0b1612]/60 transition-all duration-300"
              >
                Learn How It Works
              </a>
            </div>

            {/* Social Proof */}
            <div className="pt-2 space-y-0.5">
              <p className="text-[14px] font-bold text-[#0b1612] tracking-wide">
                4.9★ average rating
              </p>
              <p className="text-[14px] text-[#0b1612]/70">
                Feedback from real members across 1,200+ sessions.
              </p>
            </div>
          </div>

          {/* Right Column: Layered Photo Frame & Floating Pills */}
          <div className="lg:col-span-5 relative flex items-center justify-center py-4 lg:py-0">
            <div className="relative w-full max-w-[440px] aspect-[4/5]">
              {/* Offset Architectural Frame Strokes */}
              <div
                className="hidden sm:block absolute -top-5 -left-5 w-full h-[88%] rounded-[24px] border border-[#0b1612]/40 pointer-events-none"
                aria-hidden="true"
              />
              <div
                className="hidden sm:block absolute -bottom-5 -right-5 w-[72%] h-[78%] rounded-[24px] border border-[#0b1612]/40 pointer-events-none"
                aria-hidden="true"
              />

              {/* Main Photo */}
              <div className="relative w-full h-full rounded-[24px] overflow-hidden shadow-[0_24px_60px_-12px_rgba(11,22,18,0.35)] border border-[#0b1612]/15 bg-[#0b1612]">
                <img
                  src="./assets/hero-circle.jpg"
                  alt="Members collaborating around a table"
                  className="w-full h-full object-cover photo-editorial hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0b1612]/30 via-transparent to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              {/* Decorative Stars */}
              <StarDecor
                variant="outline"
                className="absolute -top-10 -left-10 w-24 h-24 text-[#0b1612] animate-float-alt drop-shadow-[0_0_16px_rgba(255,255,255,0.6)]"
              />
              <StarDecor
                variant="four-point"
                className="absolute top-12 left-6 w-10 h-10 text-white/90 drop-shadow-md"
              />
              <StarDecor
                variant="four-point"
                className="absolute bottom-14 right-6 w-14 h-14 text-white/85 drop-shadow-md"
              />

              {/* Floating Pill Tags */}
              <div className="absolute top-10 -right-3 sm:-right-6 px-5 py-2.5 rounded-full bg-white/90 backdrop-blur-md border border-[#0b1612]/15 shadow-[0_10px_25px_rgba(11,22,18,0.12)] text-[14px] font-medium text-[#0b1612] animate-float-slow">
                Fresh insights.
              </div>

              <div className="absolute bottom-24 left-6 sm:left-10 px-5 py-2.5 rounded-full bg-white/90 backdrop-blur-md border border-[#0b1612]/15 shadow-[0_10px_25px_rgba(11,22,18,0.12)] text-[14px] font-medium text-[#0b1612] animate-float-alt">
                Collective growth.
              </div>

              <div className="absolute bottom-7 -left-3 sm:-left-6 px-5 py-2.5 rounded-full bg-[#0b1612] text-[#ccf796] border border-[#ccf796]/30 shadow-[0_12px_30px_rgba(11,22,18,0.3)] text-[14px] font-medium animate-float-slow">
                Real conversations.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
