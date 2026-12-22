import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { soundEngine } from '../utils/sound';

const faqItems = [
  {
    question: 'HOW DO THE GROUP SESSIONS WORK?',
    answer:
      'Each session takes place live on video and follows a guided structure, including check-ins, goal sharing, and peer feedback. You’ll always know what to expect.',
  },
  {
    question: 'IS THERE A LONG-TERM COMMITMENT?',
    answer:
      'No long-term lock-in. Memberships renew monthly, though we recommend committing to at least one 90-day cycle to build real momentum with your circle.',
  },
  {
    question: 'CAN I JOIN FROM ANYWHERE?',
    answer:
      'Yes! Cadence circles are 100% remote and matched across compatible time zones in North America, Europe, and APAC.',
  },
  {
    question: 'WHO ARE THE OTHER MEMBERS?',
    answer:
      'Founders, indie builders, creative directors, and senior operators who are actively shipping and value candid, ego-free peer feedback.',
  },
  {
    question: 'WHAT IF I CAN’T MAKE A LIVE SESSION?',
    answer:
      'You can share your async update ahead of time in your circle’s private space, and review the optional session recap & action items afterward.',
  },
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-[1360px] mx-auto">
        {/* Header + Illustration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-12">
          <div className="lg:col-span-6">
            <p className="font-['Space_Grotesk'] text-[13px] font-semibold uppercase tracking-[0.18em] text-[#5eead4] mb-3">
              Need More Info?
            </p>
            <h2 className="font-['Fraunces'] text-[40px] sm:text-[56px] lg:text-[64px] leading-[1.08] tracking-[-0.02em] text-[#f2f6f3]">
              Frequently Asked
              <br />
              <span className="italic font-bold text-[#b8f27c]">Questions</span>
            </h2>
          </div>

          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <img
              src="./assets/faq-illustration.png"
              alt="Illustration of community members"
              className="w-full max-w-[460px] h-auto object-contain invert mix-blend-screen opacity-90"
            />
          </div>
        </div>

        {/* 2-Column Accordion Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">
          {faqItems.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className={`rounded-[24px] border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-arch-grid-accent border-[#b8f27c]/40 glow-sage'
                    : 'bg-[#101c18]/90 backdrop-blur-md border-white/15 hover:border-[#b8f27c]/40'
                }`}
              >
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setOpenIndex(isOpen ? null : idx);
                  }}
                  onMouseEnter={() => soundEngine.playHover()}
                  className="w-full px-7 sm:px-9 py-6 sm:py-7 flex items-center justify-between gap-4 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span
                    className={`font-['Space_Grotesk'] text-[14px] sm:text-[15px] font-semibold uppercase tracking-[0.12em] ${
                      isOpen ? 'text-[#070d0b]' : 'text-[#f2f6f3]'
                    }`}
                  >
                    {item.question}
                  </span>
                  <span
                    className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 ${
                      isOpen
                        ? 'border-[#070d0b]/25 bg-white/50 text-[#070d0b]'
                        : 'border-white/20 bg-white/5 text-[#b8f27c]'
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-7 sm:px-9 pb-7 text-[16px] leading-[1.6] text-[#070d0b]/85">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
