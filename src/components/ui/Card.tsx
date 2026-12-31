import { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  selected?: boolean;
}

const PADDING_CLASSES = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
};

export function Card({
  children,
  padding = 'md',
  selected = false,
  className = '',
  ...props
}: CardProps) {
  return (
    <div
      className={`bg-white rounded-2xl border transition-all ${
        selected
          ? 'border-blue-600 ring-2 ring-blue-600/15 shadow-sm'
          : 'border-blue-100 shadow-sm'
      } ${PADDING_CLASSES[padding]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
