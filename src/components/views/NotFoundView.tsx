import { FileQuestion, Home, FileText } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { NavPage } from '../Header';

interface NotFoundViewProps {
  path: string;
  onNavigate: (page: NavPage) => void;
}

export function NotFoundView({ path, onNavigate }: NotFoundViewProps) {
  return (
    <Card padding="lg" className="max-w-xl mx-auto text-center py-12 space-y-5">
      <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mx-auto">
        <FileQuestion className="w-7 h-7" aria-hidden="true" />
      </div>

      <div className="space-y-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 px-3 py-1 rounded-full">
          404 • Page Not Found
        </span>
        <h1 className="text-2xl font-bold text-slate-900">
          We couldn&apos;t find that page
        </h1>
        <p className="text-sm text-slate-600">
          The route <code className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-800">{path}</code>{' '}
          does not exist in Plainora.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Button
          variant="primary"
          leftIcon={<Home className="w-4 h-4" />}
          onClick={() => onNavigate('home')}
        >
          Go to Home
        </Button>
        <Button
          variant="outline"
          leftIcon={<FileText className="w-4 h-4" />}
          onClick={() => onNavigate('browse')}
        >
          Browse Notices
        </Button>
      </div>
    </Card>
  );
}
