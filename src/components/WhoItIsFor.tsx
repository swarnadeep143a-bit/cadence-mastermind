import React from 'react';

const forYouTags = [
  { text: 'You’re an entrepreneur, solopreneur, or creative builder' },
  { text: 'You crave honest feedback and outside perspective' },
  { text: 'You want to help others while evolving yourself' },
  { text: 'You value real conversations over shallow networking' },
];

const notForYouTags = [
  { text: 'You’re just looking to promote your business' },
  { text: 'You can’t commit to regular attendance' },
  { text: 'You’re not open to giving or receiving feedback' },
  { text: 'You prefer passive learning to active participation' },
];

export const WhoItIsFor: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-8 relative">
      <div className="max-w-[1360px] mx-auto">
        {/* Header */}
        <div className="text-center max-w-[640px] mx-auto mb-14 sm:mb-16">
          <p className="font-['Space_Grotesk'] text-[13px] font-semibold uppercase tracking-[0.18em] text-[#5eead4] mb-3">
            Who It’s For
          </p>
          <h2 className="font-['Fraunces'] text-[40px] sm:text-[56px] lg:text-[64px] leading-[1.08] tracking-[-0.02em] text-[#f2f6f3]">
            Made for People
            <br />
            <span className="italic font-bold text-[#b8f27c]">Like You</span>
          </h2>
        </div>

        {/* 2-Column Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Card: For You */}
          <div className="rounded-[28px] bg-arch-grid-accent border border-[#b8f27c]/30 p-8 sm:p-12 glow-sage flex flex-col justify-between min-h-[720px] relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="font-['Fraunces'] text-[30px] sm:text-[36px] text-[#070d0b] mb-8">
                This <span className="italic font-bold">Is</span> for You If...
              </h3>

              <div className="flex flex-col items-start gap-3.5">
                {forYouTags.map((tag) => (
                  <div
                    key={tag.text}
                    className="inline-flex items-center px-5 py-3 rounded-full bg-white/85 backdrop-blur-sm border border-[#070d0b]/20 text-[15px] font-medium text-[#070d0b] shadow-sm hover:scale-[1.02] transition-transform"
                  >
                    {tag.text}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 flex justify-center">
              <img
                src="./assets/for-you-illustration.png"
                alt="Collaborators shaking hands"
                className="w-full max-w-[440px] h-auto object-contain mix-blend-multiply"
              />
            </div>
          </div>

          {/* Right Card: NOT For You */}
          <div className="rounded-[28px] bg-[#101c18]/90 backdrop-blur-md border border-white/15 p-8 sm:p-12 flex flex-col justify-between min-h-[720px] relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
            <div className="relative z-10">
              <h3 className="font-['Fraunces'] text-[30px] sm:text-[36px] text-[#f2f6f3] mb-6">
                This Is <span className="italic font-bold text-[#5eead4]">NOT</span> for You If...
              </h3>
            </div>

            <div className="my-6 flex justify-center">
              <img
                src="./assets/not-for-you-illustration.png"
                alt="Person distracted on couch"
                className="w-full max-w-[440px] h-auto object-contain invert mix-blend-screen opacity-90"
              />
            </div>

            <div className="flex flex-col items-start gap-3.5 relative z-10">
              {notForYouTags.map((tag) => (
                <div
                  key={tag.text}
                  className="inline-flex items-center px-5 py-3 rounded-full bg-[#070d0b]/80 border border-white/15 text-[15px] font-medium text-[#f2f6f3]/85 hover:border-[#5eead4]/50 transition-colors"
                >
                  {tag.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
