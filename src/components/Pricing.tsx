import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { soundEngine } from '../utils/sound';

interface PricingProps {
  onSelectPlan: (planName: string) => void;
}

const plans = [
  {
    name: 'Starter',
    subtitle: 'PERFECT FOR TRYING THINGS OUT.',
    price: '€49',
    period: '/mo',
    features: [
      '2 group sessions/month',
      'Community access',
      'Session summaries',
      'Private messaging',
    ],
    cta: 'Join Now',
    highlighted: false,
  },
  {
    name: 'Growth',
    subtitle: 'OUR MOST POPULAR MEMBERSHIP.',
    price: '€89',
    period: '/mo',
    features: [
      'Weekly group sessions',
      'Goal-tracking tools',
      'Full community access',
      'Access to recordings',
      'Priority support',
    ],
    cta: 'Start Growing',
    highlighted: true,
  },
  {
    name: 'Circle+',
    subtitle: 'FOR FULL SUPPORT & 1:1 COACHING',
    price: '€149',
    period: '/mo',
    features: [
      'Everything in Growth',
      'Monthly 1:1 coaching',
      'Personalized session recaps',
      'VIP Q&A calls',
      'Early event access',
    ],
    cta: 'Join Circle+',
    highlighted: false,
  },
];

export const Pricing: React.FC<PricingProps> = ({ onSelectPlan }) => {
  return (
    <section id="pricing" className="py-20 sm:py-28 px-4 sm:px-8 relative">
      <div className="max-w-[1360px] mx-auto">
        {/* Header */}
        <div className="text-center max-w-[600px] mx-auto mb-14 sm:mb-16">
          <p className="font-['Space_Grotesk'] text-[13px] font-semibold uppercase tracking-[0.18em] text-[#5eead4] mb-3">
            Pricing
          </p>
          <h2 className="font-['Fraunces'] text-[40px] sm:text-[56px] lg:text-[64px] leading-[1.08] tracking-[-0.02em] text-[#f2f6f3]">
            <span className="italic font-bold text-[#b8f27c]">Plans</span> That Fit You
          </h2>
        </div>

        {/* 3-Column Pricing Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-[28px] p-8 sm:p-10 flex flex-col justify-between text-center transition-all duration-300 ${
                plan.highlighted
                  ? 'bg-arch-grid-accent border border-[#b8f27c]/40 glow-sage lg:-translate-y-2 text-[#070d0b]'
                  : 'bg-[#101c18]/90 backdrop-blur-md border border-white/15 glow-card-hover text-[#f2f6f3]'
              }`}
            >
              <div>
                <h3
                  className={`font-['Fraunces'] font-bold text-[34px] ${
                    plan.highlighted ? 'text-[#070d0b]' : 'text-[#f2f6f3]'
                  }`}
                >
                  {plan.name}
                </h3>
                <p
                  className={`mt-2 font-['Space_Grotesk'] text-[12px] font-semibold uppercase tracking-[0.14em] ${
                    plan.highlighted ? 'text-[#070d0b]/75' : 'text-[#5eead4]'
                  }`}
                >
                  {plan.subtitle}
                </p>

                <div className="mt-6 mb-8 flex items-baseline justify-center">
                  <span
                    className={`font-['Fraunces'] font-bold text-[48px] sm:text-[54px] leading-none ${
                      plan.highlighted ? 'text-[#070d0b]' : 'text-[#f2f6f3]'
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={`font-['Fraunces'] text-[24px] ml-0.5 ${
                      plan.highlighted ? 'text-[#070d0b]/80' : 'text-[#9eb0a7]'
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>

                <ul
                  className={`space-y-3.5 text-[16px] mb-10 ${
                    plan.highlighted ? 'text-[#070d0b]/85' : 'text-[#9eb0a7]'
                  }`}
                >
                  {plan.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    onSelectPlan(plan.name);
                  }}
                  onMouseEnter={() => soundEngine.playHover()}
                  className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-[16px] font-medium hover:-translate-y-0.5 transition-all duration-300 cursor-pointer ${
                    plan.highlighted
                      ? 'bg-[#070d0b] text-white hover:bg-[#13261f] shadow-[0_12px_28px_-8px_rgba(7,13,11,0.5)]'
                      : 'bg-[#b8f27c] text-[#070d0b] hover:bg-[#ccf796] shadow-[0_10px_28px_-8px_rgba(184,242,124,0.35)] font-semibold'
                  }`}
                >
                  {plan.cta}
                  <ArrowUpRight
                    className={`w-4 h-4 ${
                      plan.highlighted ? 'text-[#b8f27c]' : 'text-[#070d0b]'
                    }`}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
