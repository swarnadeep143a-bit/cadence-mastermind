import React from 'react';

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const facilitators = [
  {
    name: 'Amira Sullivan',
    role: 'CREATIVE STRATEGIST & GROUP FACILITATOR',
    bio: 'With over a decade of guiding creative professionals, Amira brings clarity, structure, and a spark of inspiration to every session.',
    image: './assets/facilitator-1.png',
  },
  {
    name: 'Lucas Varela',
    role: 'ACCOUNTABILITY COACH & SOLOPRENEUR',
    bio: 'Lucas helps members stay focused and follow through with intention. His calm energy and practical tools make progress feel possible.',
    image: './assets/facilitator-2.png',
  },
  {
    name: 'Elena Morozova',
    role: 'MINDSET COACH & COMMUNITY BUILDER',
    bio: 'Elena supports members through thoughtful reflection and honest conversation. Her strength lies in helping people see the bigger picture.',
    image: './assets/facilitator-3.png',
  },
  {
    name: 'Jason Kim',
    role: 'STARTUP MENTOR & STRATEGIC THINKER',
    bio: 'With a background in tech and coaching, Jason brings sharp insight and a deep belief in peer-led growth. He’s known for asking just the right questions.',
    image: './assets/facilitator-4.png',
  },
];

export const Facilitators: React.FC = () => {
  return (
    <section className="py-20 sm:py-28 px-4 sm:px-8">
      <div className="max-w-[1360px] mx-auto">
        {/* Header */}
        <div className="text-center max-w-[640px] mx-auto mb-14 sm:mb-16">
          <p className="font-['Space_Grotesk'] text-[13px] font-semibold uppercase tracking-[0.18em] text-[#5eead4] mb-3">
            Your Hosts &amp; Guides
          </p>
          <h2 className="font-['Fraunces'] text-[40px] sm:text-[56px] lg:text-[64px] leading-[1.08] tracking-[-0.02em] text-[#f2f6f3]">
            Meet Your
            <br />
            <span className="italic font-bold text-[#b8f27c]">Facilitators</span>
          </h2>
        </div>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {facilitators.map((person) => (
            <article key={person.name} className="group flex flex-col">
              {/* Portrait */}
              <div className="aspect-square rounded-[24px] overflow-hidden border border-white/15 bg-[#101c18] mb-6 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.5)] group-hover:shadow-[0_20px_44px_-12px_rgba(184,242,124,0.28)] group-hover:border-[#b8f27c]/40 transition-all duration-300">
                <img
                  src={person.image}
                  alt={person.name}
                  className="w-full h-full object-cover photo-editorial-bw group-hover:scale-105"
                />
              </div>

              <h3 className="font-['Fraunces'] font-bold text-[28px] leading-tight text-[#f2f6f3]">
                {person.name}
              </h3>

              <p className="mt-2 font-['Space_Grotesk'] text-[12px] font-semibold uppercase tracking-[0.12em] text-[#5eead4] min-h-[36px]">
                {person.role}
              </p>

              <p className="mt-3 text-[15px] leading-[1.6] text-[#9eb0a7] flex-1">
                {person.bio}
              </p>

              <a
                href="#home"
                aria-label={`${person.name} on LinkedIn`}
                className="mt-5 inline-flex items-center justify-center w-9 h-9 rounded-lg border border-white/15 bg-[#101c18] text-[#f2f6f3] hover:bg-[#b8f27c] hover:text-[#070d0b] hover:border-[#b8f27c] transition-colors"
              >
                <LinkedInIcon />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
