import type { ReactNode } from 'react';

interface EyebrowProps {
  children: ReactNode;
}

export default function Eyebrow({ children }: EyebrowProps) {
  return (
    <span className="inline-flex items-center rounded-full border border-royal/30 bg-white/60 px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.22em] text-royal backdrop-blur">
      {children}
    </span>
  );
}
