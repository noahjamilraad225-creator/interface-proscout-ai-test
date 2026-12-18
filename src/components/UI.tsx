import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <Link to="/" className="inline-flex items-center gap-2.5 group focus:outline-none">
      <span
        className={`flex h-8 w-8 items-center justify-center rounded-lg font-display text-base leading-none transition-transform duration-200 group-hover:scale-105 ${
          dark
            ? 'bg-[#111111] text-[#ff5c1a]'
            : 'bg-[#ff5c1a] text-[#0a0a0a]'
        }`}
      >
        PS
      </span>
      <span
        className={`font-display text-xl tracking-wide ${
          dark ? 'text-[#0a0a0a]' : 'text-white'
        }`}
      >
        PROSCOUT AI
      </span>
    </Link>
  );
}

export function Eyebrow({
  text,
  onDark = false,
}: {
  text: string;
  onDark?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-2">
      <span
        className={`h-2 w-2 rounded-full ${
          onDark ? 'bg-[#ff5c1a]' : 'bg-[#111111]'
        }`}
      />
      <span
        className={`text-xs font-semibold uppercase tracking-[0.12em] ${
          onDark ? 'text-[#fed7aa]' : 'text-[#111111]'
        }`}
      >
        {text}
      </span>
    </div>
  );
}

interface PillButtonProps {
  to?: string;
  onClick?: () => void;
  label: string;
  tag?: string;
  variant?: 'primary' | 'light' | 'dark';
  className?: string;
  type?: 'button' | 'submit';
}

export function PillButton({
  to,
  onClick,
  label,
  tag,
  variant = 'primary',
  className = '',
  type = 'button',
}: PillButtonProps) {
  const baseStyles =
    'inline-flex items-center justify-center gap-2.5 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-[0.98] cursor-pointer';

  const variantStyles = {
    primary: 'bg-[#ff5c1a] text-[#0a0a0a] hover:bg-[#ff773d] shadow-sm',
    light: 'bg-white text-[#0a0a0a] hover:bg-[#f4f4f5] shadow-sm',
    dark: 'bg-[#111111] text-white hover:bg-[#050505] shadow-sm',
  }[variant];

  const tagStyles = {
    primary: 'bg-[#0a0a0a] text-[#ff5c1a]',
    light: 'bg-[#111111] text-[#ff5c1a]',
    dark: 'bg-[#ff5c1a] text-[#0a0a0a]',
  }[variant];

  const content = (
    <>
      <span>{label}</span>
      {tag && (
        <span
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${tagStyles}`}
        >
          {tag}
        </span>
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`${baseStyles} ${variantStyles} ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {content}
    </button>
  );
}

export function TornEdge({
  fill = '#ffffff',
  flip = false,
}: {
  fill?: string;
  flip?: boolean;
}) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${
        flip ? 'rotate-180' : ''
      }`}
    >
      <svg
        viewBox="0 0 1440 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-7 sm:h-10 md:h-12 block"
        preserveAspectRatio="none"
      >
        <path
          d="M0 48V24L45 31L92 18L144 29L198 14L256 27L312 12L368 25L426 16L488 30L542 13L604 26L662 15L724 28L780 11L842 25L904 17L962 31L1020 14L1084 27L1142 15L1204 29L1268 13L1324 26L1386 16L1440 28V48H0Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

export function ScoutRadarIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="10" fill="#ff5c1a" stroke="#0a0a0a" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="5" stroke="#0a0a0a" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="1.5" fill="#0a0a0a" />
      <path d="M12 2V6M12 18V22M2 12H6M18 12H22" stroke="#0a0a0a" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
