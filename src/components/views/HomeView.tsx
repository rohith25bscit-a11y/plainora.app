import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  CheckSquare,
  FileText,
  Grid,
  Sparkles,
  TrendingUp,
  AlertTriangle,
  Info,
} from 'lucide-react';
import { NoticeCategory, PublicNotice } from '../../types/notice';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { NoticeSearch } from '../NoticeSearch';
import { NavPage } from '../Header';

interface HomeViewProps {
  notices: PublicNotice[];
  completedChecklistCount: number;
  totalChecklistCount: number;
  onNavigate: (page: NavPage) => void;
  onSearchSubmit: (query: string) => void;
  onOpenNotice: (noticeId: string) => void;
  onSelectCategory: (category: NoticeCategory) => void;
}

const CATEGORIES: NoticeCategory[] = [
  'Scholarships',
  'Jobs',
  'Healthcare',
  'Housing',
  'Pension',
  'Certificates',
  'Admissions',
  'Welfare',
];

export function HomeView({
  notices,
  completedChecklistCount,
  totalChecklistCount,
  onNavigate,
  onSearchSubmit,
  onOpenNotice,
  onSelectCategory,
}: HomeViewProps) {
  const [homeSearch, setHomeSearch] = useState('');

  const highUrgencyCount = notices.filter((n) => n.urgency === 'High').length;
  const featuredNotices = notices.filter((n) => n.urgency === 'High').slice(0, 2);
  const recentNotices = [...notices]
    .sort((a, b) => b.dates.published.localeCompare(a.dates.published))
    .slice(0, 3);

  const handleSearchSubmit = (query: string) => {
    onSearchSubmit(query);
  };

  return (
    <div className="space-y-8">
      {/* Welcome Banner + Search Bar */}
      <Card
        padding="lg"
        className="bg-gradient-to-br from-blue-600 to-blue-700 text-white border-none"
      >
        <div className="max-w-3xl space-y-4">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 text-blue-50">
            Plainora Digital Civic Guide
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight">
            Welcome to Plainora. Public notices, made simple.
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed">
            Search local government notices, understand requirements in plain language,
            and track your next steps with interactive checklists.
          </p>

          <div className="pt-2">
            <NoticeSearch
              notices={notices}
              value={homeSearch}
              onChange={setHomeSearch}
              onSelectNotice={onOpenNotice}
              onSubmit={handleSearchSubmit}
              showSubmitButton
            />
          </div>
        </div>
      </Card>

      {/* Demo Statistics */}
      <section aria-label="Dashboard statistics">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card padding="md" className="hover:border-blue-300">
            <button
              type="button"
              onClick={() => onNavigate('browse')}
              className="w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
            >
              <div className="flex items-center justify-between text-blue-600 mb-2">
                <FileText className="w-5 h-5" aria-hidden="true" />
                <TrendingUp className="w-4 h-4 text-blue-400" aria-hidden="true" />
              </div>
              <p className="text-2xl font-bold text-slate-900">{notices.length}</p>
              <p className="text-xs font-medium text-slate-500 mt-0.5">
                Active Public Notices
              </p>
            </button>
          </Card>

          <Card padding="md" className="hover:border-blue-300">
            <button
              type="button"
              onClick={() => onNavigate('browse')}
              className="w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
            >
              <div className="flex items-center justify-between text-rose-600 mb-2">
                <AlertTriangle className="w-5 h-5" aria-hidden="true" />
                <span className="text-xs font-semibold bg-rose-50 text-rose-700 px-2 py-0.5 rounded-full">
                  Urgent
                </span>
              </div>
              <p className="text-2xl font-bold text-slate-900">{highUrgencyCount}</p>
              <p className="text-xs font-medium text-slate-500 mt-0.5">
                High-Urgency Deadlines
              </p>
            </button>
          </Card>

          <Card padding="md" className="hover:border-blue-300">
            <button
              type="button"
              onClick={() => onNavigate('checklist')}
              className="w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
            >
              <div className="flex items-center justify-between text-blue-600 mb-2">
                <CheckSquare className="w-5 h-5" aria-hidden="true" />
                <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                  Saved
                </span>
              </div>
              <p className="text-2xl font-bold text-slate-900">
                {completedChecklistCount}/{totalChecklistCount}
              </p>
              <p className="text-xs font-medium text-slate-500 mt-0.5">
                Checklist Steps Done
              </p>
            </button>
          </Card>

          <Card padding="md" className="hover:border-blue-300">
            <button
              type="button"
              onClick={() => onNavigate('categories')}
              className="w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-lg"
            >
              <div className="flex items-center justify-between text-blue-600 mb-2">
                <Grid className="w-5 h-5" aria-hidden="true" />
                <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full">
                  Topics
                </span>
              </div>
              <p className="text-2xl font-bold text-slate-900">{CATEGORIES.length}</p>
              <p className="text-xs font-medium text-slate-500 mt-0.5">
                Service Categories
              </p>
            </button>
          </Card>
        </div>
      </section>

      {/* Featured Notices */}
      <section aria-labelledby="featured-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 id="featured-heading" className="text-lg font-bold text-slate-900">
            Featured &amp; Urgent Notices
          </h2>
          <Button variant="ghost" size="sm" onClick={() => onNavigate('browse')}>
            <span className="inline-flex items-center gap-1">
              View all <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {featuredNotices.map((notice) => (
            <Card key={notice.id} padding="md" className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                    {notice.category}
                  </span>
                  <span className="text-xs font-semibold text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                    Due {notice.dates.deadline}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900">{notice.title}</h3>
                <p className="text-sm text-slate-600 mt-1.5 line-clamp-2">
                  {notice.summary}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-blue-50 flex items-center justify-between">
                <span className="text-xs text-slate-500">{notice.department}</span>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => onOpenNotice(notice.id)}
                >
                  Open Guide
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Categories Strip */}
      <section aria-labelledby="categories-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="categories-heading" className="text-lg font-bold text-slate-900">
            Browse by Category
          </h2>
          <Button variant="ghost" size="sm" onClick={() => onNavigate('categories')}>
            All categories
          </Button>
        </div>
        <div className="flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat}
              variant="outline"
              size="sm"
              onClick={() => onSelectCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>
      </section>

      {/* Recent Notices & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section aria-labelledby="recent-heading" className="lg:col-span-7 space-y-3">
          <h2 id="recent-heading" className="text-lg font-bold text-slate-900">
            Recent Notices
          </h2>
          <div className="space-y-3">
            {recentNotices.map((notice) => (
              <Card key={notice.id} padding="sm" className="hover:border-blue-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">{notice.title}</h3>
                    <p className="text-xs text-slate-500 mt-0.5 inline-flex items-center gap-2">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-blue-500" aria-hidden="true" />
                        Published {notice.dates.published}
                      </span>
                      <span>•</span>
                      <span>{notice.category}</span>
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onOpenNotice(notice.id)}
                    className="self-start sm:self-center shrink-0"
                  >
                    Read Summary
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </section>

        <section aria-labelledby="quick-actions-heading" className="lg:col-span-5 space-y-3">
          <h2 id="quick-actions-heading" className="text-lg font-bold text-slate-900">
            Quick Actions
          </h2>
          <Card padding="md" className="space-y-3">
            <Button
              variant="primary"
              className="w-full justify-between"
              leftIcon={<Sparkles className="w-4 h-4" />}
              onClick={() => onNavigate('simplify')}
            >
              <span>Simplify Your Own Notice</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Button
              variant="secondary"
              className="w-full justify-between"
              leftIcon={<CheckSquare className="w-4 h-4" />}
              onClick={() => onNavigate('checklist')}
            >
              <span>Review My Checklist</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Button
              variant="outline"
              className="w-full justify-between"
              leftIcon={<FileText className="w-4 h-4" />}
              onClick={() => onNavigate('browse')}
            >
              <span>Browse All Public Notices</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-between"
              leftIcon={<Info className="w-4 h-4" />}
              onClick={() => onNavigate('about')}
            >
              <span>About Plainora</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </Card>
        </section>
      </div>
    </div>
  );
}
