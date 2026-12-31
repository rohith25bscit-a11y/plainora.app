import { ArrowRight, Bookmark, Calendar, Trash2 } from 'lucide-react';
import { PublicNotice } from '../../types/notice';
import { formatReadableDate } from '../../utils/dateExtractor';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface SavedNoticesViewProps {
  notices: PublicNotice[];
  savedNoticeIds: Record<string, boolean>;
  onToggleSave: (noticeId: string) => void;
  onOpenNotice: (noticeId: string) => void;
  onBrowseNotices: () => void;
}

export function SavedNoticesView({
  notices,
  savedNoticeIds,
  onToggleSave,
  onOpenNotice,
  onBrowseNotices,
}: SavedNoticesViewProps) {
  // Duplicate prevention guaranteed by keying on unique notice.id
  const savedNotices = notices.filter((n) => Boolean(savedNoticeIds[n.id]));

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Saved Notices</h1>
          <p className="text-sm text-slate-600 mt-1">
            Your bookmarked notices are saved locally in your browser.
          </p>
        </div>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
          {savedNotices.length} saved
        </span>
      </div>

      {savedNotices.length === 0 ? (
        <Card padding="lg" className="text-center py-12 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
            <Bookmark className="w-6 h-6" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-900">No saved notices yet</h2>
            <p className="text-sm text-slate-600 mt-1 max-w-sm mx-auto">
              Bookmark any public notice to keep it handy here for quick access.
            </p>
          </div>
          <Button variant="primary" size="md" onClick={onBrowseNotices}>
            Browse Public Notices
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {savedNotices.map((notice) => (
            <Card key={notice.id} padding="md" className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                    {notice.category}
                  </span>
                  <span className="text-xs text-slate-500 inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-blue-500" aria-hidden="true" />
                    Due {formatReadableDate(notice.dates.deadline)}
                  </span>
                </div>

                <h2 className="text-base font-bold text-slate-900">{notice.title}</h2>
                <p className="text-xs text-slate-500 mt-1">{notice.department}</p>
                <p className="text-sm text-slate-600 mt-2 line-clamp-2">{notice.summary}</p>
              </div>

              <div className="mt-4 pt-3 border-t border-blue-50 flex items-center justify-between gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  leftIcon={<Trash2 className="w-3.5 h-3.5" />}
                  onClick={() => onToggleSave(notice.id)}
                  className="text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                >
                  Remove
                </Button>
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
          ))}
        </div>
      )}
    </div>
  );
}
