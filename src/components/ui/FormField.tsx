import {
  InputHTMLAttributes,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
  useId,
} from 'react';

interface BaseFieldProps {
  label: string;
  helperText?: string;
  error?: string;
  hideLabel?: boolean;
}

type InputProps = BaseFieldProps & InputHTMLAttributes<HTMLInputElement>;
type TextareaProps = BaseFieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>;
type SelectProps = BaseFieldProps & SelectHTMLAttributes<HTMLSelectElement>;

const FIELD_BASE_CLASSES =
  'w-full text-sm bg-white border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 transition-all focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 disabled:bg-slate-50 disabled:text-slate-500';

export function Input({
  label,
  helperText,
  error,
  hideLabel = false,
  className = '',
  id,
  ...props
}: InputProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const descId = `${fieldId}-desc`;

  return (
    <div className="w-full">
      <label
        htmlFor={fieldId}
        className={
          hideLabel
            ? 'sr-only'
            : 'block text-sm font-medium text-slate-800 mb-1.5'
        }
      >
        {label}
      </label>
      <input
        id={fieldId}
        aria-invalid={Boolean(error)}
        aria-describedby={helperText || error ? descId : undefined}
        className={`${FIELD_BASE_CLASSES} px-3.5 py-2.5 ${
          error ? 'border-rose-500 focus:ring-rose-500' : ''
        } ${className}`}
        {...props}
      />
      {(error || helperText) && (
        <p
          id={descId}
          className={`mt-1.5 text-xs ${error ? 'text-rose-600' : 'text-slate-500'}`}
        >
          {error ?? helperText}
        </p>
      )}
    </div>
  );
}

export function Textarea({
  label,
  helperText,
  error,
  hideLabel = false,
  className = '',
  id,
  ...props
}: TextareaProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const descId = `${fieldId}-desc`;

  return (
    <div className="w-full flex flex-col">
      <label
        htmlFor={fieldId}
        className={
          hideLabel
            ? 'sr-only'
            : 'block text-sm font-medium text-slate-800 mb-1.5'
        }
      >
        {label}
      </label>
      <textarea
        id={fieldId}
        aria-invalid={Boolean(error)}
        aria-describedby={helperText || error ? descId : undefined}
        className={`${FIELD_BASE_CLASSES} p-3.5 leading-relaxed ${
          error ? 'border-rose-500 focus:ring-rose-500' : ''
        } ${className}`}
        {...props}
      />
      {(error || helperText) && (
        <p
          id={descId}
          className={`mt-1.5 text-xs ${error ? 'text-rose-600' : 'text-slate-500'}`}
        >
          {error ?? helperText}
        </p>
      )}
    </div>
  );
}

export function Select({
  label,
  helperText,
  error,
  hideLabel = false,
  className = '',
  id,
  children,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const descId = `${fieldId}-desc`;

  return (
    <div className="w-full">
      <label
        htmlFor={fieldId}
        className={
          hideLabel
            ? 'sr-only'
            : 'block text-sm font-medium text-slate-800 mb-1.5'
        }
      >
        {label}
      </label>
      <select
        id={fieldId}
        aria-invalid={Boolean(error)}
        aria-describedby={helperText || error ? descId : undefined}
        className={`${FIELD_BASE_CLASSES} px-3.5 py-2.5 cursor-pointer ${
          error ? 'border-rose-500 focus:ring-rose-500' : ''
        } ${className}`}
        {...props}
      >
        {children}
      </select>
      {(error || helperText) && (
        <p
          id={descId}
          className={`mt-1.5 text-xs ${error ? 'text-rose-600' : 'text-slate-500'}`}
        >
          {error ?? helperText}
        </p>
      )}
    </div>
  );
}
