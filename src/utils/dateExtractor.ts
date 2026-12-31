export interface CategorizedDates {
  startDates: string[];
  deadlines: string[];
  publicationDates: string[];
  examDates: string[];
  otherDates: string[];
}

const DATE_REGEX =
  /\b(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2}(?:,\s+\d{4})?|\b\d{1,2}\/\d{1,2}\/\d{2,4}\b|\b\d{4}-\d{2}-\d{2}\b/gi;

/**
 * Safely parses a date string. Returns null for invalid dates.
 */
export function parseSafeDate(dateStr?: string | null): Date | null {
  if (!dateStr || typeof dateStr !== 'string') return null;
  const parsed = new Date(dateStr.includes('T') ? dateStr : `${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed;
}

/**
 * Formats a date string into a readable format like "Jan 25, 2027".
 * Never throws on invalid input; returns "Date not specified" or "Invalid date".
 */
export function formatReadableDate(dateStr?: string | null): string {
  if (!dateStr) return 'Not stated';
  const date = parseSafeDate(dateStr);
  if (!date) return 'Invalid date';

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export interface DeadlineIndicator {
  label: string;
  tone: 'urgent' | 'soon' | 'normal' | 'overdue' | 'unknown';
}

/**
 * Computes a human-readable deadline indicator relative to the current date.
 */
export function getDeadlineIndicator(deadlineStr?: string | null): DeadlineIndicator {
  const due = parseSafeDate(deadlineStr);
  if (!due) {
    return { label: 'No deadline stated', tone: 'unknown' };
  }

  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const diffDays = Math.round((due.getTime() - today) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) {
    return { label: `Passed (${Math.abs(diffDays)}d ago)`, tone: 'overdue' };
  }
  if (diffDays === 0) {
    return { label: 'Due today', tone: 'urgent' };
  }
  if (diffDays <= 7) {
    return { label: `Due in ${diffDays} day${diffDays === 1 ? '' : 's'}`, tone: 'urgent' };
  }
  if (diffDays <= 30) {
    return { label: `Due in ${diffDays} days`, tone: 'soon' };
  }
  return { label: `Due in ${diffDays} days`, tone: 'normal' };
}

/**
 * Extracts and categorizes dates strictly present in the provided text.
 * Never invents or guesses missing dates.
 */
export function extractCategorizedDates(text: string): CategorizedDates {
  const result: CategorizedDates = {
    startDates: [],
    deadlines: [],
    publicationDates: [],
    examDates: [],
    otherDates: [],
  };

  if (!text || !text.trim()) return result;

  const sentences = text.split(/(?<=[.!?])\s+/);

  for (const sentence of sentences) {
    const matches = sentence.match(DATE_REGEX);
    if (!matches) continue;

    for (const rawDate of matches) {
      const lower = sentence.toLowerCase();
      if (/\b(deadline|due|prior to|before|last date|closes|expires)\b/.test(lower)) {
        if (!result.deadlines.includes(rawDate)) result.deadlines.push(rawDate);
      } else if (/\b(start|opens|begin|commence|commencing)\b/.test(lower)) {
        if (!result.startDates.includes(rawDate)) result.startDates.push(rawDate);
      } else if (/\b(published|issued|notice date|posted)\b/.test(lower)) {
        if (!result.publicationDates.includes(rawDate)) result.publicationDates.push(rawDate);
      } else if (/\b(exam|examination|test|interview|hearing)\b/.test(lower)) {
        if (!result.examDates.includes(rawDate)) result.examDates.push(rawDate);
      } else {
        if (!result.otherDates.includes(rawDate)) result.otherDates.push(rawDate);
      }
    }
  }

  return result;
}
