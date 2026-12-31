import { ShieldCheck } from 'lucide-react';

interface LogoProps {
  onClick?: () => void;
  size?: 'sm' | 'md';
}

export function Logo({ onClick, size = 'md' }: LogoProps) {
  const content = (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`inline-flex items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm shrink-0 ${
          size === 'sm' ? 'p-1.5' : 'p-2'
        }`}
        aria-hidden="true"
      >
        <ShieldCheck className={size === 'sm' ? 'w-5 h-5' : 'w-6 h-6'} />
      </span>
      <span className="flex flex-col text-left">
        <span
          className={`font-bold tracking-tight text-slate-900 leading-none ${
            size === 'sm' ? 'text-base' : 'text-lg'
          }`}
        >
          Plainora
        </span>
        <span className="text-[11px] font-medium text-blue-700 leading-tight mt-0.5">
          Public Notice Simplifier
        </span>
      </span>
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-pointer"
        aria-label="Plainora Home"
      >
        {content}
      </button>
    );
  }

  return content;
}
