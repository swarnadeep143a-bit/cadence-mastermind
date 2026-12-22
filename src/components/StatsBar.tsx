import React from 'react';

const stats = [
  {
    value: '82%',
    label: 'of members say they gained clarity within the first 2 sessions',
  },
  {
    value: '93%',
    label: 'report feeling more accountable to their weekly goals',
  },
  {
    value: '6',
    label: '6-person circles. The sweet spot for focused, diverse conversations.',
  },
  {
    value: '1,200+',
    label: 'hours of facilitated mastermind sessions hosted',
  },
  {
    value: '75%',
    label: 'return for a second cycle with their core circle',
  },
];

export const StatsBar: React.FC = () => {
  return (
    <section className="py-6 px-4 sm:px-8">
      <div className="max-w-[1360px] mx-auto rounded-[24px] border border-white/15 bg-[#101c18]/90 backdrop-blur-md px-6 py-8 sm:px-10 shadow-[0_12px_40px_rgba(0,0,0,0.4)]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-0 lg:divide-x lg:divide-white/10">
          {stats.map((stat, idx) => (
            <div
              key={stat.value}
              className={`flex flex-col justify-between ${
                idx > 0 ? 'lg:pl-8' : ''
              } ${idx < stats.length - 1 ? 'lg:pr-6' : ''}`}
            >
              <span className="font-['Fraunces'] font-bold text-[36px] sm:text-[42px] leading-none text-[#b8f27c] tracking-tight">
                {stat.value}
              </span>
              <p className="mt-3 text-[14px] leading-[1.45] text-[#9eb0a7]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
