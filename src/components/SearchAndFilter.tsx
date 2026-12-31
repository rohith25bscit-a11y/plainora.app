import { RotateCcw } from 'lucide-react';
import { NoticeCategory, PublicNotice, UrgencyLevel } from '../types/notice';
import { Card } from './ui/Card';
import { Select } from './ui/FormField';
import { Button } from './ui/Button';
import { NoticeSearch } from './NoticeSearch';

export type SortOption = 'newest' | 'oldest' | 'alphabetical';
export type PublicationFilter = 'All' | 'last-7-days' | 'last-14-days' | 'last-30-days';
export type DeadlineFilter = 'All' | 'within-30-days' | 'within-60-days' | 'later';

interface SearchAndFilterProps {
  notices: PublicNotice[];
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSelectNotice: (noticeId: string) => void;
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
}

const CATEGORIES: Array<NoticeCategory | 'All'> = [
  'All',
  'Scholarships',
  'Jobs',
  'Healthcare',
  'Housing',
  'Pension',
  'Certificates',
  'Admissions',
  'Welfare',
];

const URGENCIES: Array<UrgencyLevel | 'All'> = ['All', 'High', 'Medium', 'Low'];

export function SearchAndFilter({
  notices,
  searchQuery,
  onSearchChange,
  onSelectNotice,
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
}: SearchAndFilterProps) {
  const departments = Array.from(new Set(notices.map((n) => n.department))).sort();

  return (
    <Card padding="sm" className="space-y-4">
      {/* Search + Sort Row */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="flex-1">
          <NoticeSearch
            notices={notices}
            value={searchQuery}
            onChange={onSearchChange}
            onSelectNotice={onSelectNotice}
          />
        </div>

        <div className="md:w-52">
          <Select
            label="Sort notices"
            hideLabel
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
          >
            <option value="newest">Sort: Newest First</option>
            <option value="oldest">Sort: Oldest First</option>
            <option value="alphabetical">Sort: Title (A–Z)</option>
          </Select>
        </div>
      </div>

      {/* Filter Selects Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Select
          label="Department"
          value={selectedDepartment}
          onChange={(e) => onDepartmentChange(e.target.value)}
        >
          <option value="All">All Departments</option>
          {departments.map((dept) => (
            <option key={dept} value={dept}>
              {dept}
            </option>
          ))}
        </Select>

        <Select
          label="Publication Date"
          value={selectedPublication}
          onChange={(e) => onPublicationChange(e.target.value as PublicationFilter)}
        >
          <option value="All">Any Publication Date</option>
          <option value="last-7-days">Last 7 Days</option>
          <option value="last-14-days">Last 14 Days</option>
          <option value="last-30-days">Last 30 Days</option>
        </Select>

        <Select
          label="Deadline"
          value={selectedDeadline}
          onChange={(e) => onDeadlineChange(e.target.value as DeadlineFilter)}
        >
          <option value="All">Any Deadline</option>
          <option value="within-30-days">Within 30 Days</option>
          <option value="within-60-days">Within 60 Days</option>
          <option value="later">More Than 60 Days</option>
        </Select>

        <Select
          label="Status / Urgency"
          value={selectedUrgency}
          onChange={(e) => onUrgencyChange(e.target.value as UrgencyLevel | 'All')}
        >
          {URGENCIES.map((u) => (
            <option key={u} value={u}>
              {u === 'All' ? 'All Status Levels' : `${u} Urgency`}
            </option>
          ))}
        </Select>
      </div>

      {/* Category Pills + Reset */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <Button
                key={category}
                variant={isActive ? 'primary' : 'outline'}
                size="sm"
                aria-pressed={isActive}
                onClick={() => onCategoryChange(category)}
              >
                {category}
              </Button>
            );
          })}
        </div>

        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
            onClick={onResetAll}
          >
            Reset Filters
          </Button>
        )}
      </div>
    </Card>
  );
}
