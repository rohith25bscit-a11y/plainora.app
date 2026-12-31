import { useState, useEffect } from 'react';
import { ArrowRight, Building2, Calendar, CheckCircle2 } from 'lucide-react';
import { NoticeCategory, PublicNotice, UrgencyLevel } from '../../types/notice';
import { formatReadableDate, getDeadlineIndicator } from '../../utils/dateExtractor';
import {
  DeadlineFilter,
  PublicationFilter,
  SearchAndFilter,
  SortOption,
} from '../SearchAndFilter';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface BrowseNoticesViewProps {
  allNotices: PublicNotice[];
  notices: PublicNotice[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedDepartment: string;
  onDepartmentChange: (dept: string) => void;
  selectedCategory: NoticeCategory | 'All';
  onCategoryChange: (category: NoticeCategory | 'All') => void;
  selectedPublication: PublicationFilter;
  onPublicationChange: (val: PublicationFilter) => void;
  selectedDeadline: DeadlineFilter;
  onDeadlineChange: (val: DeadlineFilter) => void;
  selectedUrgency: UrgencyLevel | 'All';
  onUrgencyChange: (urgency: UrgencyLevel | 'All') => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  hasActiveFilters: boolean;
  onResetAll: () => void;
  completedIds: Record<string, boolean>;
  onOpenNotice: (noticeId: string) => void;
}

const PAGE_SIZE = 6;

const URGENCY_STYLES: Record<PublicNotice['urgency'], string> = {
  High: 'bg-rose-50 text-rose-700 border-rose-200',
  Medium: 'bg-amber-50 text-amber-800 border-amber-200',
  Low: 'bg-blue-50 text-blue-700 border-blue-200',
};

export function BrowseNoticesView({
  allNotices,
  notices,
  searchQuery,
  onSearchChange,
  selectedDepartment,
  onDepartmentChange,
  selectedCategory,
  onCategoryChange,
  selectedPublication,
  onPublicationChange,
  selectedDeadline,
  onDeadlineChange,
  selectedUrgency,
  onUrgencyChange,
  sortBy,
  onSortChange,
  hasActiveFilters,
  onResetAll,
  completedIds,
  onOpenNotice,
}: BrowseNoticesViewProps) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Reset pagination when filters or sorting change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [
    searchQuery,
    selectedDepartment,
    selectedCategory,
    selectedPublication,
    selectedDeadline,
    selectedUrgency,
    sortBy,
  ]);

  const visibleNotices = notices.slice(0, visibleCount);
  const hasMore = visibleCount < notices.length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Browse Public Notices</h1>
        <p className="text-sm text-slate-600 mt-1">
          Explore demo government notices with clear summaries, deadlines, and checklists.
        </p>
      </div>

      <SearchAndFilter
        notices={allNotices}
        searchQuery={searchQuery}
        onSearchChange={onSearchChange}
        onSelectNotice={onOpenNotice}
        selectedDepartment={selectedDepartment}
        onDepartmentChange={onDepartmentChange}
        selectedCategory={selectedCategory}
        onCategoryChange={onCategoryChange}
        selectedPublication={selectedPublication}
        onPublicationChange={onPublicationChange}
        selectedDeadline={selectedDeadline}
        onDeadlineChange={onDeadlineChange}
        selectedUrgency={selectedUrgency}
        onUrgencyChange={onUrgencyChange}
        sortBy={sortBy}
        onSortChange={onSortChange}
        hasActiveFilters={hasActiveFilters}
        onResetAll={onResetAll}
      />

      <div className="flex items-center justify-between text-sm text-slate-600">
        <span>
          Showing <strong className="text-slate-900">{visibleNotices.length}</strong> of{' '}
          <strong className="text-slate-900">{notices.length}</strong>{' '}
          {notices.length === 1 ? 'notice' : 'notices'}
        </span>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onResetAll}>
            Reset filters
          </Button>
        )}
      </div>

      {notices.length === 0 ? (
        <Card padding="lg" className="text-center py-12">
          <p className="text-slate-700 font-medium">
            No public notices match your current search or filters.
          </p>
          <Button
            variant="secondary"
            size="sm"
            className="mt-4"
            onClick={onResetAll}
          >
            Reset all filters
          </Button>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleNotices.map((notice) => {
              const doneCount = notice.steps.filter((s) => completedIds[s.id]).length;
              const deadlineInfo = getDeadlineIndicator(notice.dates.deadline);
              return (
                <Card
                  key={notice.id}
                  padding="md"
                  className="flex flex-col justify-between hover:border-blue-300"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                        {notice.category}
                      </span>
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
                          URGENCY_STYLES[notice.urgency]
                        }`}
                      >
                        {notice.urgency}
                      </span>
                    </div>

                    <h2 className="text-base font-bold text-slate-900 leading-snug">
                      {notice.title}
                    </h2>

                    <p className="mt-1.5 text-xs text-slate-500 inline-flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-blue-500 shrink-0" aria-hidden="true" />
                      <span>{notice.department}</span>
                    </p>

                    <p className="mt-3 text-sm text-slate-600 line-clamp-3 leading-relaxed">
                      {notice.description}
                    </p>

                    <div className="mt-4 pt-3 border-t border-blue-50 space-y-1.5 text-xs text-slate-600">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-blue-500" aria-hidden="true" />
                          Published: {formatReadableDate(notice.dates.published)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium text-slate-800">
                          Due: {formatReadableDate(notice.dates.deadline)} ({deadlineInfo.label})
                        </span>
                        <span className="inline-flex items-center gap-1 text-blue-700 font-medium shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                          {doneCount}/{notice.steps.length}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-end gap-2">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => onOpenNotice(notice.id)}
                    >
                      <span className="inline-flex items-center gap-1">
                        View Details <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </span>
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>

          {hasMore && (
            <div className="flex justify-center pt-2">
              <Button
                variant="outline"
                size="md"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
              >
                Load More Notices ({notices.length - visibleCount} remaining)
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
