import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { PublicNotice } from '../types/notice';
import { Button } from './ui/Button';

interface NoticeSearchProps {
  notices: PublicNotice[];
  value: string;
  onChange: (value: string) => void;
  onSelectNotice: (noticeId: string) => void;
  onSubmit?: (query: string) => void;
  placeholder?: string;
  showSubmitButton?: boolean;
  className?: string;
}

export function filterNoticesByQuery(
  notices: PublicNotice[],
  rawQuery: string
): PublicNotice[] {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return notices;

  return notices.filter((notice) => {
    const haystack = [
      notice.title,
      notice.department,
      notice.category,
      notice.description,
      notice.summary,
      notice.referenceCode,
      notice.affectedArea,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(query);
  });
}

export function NoticeSearch({
  notices,
  value,
  onChange,
  onSelectNotice,
  onSubmit,
  placeholder = 'Search by title, keyword, department, category, or description...',
  showSubmitButton = false,
  className = '',
}: NoticeSearchProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const suggestions = useMemo(() => {
    if (!value.trim()) return [];
    return filterNoticesByQuery(notices, value).slice(0, 6);
  }, [notices, value]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsOpen(false);
    onSubmit?.(value);
  };

  const handleClear = () => {
    onChange('');
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <form
        onSubmit={handleFormSubmit}
        role="search"
        aria-label="Search public notices"
        className="flex flex-col sm:flex-row gap-2.5"
      >
        <div className="relative flex-1">
          <Search
            className="w-4 h-4 text-blue-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="text"
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={isOpen && value.trim().length > 0}
            aria-controls="notice-search-suggestions"
            aria-label="Search public notices"
            value={value}
            onChange={(e) => {
              onChange(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => {
              if (value.trim()) setIsOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') setIsOpen(false);
            }}
            placeholder={placeholder}
            className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 shadow-xs"
          />
          {value && (
            <button
              type="button"
              onClick={handleClear}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-700 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {showSubmitButton && (
          <Button
            type="submit"
            variant="secondary"
            size="md"
            className="bg-white text-blue-700 hover:bg-blue-50 border-none shrink-0"
          >
            Search Notices
          </Button>
        )}
      </form>

      {/* Real-time Suggestions Dropdown */}
      {isOpen && value.trim().length > 0 && (
        <div
          id="notice-search-suggestions"
          role="listbox"
          aria-label="Search suggestions"
          className="absolute left-0 right-0 mt-2 bg-white rounded-2xl border border-blue-100 shadow-lg z-30 overflow-hidden"
        >
          {suggestions.length === 0 ? (
            <div className="p-4 text-sm text-slate-600 text-center">
              No public notices found matching{' '}
              <strong className="text-slate-900">&ldquo;{value}&rdquo;</strong>.
            </div>
          ) : (
            <ul className="divide-y divide-blue-50 max-h-80 overflow-y-auto">
              {suggestions.map((notice) => (
                <li key={notice.id} role="option" aria-selected={false}>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onSelectNotice(notice.id);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-blue-50/70 transition-colors flex items-center justify-between gap-3 cursor-pointer focus-visible:outline-none focus-visible:bg-blue-50"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 truncate">
                        {notice.title}
                      </p>
                      <p className="text-xs text-slate-500 truncate mt-0.5">
                        {notice.category} • {notice.department}
                      </p>
                    </div>
                    <ArrowRight
                      className="w-4 h-4 text-blue-500 shrink-0"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
