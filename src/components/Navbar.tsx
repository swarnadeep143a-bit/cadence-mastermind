import React, { useState } from 'react';
import { Menu, Volume2, VolumeX, X } from 'lucide-react';
import { soundEngine } from '../utils/sound';

interface NavbarProps {
  onOpenModal: (mode: 'apply' | 'login') => void;
}

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Member stories', href: '#testimonials' },
  { label: 'Events', href: '#pricing' },
];

export const Navbar: React.FC<NavbarProps> = ({ onOpenModal }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(true);

  const handleToggleSound = () => {
    const next = soundEngine.toggle();
    setSoundOn(next);
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-[#070d0b]/85 border-b border-white/10">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-20 flex items-center justify-between">
        {/* Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2 group focus:outline-none"
        >
          <span className="font-['Fraunces'] font-bold text-[30px] sm:text-[34px] tracking-tight lowercase text-[#f2f6f3] leading-none">
            cadence
          </span>
          <span
            className="w-2.5 h-2.5 rounded-full bg-[#b8f27c] shadow-[0_0_14px_rgba(184,242,124,0.95)] group-hover:scale-125 transition-transform"
            aria-hidden="true"
          />
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[15px] font-medium text-[#f2f6f3]/75 hover:text-[#b8f27c] transition-colors relative after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#b8f27c] hover:after:w-full after:transition-all after:duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleToggleSound}
            aria-label={soundOn ? 'Mute UI sound effects' : 'Enable UI sound effects'}
            title={soundOn ? 'Sound On' : 'Sound Off'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/15 bg-white/5 text-[#f2f6f3]/80 hover:text-[#b8f27c] hover:border-[#b8f27c]/40 transition-all duration-300 cursor-pointer"
          >
            {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-[#9eb0a7]" />}
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              onOpenModal('login');
            }}
            onMouseEnter={() => soundEngine.playHover()}
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-xl border border-white/20 bg-white/5 text-[#f2f6f3] text-[15px] font-medium hover:bg-[#b8f27c] hover:text-[#070d0b] hover:border-[#b8f27c] hover:shadow-[0_0_24px_rgba(184,242,124,0.35)] transition-all duration-300 cursor-pointer"
          >
            Log in
          </button>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-xl border border-white/20 text-[#f2f6f3] hover:bg-white/10 cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0b1512]/95 backdrop-blur-lg px-6 py-5 space-y-4">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-[16px] font-medium text-[#f2f6f3]/85 hover:text-[#b8f27c] py-1"
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            onClick={() => {
              setMobileOpen(false);
              onOpenModal('login');
            }}
            className="w-full py-3 rounded-xl bg-[#b8f27c] text-[#070d0b] text-[15px] font-semibold cursor-pointer"
          >
            Log in
          </button>
        </div>
      )}
    </header>
  );
};
