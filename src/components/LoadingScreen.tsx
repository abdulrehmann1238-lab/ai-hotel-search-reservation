import React, { useEffect, useState } from 'react';

export const LoadingScreen: React.FC = () => {
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem('tse_intro_seen');
    } catch {
      return false;
    }
  });
  const [fading, setFading] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const fadeTimer = setTimeout(() => setFading(true), 1200);
    const hideTimer = setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem('tse_intro_seen', '1');
      } catch {
        // ignore
      }
    }, 1600);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F8F7F3] transition-opacity duration-400 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-live="polite"
      aria-label="Loading The Stay Edit"
    >
      <div className="flex flex-col items-center gap-6 animate-fade-up">
        <svg
          width="56"
          height="56"
          viewBox="0 0 56 56"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle
            cx="28"
            cy="28"
            r="25"
            stroke="#D5C4A1"
            strokeWidth="1.25"
            className="animate-draw-circle"
          />
          <path
            d="M20 34V24L28 18L36 24V34H20Z"
            stroke="#243C35"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <line x1="28" y1="26" x2="28" y2="34" stroke="#243C35" strokeWidth="1.5" />
        </svg>

        <div className="text-center">
          <h1 className="font-editorial text-3xl md:text-4xl tracking-[0.14em] text-[#243C35]">
            THE STAY EDIT
          </h1>
          <p className="mt-2.5 text-xs uppercase tracking-[0.22em] text-[#85877F]">
            Preparing your next stay...
          </p>
        </div>

        <div className="w-36 h-[2px] bg-[#EAE4D9] rounded-full overflow-hidden">
          <div className="h-full bg-[#243C35] rounded-full animate-[fadeIn_1.2s_ease-in-out_forwards] w-full origin-left" />
        </div>
      </div>
    </div>
  );
};
