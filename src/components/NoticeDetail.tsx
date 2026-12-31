import { useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Building2,
  Calendar,
  CheckSquare,
  DollarSign,
  ExternalLink,
  FileCheck2,
  Mail,
  Phone,
  Printer,
  Users,
} from 'lucide-react';
import { PublicNotice } from '../types/notice';
import { formatReadableDate, getDeadlineIndicator } from '../utils/dateExtractor';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Alert } from './ui/Alert';

interface NoticeDetailProps {
  notice: PublicNotice;
  completedIds: Record<string, boolean>;
  onToggleChecklistItem: (id: string) => void;
  isSaved?: boolean;
  onToggleSave?: (noticeId: string) => void;
  onGoToChecklist?: () => void;
  onBack?: () => void;
}

export function NoticeDetail({
  notice,
  completedIds,
  onToggleChecklistItem,
  isSaved = false,
  onToggleSave,
  onGoToChecklist,
  onBack,
}: NoticeDetailProps) {
  const [showOriginal, setShowOriginal] = useState(false);

  const doneCount = notice.steps.filter((item) => completedIds[item.id]).length;
  const totalCount = notice.steps.length;
  const progressPercent = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
  const deadlineInfo = getDeadlineIndicator(notice.dates.deadline);

  const deadlineToneClasses: Record<typeof deadlineInfo.tone, string> = {
    urgent: 'bg-rose-50 text-rose-700 border-rose-200',
    soon: 'bg-amber-50 text-amber-800 border-amber-200',
    normal: 'bg-blue-50 text-blue-700 border-blue-200',
    overdue: 'bg-slate-100 text-slate-600 border-slate-300',
    unknown: 'bg-slate-50 text-slate-500 border-slate-200',
  };

  return (
    <Card padding="none" className="overflow-hidden">
      {/* Action Bar */}
      <div className="px-6 py-3 bg-white border-b border-blue-100 flex flex-wrap items-center justify-between gap-2 print:hidden">
        {onBack ? (
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<ArrowLeft className="w-4 h-4" />}
            onClick={onBack}
          >
            Back to Notices
          </Button>
        ) : (
          <span />
        )}

        <div className="flex flex-wrap items-center gap-2">
          {onToggleSave && (
            <Button
              variant={isSaved ? 'secondary' : 'outline'}
              size="sm"
              leftIcon={
                isSaved ? (
                  <BookmarkCheck className="w-4 h-4" />
                ) : (
                  <Bookmark className="w-4 h-4" />
                )
              }
              aria-pressed={isSaved}
              onClick={() => onToggleSave(notice.id)}
            >
              {isSaved ? 'Saved' : 'Save'}
            </Button>
          )}
          {onGoToChecklist && (
            <Button
              variant="outline"
              size="sm"
              leftIcon={<CheckSquare className="w-4 h-4" />}
              onClick={onGoToChecklist}
            >
              Add to Checklist
            </Button>
          )}
          {notice.sourceUrl && (
            <a
              href={notice.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              Official Website
            </a>
          )}
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Printer className="w-4 h-4" />}
            onClick={() => window.print()}
          >
            Print
          </Button>
        </div>
      </div>

      {/* Top Banner */}
      <div className="p-6 border-b border-blue-100 bg-blue-50/50">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-blue-700 bg-blue-100 px-2.5 py-1 rounded-md">
              {notice.category}
            </span>
          </div>
          <span className="text-xs font-mono text-slate-500">
            Ref: {notice.referenceCode}
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 leading-tight">
          {notice.title}
        </h2>
        <p className="text-sm text-slate-600 mt-1.5">{notice.description}</p>

        <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <Building2 className="w-4 h-4 text-blue-600" aria-hidden="true" />
            {notice.department}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-blue-600" aria-hidden="true" />
            Published: <strong className="text-slate-900">{formatReadableDate(notice.dates.published)}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-4 h-4 text-blue-600" aria-hidden="true" />
            Deadline: <strong className="text-slate-900">{formatReadableDate(notice.dates.deadline)}</strong>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${deadlineToneClasses[deadlineInfo.tone]}`}>
              {deadlineInfo.label}
            </span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <DollarSign className="w-4 h-4 text-blue-600" aria-hidden="true" />
            Fees: <strong className="text-slate-900">{notice.fees}</strong>
          </span>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {notice.urgency === 'High' && (
          <Alert variant="warning" title="Time-Sensitive Notice">
            Action or preparation is needed before <strong>{notice.dates.deadline}</strong>.
          </Alert>
        )}

        {/* Plain Language vs Original Toggle */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-3">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              {showOriginal ? 'Original Legal Notice' : 'Plain-Language Summary'}
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowOriginal((prev) => !prev)}
            >
              {showOriginal ? 'Switch to Plain Language' : 'View Original Legal Text'}
            </Button>
          </div>

          <div
            className={`p-4 rounded-xl border text-sm leading-relaxed ${
              showOriginal
                ? 'bg-slate-50 border-slate-200 text-slate-700 font-serif'
                : 'bg-blue-50/60 border-blue-200 text-slate-800'
            }`}
          >
            {showOriginal ? notice.originalText : notice.summary}
          </div>
        </div>

        {/* Eligibility & Required Documents */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2.5">
              <Users className="w-4 h-4 text-blue-600" aria-hidden="true" />
              Eligibility
            </h4>
            <ul className="space-y-1.5 text-sm text-slate-700 list-disc list-inside">
              {notice.eligibility.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-900 mb-2.5">
              <FileCheck2 className="w-4 h-4 text-blue-600" aria-hidden="true" />
              Required Documents
            </h4>
            <ul className="space-y-1.5 text-sm text-slate-700 list-disc list-inside">
              {notice.documents.map((doc) => (
                <li key={doc}>{doc}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Actionable Next-Step Checklist */}
        <div className="p-5 rounded-xl border border-blue-100 bg-white">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Actionable Next-Step Checklist
              </h3>
              <p className="text-xs text-slate-500">
                Track your progress for this notice. Changes save automatically.
              </p>
            </div>
            <span className="text-sm font-semibold text-blue-700">
              {progressPercent}%
            </span>
          </div>

          <div
            className="w-full h-2 bg-blue-50 rounded-full overflow-hidden mb-4"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Checklist completion progress"
          >
            <div
              className="h-full bg-blue-600 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="space-y-2.5">
            {notice.steps.map((item) => {
              const isChecked = Boolean(completedIds[item.id]);
              return (
                <label
                  key={item.id}
                  className={`w-full flex items-start gap-3 p-3 rounded-xl border transition-colors cursor-pointer ${
                    isChecked
                      ? 'bg-blue-50/70 border-blue-200'
                      : 'bg-slate-50/70 border-slate-200 hover:bg-blue-50/30'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => onToggleChecklistItem(item.id)}
                    className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600 cursor-pointer"
                  />
                  <div>
                    <span
                      className={`block text-sm font-medium ${
                        isChecked ? 'line-through text-slate-500' : 'text-slate-900'
                      }`}
                    >
                      {item.label}
                    </span>
                    {item.detail && (
                      <span className="block text-xs text-slate-500 mt-0.5">
                        {item.detail}
                      </span>
                    )}
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        {/* Contact & Source URL */}
        <div className="p-4 rounded-xl bg-blue-950 text-blue-100 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-blue-300" aria-hidden="true" />
              {notice.contactInfo.phone}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-blue-300" aria-hidden="true" />
              {notice.contactInfo.email}
            </span>
          </div>
          <a
            href={notice.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-blue-200 hover:text-white underline underline-offset-2"
          >
            Official Source <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </Card>
  );
}
