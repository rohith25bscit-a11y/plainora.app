import { Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { PublicNotice } from '../types/notice';
import { Card } from './ui/Card';

interface NoticeCardProps {
  notice: PublicNotice;
  isSelected: boolean;
  onSelect: () => void;
  completedIds: Record<string, boolean>;
}

const URGENCY_STYLES: Record<PublicNotice['urgency'], string> = {
  High: 'bg-rose-50 text-rose-700 border-rose-200',
  Medium: 'bg-amber-50 text-amber-800 border-amber-200',
  Low: 'bg-blue-50 text-blue-700 border-blue-200',
};

export function NoticeCard({
  notice,
  isSelected,
  onSelect,
  completedIds,
}: NoticeCardProps) {
  const doneCount = notice.steps.filter((item) => completedIds[item.id]).length;
  const totalCount = notice.steps.length;

  return (
    <Card
      padding="none"
      selected={isSelected}
      className={isSelected ? 'bg-blue-50/40' : 'hover:border-blue-300'}
    >
      <button
        type="button"
        onClick={onSelect}
        aria-pressed={isSelected}
        className="w-full text-left p-4 rounded-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
      >
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-mono text-slate-500">{notice.referenceCode}</span>
          </div>
          <span
            className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${
              URGENCY_STYLES[notice.urgency]
            }`}
          >
            {notice.urgency} Urgency
          </span>
        </div>

        <h3 className="font-semibold text-slate-900 text-base leading-snug">
          {notice.title}
        </h3>
        <p className="text-xs text-slate-500 mt-1">{notice.department}</p>

        <p className="text-sm text-slate-600 mt-2.5 line-clamp-2">{notice.summary}</p>

        <div className="mt-3 pt-3 border-t border-blue-50 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-blue-500" aria-hidden="true" />
            {notice.affectedArea}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-blue-500" aria-hidden="true" />
            Due {notice.dates.deadline}
          </span>
        </div>

        <div className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-blue-700">
          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
          <span>
            {doneCount}/{totalCount} steps done
          </span>
        </div>
      </button>
    </Card>
  );
}
