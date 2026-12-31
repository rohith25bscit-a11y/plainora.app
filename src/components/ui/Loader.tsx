import { Loader2 } from 'lucide-react';

interface LoaderProps {
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
};

export function Loader({
  label = 'Loading content...',
  size = 'md',
  className = '',
}: LoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-2.5 text-blue-700 ${className}`}
    >
      <Loader2 className={`${SIZE_MAP[size]} animate-spin shrink-0`} aria-hidden="true" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}
