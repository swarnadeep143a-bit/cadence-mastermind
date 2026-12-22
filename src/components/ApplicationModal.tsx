import React, { useState } from 'react';
import { X, CheckCircle2 } from 'lucide-react';
import { soundEngine } from '../utils/sound';

interface ApplicationModalProps {
  isOpen: boolean;
  mode: 'apply' | 'login';
  selectedPlan?: string;
  onClose: () => void;
}

export const ApplicationModal: React.FC<ApplicationModalProps> = ({
  isOpen,
  mode,
  selectedPlan,
  onClose,
}) => {
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEngine.playSuccess();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#070d0b]/80 backdrop-blur-md"
      onClick={handleClose}
    >
      <div
        className="w-full max-w-[480px] rounded-[28px] bg-[#101c18] border border-white/15 p-7 sm:p-9 shadow-[0_28px_80px_rgba(0,0,0,0.65)] relative text-[#f2f6f3]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-6 right-6 w-9 h-9 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-[#f2f6f3] hover:bg-[#b8f27c] hover:text-[#070d0b] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#b8f27c] flex items-center justify-center text-[#070d0b] shadow-[0_0_24px_rgba(184,242,124,0.7)]">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="font-['Fraunces'] text-[30px] text-[#f2f6f3]">
              {mode === 'login' ? 'Welcome Back!' : 'Application Received'}
            </h3>
            <p className="text-[15px] leading-relaxed text-[#9eb0a7]">
              {mode === 'login'
                ? 'A magic sign-in link has been sent to your inbox.'
                : 'Our curation team will review your profile and match you with your next circle within 48 hours.'}
            </p>
            <button
              onClick={handleClose}
              className="mt-4 px-7 py-3 rounded-xl bg-[#b8f27c] text-[#070d0b] text-[15px] font-semibold cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <p className="font-['Space_Grotesk'] text-[12px] font-semibold uppercase tracking-[0.16em] text-[#5eead4] mb-2">
              {mode === 'login' ? 'Member Portal' : selectedPlan ? `${selectedPlan} Plan` : 'Join Cadence'}
            </p>
            <h3 className="font-['Fraunces'] text-[32px] leading-tight text-[#f2f6f3] mb-6">
              {mode === 'login' ? 'Sign in to your circle' : 'Apply for the next cohort'}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'apply' && (
                <div>
                  <label className="block text-[13px] font-medium text-[#9eb0a7] mb-1.5">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Alex Rivera"
                    className="w-full px-4 py-3 rounded-xl border border-white/15 bg-[#070d0b] text-[#f2f6f3] placeholder:text-white/30 focus:outline-none focus:border-[#b8f27c]"
                  />
                </div>
              )}

              <div>
                <label className="block text-[13px] font-medium text-[#9eb0a7] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="w-full px-4 py-3 rounded-xl border border-white/15 bg-[#070d0b] text-[#f2f6f3] placeholder:text-white/30 focus:outline-none focus:border-[#b8f27c]"
                />
              </div>

              {mode === 'apply' && (
                <div>
                  <label className="block text-[13px] font-medium text-[#9eb0a7] mb-1.5">
                    What are you building right now?
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Tell us about your current focus and goals..."
                    className="w-full px-4 py-3 rounded-xl border border-white/15 bg-[#070d0b] text-[#f2f6f3] placeholder:text-white/30 focus:outline-none focus:border-[#b8f27c] resize-none"
                  />
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#b8f27c] text-[#070d0b] text-[15px] font-semibold hover:bg-[#ccf796] shadow-[0_10px_25px_rgba(184,242,124,0.28)] transition-all cursor-pointer"
              >
                {mode === 'login' ? 'Send Magic Link' : 'Submit Application'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
