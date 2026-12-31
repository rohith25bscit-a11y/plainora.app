import {
  Accessibility,
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Code2,
  Mail,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { Card } from '../ui/Card';
import { Alert } from '../ui/Alert';
import { Button } from '../ui/Button';
import { FeedbackForm } from '../FeedbackForm';
import { NavPage } from '../Header';

interface AboutViewProps {
  onNavigate: (page: NavPage) => void;
}

const TECH_STACK = [
  'React 19',
  'TypeScript',
  'Tailwind CSS v4',
  'Vite',
  'Lucide React Icons',
  'Browser localStorage Persistence',
];

export function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">
          About Plainora
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-1">
          A digital civic guide that turns complex government public notices into clear,
          searchable, and actionable plain language.
        </p>
      </div>

      {/* Responsible Use Disclaimer */}
      <Alert variant="warning" title="Important: Simplified Notices Do Not Replace Official Documents">
        Plainora provides plain-language summaries and extracted information for convenience
        only. Always verify deadlines, eligibility, fees, and legal requirements against the{' '}
        <strong>official issuing department or original government notice</strong> before
        taking action.
      </Alert>

      {/* Problem & Objective */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card padding="md">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
            <AlertTriangle className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="text-base font-bold text-slate-900">The Problem</h2>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
            Public notices often rely on dense legal phrasing, scattered dates, and buried
            requirements. Many residents miss important deadlines for scholarships, housing,
            pensions, healthcare, or welfare programs simply because notices are hard to read.
          </p>
        </Card>

        <Card padding="md">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3">
            <Target className="w-5 h-5" aria-hidden="true" />
          </div>
          <h2 className="text-base font-bold text-slate-900">Our Objective</h2>
          <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
            To give citizens a focused, accessible digital guide with organized notice details,
            real-time search, plain-language simplification, and step-by-step checklists that
            save directly in the browser without requiring an account.
          </p>
        </Card>
      </div>

      {/* Features & Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Card padding="md">
          <BookOpen className="w-6 h-6 text-blue-600 mb-3" aria-hidden="true" />
          <h2 className="text-base font-bold text-slate-900">Plain-Language Summaries</h2>
          <p className="text-sm text-slate-600 mt-1">
            Translates legal jargon into clear summaries while keeping the original text
            side by side for full transparency.
          </p>
        </Card>

        <Card padding="md">
          <CheckCircle2 className="w-6 h-6 text-blue-600 mb-3" aria-hidden="true" />
          <h2 className="text-base font-bold text-slate-900">Actionable Checklists</h2>
          <p className="text-sm text-slate-600 mt-1">
            Tracks requirements, deadlines, and custom tasks locally so you never miss a step.
          </p>
        </Card>

        <Card padding="md">
          <Accessibility className="w-6 h-6 text-blue-600 mb-3" aria-hidden="true" />
          <h2 className="text-base font-bold text-slate-900">Accessible by Design</h2>
          <p className="text-sm text-slate-600 mt-1">
            Includes font-size scaling, extra line/letter spacing, high-contrast mode, and
            keyboard-friendly navigation.
          </p>
        </Card>
      </div>

      {/* Tech Stack */}
      <Card padding="md">
        <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 mb-3">
          <Code2 className="w-5 h-5 text-blue-600" aria-hidden="true" />
          Technology Stack
        </h2>
        <div className="flex flex-wrap gap-2">
          {TECH_STACK.map((tech) => (
            <span
              key={tech}
              className="text-xs font-semibold px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </Card>

      {/* Limitations & Responsible Use */}
      <Card padding="md" className="space-y-2.5">
        <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
          <ShieldCheck className="w-5 h-5 text-blue-600" aria-hidden="true" />
          Limitations &amp; Responsible Use
        </h2>
        <ul className="space-y-1.5 text-sm text-slate-600 list-disc list-inside">
          <li>
            Sample notices in this app are clearly labeled as <strong>Demo Data</strong>.
          </li>
          <li>
            When no AI backend is configured, the simplifier uses a rule-based demo fallback
            that never invents missing dates, fees, or requirements.
          </li>
          <li>
            Scanned or image-only PDFs require OCR before their text can be extracted in a
            browser.
          </li>
          <li>
            Checklist, bookmark, and display preferences are stored only on this device.
          </li>
        </ul>
      </Card>

      {/* Feedback Details */}
      <Card padding="md" className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Mail className="w-5 h-5 text-blue-600" aria-hidden="true" />
            Feedback &amp; Suggestions
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Found an unclear notice or accessibility issue? Reach out at{' '}
            <a
              href="mailto:feedback@plainora.gov"
              className="text-blue-700 font-medium underline underline-offset-2"
            >
              feedback@plainora.gov
            </a>
            .
          </p>
        </div>

        <div className="flex flex-wrap gap-2 shrink-0">
          <Button variant="primary" size="sm" onClick={() => onNavigate('browse')}>
            Browse Notices
          </Button>
          <Button variant="outline" size="sm" onClick={() => onNavigate('simplify')}>
            Simplify Notice
          </Button>
        </div>
      </Card>

      <FeedbackForm />
    </div>
  );
}
