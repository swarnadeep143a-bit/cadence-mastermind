import React from 'react';
import { StarDecor } from './StarDecor';

const pillars = [
  {
    title: 'SMALL, HANDPICKED CIRCLES',
    description:
      'You’re matched with 5–6 peers who align with your stage, ambitions, and mindset.',
  },
  {
    title: 'REAL CONVERSATIONS',
    description:
      'No fluff. Get candid feedback, ask for help, and dissect real challenges in structured calls.',
  },
  {
    title: 'CONSISTENT GROWTH',
    description:
      'Ongoing cadence sessions to help you stay accountable, make bold moves, and ship faster.',
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-8 relative">
      {/* Subtle Ambient Glow */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[640px] h-[420px] rounded-full bg-[#5eead4]/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="max-w-[1360px] mx-auto relative z-10">
        {/* Header */}
        <div className="text-center max-w-[680px] mx-auto mb-14 sm:mb-16">
          <p className="font-['Space_Grotesk'] text-[13px] font-semibold uppercase tracking-[0.18em] text-[#5eead4] mb-3">
            What is Cadence?
          </p>
          <h2 className="font-['Fraunces'] text-[40px] sm:text-[56px] lg:text-[64px] leading-[1.08] tracking-[-0.02em] text-[#f2f6f3]">
            <span className="italic font-bold text-[#b8f27c]">Not</span> Your Typical
            <br />
            Networking Group.
          </h2>
        </div>

        {/* 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Photo */}
          <div className="lg:col-span-6 relative rounded-[28px] overflow-hidden border border-white/15 bg-[#0b1612] min-h-[420px] lg:min-h-[680px] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.6)] group">
            <img
              src="./assets/about-meeting.png"
              alt="Virtual mastermind session in progress"
              className="w-full h-full object-cover photo-editorial-bw group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-[#070d0b]/60 via-transparent to-transparent pointer-events-none"
              aria-hidden="true"
            />
            <StarDecor
              variant="four-point"
              className="absolute bottom-14 left-8 w-12 h-12 text-[#b8f27c] drop-shadow-[0_0_16px_rgba(184,242,124,0.7)]"
            />
            <StarDecor
              variant="four-point"
              className="absolute bottom-6 left-20 w-16 h-16 text-[#5eead4]/85 drop-shadow-md"
            />
          </div>

          {/* Right Cards */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-5">
            {/* Intro Summary Card */}
            <div className="rounded-[24px] border border-white/15 bg-[#101c18]/90 backdrop-blur-md p-7 sm:p-9 glow-card-hover">
              <p className="text-[17px] sm:text-[18px] leading-[1.6] text-[#f2f6f3]">
                Cadence is a curated mastermind collective that brings together driven builders in
                intimate circles for deep conversation, honest feedback, and collective
                accountability.
              </p>
            </div>

            {/* Feature Pillars */}
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-[24px] border border-white/15 bg-[#101c18]/90 backdrop-blur-md p-7 sm:p-9 glow-card-hover flex-1 flex flex-col justify-center"
              >
                <h3 className="font-['Space_Grotesk'] text-[14px] font-semibold uppercase tracking-[0.14em] text-[#f2f6f3] mb-2.5 flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#b8f27c] shadow-[0_0_12px_rgba(184,242,124,0.9)]" />
                  {pillar.title}
                </h3>
                <p className="text-[16px] sm:text-[17px] leading-[1.55] text-[#9eb0a7]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
