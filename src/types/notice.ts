export type NoticeCategory =
  | 'Scholarships'
  | 'Jobs'
  | 'Healthcare'
  | 'Housing'
  | 'Pension'
  | 'Certificates'
  | 'Admissions'
  | 'Welfare';

export type UrgencyLevel = 'High' | 'Medium' | 'Low';

export interface ChecklistItem {
  id: string;
  label: string;
  detail?: string;
}

export interface NoticeDates {
  published: string;
  deadline: string;
}

export interface PublicNotice {
  id: string;
  title: string;
  referenceCode: string;
  department: string;
  category: NoticeCategory;
  urgency: UrgencyLevel;
  dates: NoticeDates;
  affectedArea: string;
  description: string;
  eligibility: string[];
  documents: string[];
  steps: ChecklistItem[];
  fees: string;
  sourceUrl: string;
  originalText: string;
  summary: string;
  isDemoData: true;
  contactInfo: {
    phone: string;
    email: string;
    officeHours: string;
  };
}

export interface SimplifiedResult {
  simplifiedText: string;
  summary: string;
  replacementsCount: number;
  detectedDates: string[];
  eligibility: string[];
  documents: string[];
  fees: string[];
  actionItems: string[];
  warnings: string[];
  missingInfo: string[];
  readingLevelNote: string;
  source: 'ai-backend' | 'demo-fallback';
}
