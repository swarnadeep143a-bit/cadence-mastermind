import React from 'react';

const testimonials = [
  {
    quote:
      '“I joined on a whim, but Cadence has become a constant in my growth. Everyone brings such honest energy — I leave every session clearer and more focused.”',
    author: '— Taylor B. / Creative Coach',
  },
  {
    quote:
      '“It’s rare to find a space that’s this structured and this human. I’ve made more progress in 3 months than I had in a year alone.”',
    author: '— Samir R. / Indie Developer',
  },
  {
    quote:
      '“The feedback is gold. Supportive, but not sugarcoated. I always feel seen and challenged in the best way.”',
    author: '— Renee L. / Marketing Strategist',
  },
  {
    quote:
      '“I used to overthink every move in my studio. Now I have a circle that keeps me grounded, focused, and—honestly—excited to show up.”',
    author: '— Alex M. / Design Founder',
  },
  {
    quote:
      '“This isn’t just another online group — it feels like a dedicated advisory team. The accountability has helped me ship consistently.”',
    author: '— Jordan K. / Product Illustrator',
  },
];

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 sm:py-28 px-4 sm:px-8 relative">
      {/* Subtle Ambient Glow */}
      <div
        className="pointer-events-none absolute top-1/3 right-12 w-[460px] h-[460px] rounded-full bg-[#b8f27c]/10 blur-[130px]"
        aria-hidden="true"
      />

      <div className="max-w-[1360px] mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Top-Left Cell: Heading */}
          <div className="flex flex-col justify-center py-4 lg:pr-6">
            <p className="font-['Space_Grotesk'] text-[13px] font-semibold uppercase tracking-[0.18em] text-[#5eead4] mb-3">
              Testimonials
            </p>
            <h2 className="font-['Fraunces'] text-[40px] sm:text-[54px] lg:text-[60px] leading-[1.08] tracking-[-0.02em] text-[#f2f6f3]">
              What Our
              <br />
              Members <span className="italic font-bold text-[#b8f27c]">Are</span>
              <br />
              Saying
            </h2>
          </div>

          {/* 5 Testimonial Cards */}
          {testimonials.map((item) => (
            <div
              key={item.author}
              className="rounded-[24px] bg-[#101c18]/90 backdrop-blur-md border border-white/15 p-8 sm:p-10 flex flex-col justify-between min-h-[280px] glow-card-hover"
            >
              <p className="text-[17px] leading-[1.6] text-[#f2f6f3]/90">
                {item.quote}
              </p>
              <p className="mt-8 text-[15px] font-medium text-[#b8f27c]">
                {item.author}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
