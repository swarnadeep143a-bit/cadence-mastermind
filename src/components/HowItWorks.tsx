import React from 'react';
import { StarDecor } from './StarDecor';

const includedItems = [
  'Private online community',
  'Goal-tracking and reflection tools',
  'Access to session recordings (optional for privacy)',
  'Session prep templates & prompts',
  'Library of expert resources',
];

export const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 px-4 sm:px-8 relative overflow-hidden">
      <div className="max-w-[1360px] mx-auto relative">
        {/* Top Header + Decorative Stars */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-[660px]">
            <p className="font-['Space_Grotesk'] text-[13px] font-semibold uppercase tracking-[0.18em] text-[#5eead4] mb-3">
              How It Works
            </p>
            <h2 className="font-['Fraunces'] text-[40px] sm:text-[56px] lg:text-[64px] leading-[1.08] tracking-[-0.02em] text-[#f2f6f3]">
              From Application to
              <br />
              Transformation —
              <br />
              <span className="italic font-bold text-[#b8f27c]">Step by Step</span>
            </h2>
          </div>

          {/* Decorative Geometric Star Cluster */}
          <div className="hidden lg:block relative w-[320px] h-[180px] pointer-events-none select-none">
            <StarDecor
              variant="outline"
              className="absolute -top-12 right-0 w-56 h-56 text-[#b8f27c]/45 animate-float-slow"
            />
            <StarDecor
              variant="outline"
              className="absolute top-14 right-24 w-28 h-28 text-[#5eead4]/55 animate-float-alt"
            />
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {/* Step 01 - Highlighted Accent Card */}
          <div className="rounded-[24px] bg-arch-grid-accent border border-[#b8f27c]/30 p-8 sm:p-9 glow-sage glow-card-hover flex flex-col justify-between min-h-[250px]">
            <div className="flex items-baseline gap-4 mb-5">
              <span className="font-['Fraunces'] font-bold text-[48px] leading-none text-[#070d0b]">
                01
              </span>
              <h3 className="font-['Space_Grotesk'] text-[14px] font-bold uppercase tracking-[0.12em] text-[#070d0b]">
                Apply Online
              </h3>
            </div>
            <p className="text-[16px] leading-[1.55] text-[#070d0b]/85">
              Tell us about your goals, background, and what kind of support you’re seeking.
            </p>
          </div>

          {/* Step 02 */}
          <div className="rounded-[24px] bg-[#101c18]/90 backdrop-blur-md border border-white/15 p-8 sm:p-9 glow-card-hover flex flex-col justify-between min-h-[250px] relative">
            <div className="flex items-baseline gap-4 mb-5">
              <span className="font-['Fraunces'] font-bold text-[48px] leading-none text-[#b8f27c]">
                02
              </span>
              <h3 className="font-['Space_Grotesk'] text-[14px] font-bold uppercase tracking-[0.12em] text-[#f2f6f3]">
                Get Matched
              </h3>
            </div>
            <p className="text-[16px] leading-[1.55] text-[#9eb0a7]">
              We carefully place you in a mastermind circle of 5–6 aligned members.
            </p>
          </div>

          {/* Decorative Star in empty top-right slot on lg */}
          <div className="hidden lg:flex items-center justify-center relative pointer-events-none">
            <StarDecor
              variant="outline"
              className="w-40 h-40 text-[#b8f27c]/45 -translate-y-4 translate-x-4"
            />
            <StarDecor
              variant="filled"
              className="w-24 h-24 text-[#b8f27c] absolute bottom-0 left-10 drop-shadow-[0_0_28px_rgba(184,242,124,0.45)]"
            />
          </div>

          {/* Tall Left Photo spanning 2 rows on lg */}
          <div className="md:col-span-2 lg:col-span-1 lg:row-span-2 rounded-[24px] overflow-hidden border border-white/15 bg-[#0b1612] min-h-[340px] lg:min-h-full shadow-[0_20px_50px_-12px_rgba(0,0,0,0.55)] group">
            <img
              src="./assets/how-it-works-call.png"
              alt="Member joining a video mastermind session"
              className="w-full h-full object-cover photo-editorial group-hover:scale-105"
            />
          </div>

          {/* Step 03 */}
          <div className="rounded-[24px] bg-[#101c18]/90 backdrop-blur-md border border-white/15 p-8 sm:p-9 glow-card-hover flex flex-col justify-between min-h-[250px]">
            <div className="flex items-baseline gap-4 mb-5">
              <span className="font-['Fraunces'] font-bold text-[48px] leading-none text-[#5eead4]">
                03
              </span>
              <h3 className="font-['Space_Grotesk'] text-[14px] font-bold uppercase tracking-[0.12em] text-[#f2f6f3]">
                Join Bi-Weekly Sessions
              </h3>
            </div>
            <p className="text-[16px] leading-[1.55] text-[#9eb0a7]">
              Meet over video for structured, focused conversations led by a trained host.
            </p>
          </div>

          {/* Step 04 */}
          <div className="rounded-[24px] bg-[#101c18]/90 backdrop-blur-md border border-white/15 p-8 sm:p-9 glow-card-hover flex flex-col justify-between min-h-[250px]">
            <div className="flex items-baseline gap-4 mb-5">
              <span className="font-['Fraunces'] font-bold text-[48px] leading-none text-[#b8f27c]">
                04
              </span>
              <h3 className="font-['Space_Grotesk'] text-[14px] font-bold uppercase tracking-[0.12em] text-[#f2f6f3]">
                Grow With Accountability
              </h3>
            </div>
            <p className="text-[16px] leading-[1.55] text-[#9eb0a7]">
              Set goals, stay on track, and get continuous feedback from your circle.
            </p>
          </div>

          {/* What's Included Wide Card */}
          <div className="md:col-span-2 rounded-[24px] bg-[#0d1714] bg-arch-grid-dark text-[#f2f6f3] border border-[#5eead4]/25 p-8 sm:p-10 glow-dark flex flex-col justify-center min-h-[230px]">
            <p className="font-['Space_Grotesk'] text-[13px] font-semibold uppercase tracking-[0.16em] text-[#5eead4] mb-5">
              What’s Included
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3 text-[16px] sm:text-[17px] text-[#f2f6f3]/90">
              {includedItems.map((item, index) => (
                <React.Fragment key={item}>
                  <span>{item}</span>
                  {index < includedItems.length - 1 && (
                    <span
                      className="w-2 h-2 rounded-full bg-[#b8f27c] shadow-[0_0_10px_rgba(184,242,124,0.9)] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
