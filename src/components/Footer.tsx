import { Logo } from './ui/Logo';
import { NavPage } from './Header';

interface FooterProps {
  onNavigate: (page: NavPage) => void;
}

const FOOTER_LINKS: Array<{ id: NavPage; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'browse', label: 'Browse Notices' },
  { id: 'simplify', label: 'Simplify Notice' },
  { id: 'categories', label: 'Categories' },
  { id: 'checklist', label: 'My Checklist' },
  { id: 'saved', label: 'Saved Notices' },
  { id: 'settings', label: 'Settings' },
  { id: 'about', label: 'About' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-white border-t border-blue-100 mt-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <Logo size="sm" onClick={() => onNavigate('home')} />
            <p className="text-xs text-slate-500 mt-2 max-w-sm">
              Helping citizens understand public notices with plain-language summaries,
              clear deadlines, and actionable checklists.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className="text-sm text-slate-600 hover:text-blue-700 font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-6 pt-5 border-t border-blue-50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} Plainora Digital Civic Guide.</span>
          <span>Designed for readability, clarity, and WCAG accessibility.</span>
        </div>
      </div>
    </footer>
  );
}
