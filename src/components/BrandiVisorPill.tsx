import React from 'react';

interface BrandiVisorPillProps {
  mood?: 'delighted' | 'calibrating' | 'attentive';
  label?: string;
  size?: 'sm' | 'md';
  className?: string;
}

/**
 * Elegant architectural distillation of the Brandi Print robot character ("B-01 Press Unit"):
 * Renders the iconic rounded Midnight Navy OLED visor (#021545) with Solar Gold (#FDC803)
 * and Royal Cobalt (#0138A6) ear-cap rings, plus vector LED eyes that communicate studio state.
 */
export const BrandiVisorPill: React.FC<BrandiVisorPillProps> = ({
  mood = 'delighted',
  label,
  size = 'md',
  className = '',
}) => {
  const iconDims = size === 'sm' ? 'w-9 h-6' : 'w-11 h-7';

  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
      role={label ? undefined : 'img'}
      aria-label={label ? undefined : `B-01 Press Unit status: ${mood}`}
    >
      <svg
        viewBox="0 0 56 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconDims} shrink-0`}
        aria-hidden="true"
      >
        {/* Left & Right Solar Gold + Cobalt Headphone Rings */}
        <rect x="1" y="10" width="5" height="16" rx="2.5" fill="#FDC803" stroke="#021545" strokeWidth="1.5" />
        <rect x="50" y="10" width="5" height="16" rx="2.5" fill="#FDC803" stroke="#021545" strokeWidth="1.5" />

        {/* Porcelain Ceramic Outer Shell */}
        <rect x="5" y="3" width="46" height="30" rx="13" fill="#F8FAFE" stroke="#0138A6" strokeWidth="2" />

        {/* Top Solar Gold Crown Crest */}
        <path d="M19 4.5H37L34.5 8.5H21.5L19 4.5Z" fill="#FDC803" />

        {/* Midnight Navy OLED Visor Screen */}
        <rect x="10" y="9" width="36" height="19" rx="8.5" fill="#021545" />

        {/* Vector LED Expression */}
        <g className="visor-eye-anim">
          {mood === 'delighted' && (
            <>
              <path
                d="M16.5 18.5C17.3 15.8 20.7 15.8 21.5 18.5"
                stroke="#FFFFFF"
                strokeWidth="2.3"
                strokeLinecap="round"
              />
              <path
                d="M34.5 18.5C35.3 15.8 38.7 15.8 39.5 18.5"
                stroke="#FFFFFF"
                strokeWidth="2.3"
                strokeLinecap="round"
              />
              <path
                d="M24.8 21.8C26.2 23.6 29.8 23.6 31.2 21.8"
                stroke="#FDC803"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </>
          )}
          {mood === 'calibrating' && (
            <>
              <line x1="16" y1="18" x2="22.5" y2="18" stroke="#FDC803" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="33.5" y1="18" x2="40" y2="18" stroke="#FDC803" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="28" cy="22.5" r="1.6" fill="#DAE7FB" />
            </>
          )}
          {mood === 'attentive' && (
            <>
              <circle cx="19.5" cy="18" r="2.5" fill="#FFFFFF" />
              <circle cx="36.5" cy="18" r="2.5" fill="#FFFFFF" />
              <path
                d="M25.5 22.2C26.8 23.2 29.2 23.2 30.5 22.2"
                stroke="#DAE7FB"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </>
          )}
        </g>
      </svg>
      {label && (
        <span className="font-mono text-xs font-medium tracking-tight text-[var(--text-heading)]">
          {label}
        </span>
      )}
    </span>
  );
};

export const RegistrationCrosshair: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    className={`w-4 h-4 text-[#0138A6]/45 dark:text-[#DAE7FB]/35 pointer-events-none ${className}`}
    aria-hidden="true"
  >
    <circle cx="10" cy="10" r="5.5" stroke="currentColor" strokeWidth="1.1" />
    <line x1="10" y1="1" x2="10" y2="19" stroke="currentColor" strokeWidth="1.1" />
    <line x1="1" y1="10" x2="19" y2="10" stroke="currentColor" strokeWidth="1.1" />
  </svg>
);
