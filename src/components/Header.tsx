import { useState } from 'react';
import {
  Home,
  FileText,
  Sparkles,
  Grid,
  CheckSquare,
  Bookmark,
  SlidersHorizontal,
  Info,
  LogIn,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { Logo } from './ui/Logo';
import type { AuthUser } from './views/AuthView';
import { AppLanguage, TRANSLATIONS } from '../utils/i18n';

export type NavPage =
  | 'home'
  | 'browse'
  | 'simplify'
  | 'categories'
  | 'checklist'
  | 'saved'
  | 'settings'
  | 'about'
  | 'login'
  | 'signup';

interface HeaderProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
  completedChecklistCount: number;
  totalChecklistCount: number;
  savedCount?: number;
  currentUser?: AuthUser | null;
  onLogout?: () => void;
  language?: AppLanguage;
  onLanguageChange?: (lang: AppLanguage) => void;
}

const NAV_ITEMS: Array<{
  id: NavPage;
  label: string;
  icon: typeof Home;
}> = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'browse', label: 'Browse Notices', icon: FileText },
  { id: 'simplify', label: 'Simplify Notice', icon: Sparkles },
  { id: 'categories', label: 'Categories', icon: Grid },
  { id: 'checklist', label: 'My Checklist', icon: CheckSquare },
  { id: 'saved', label: 'Saved', icon: Bookmark },
  { id: 'settings', label: 'Settings', icon: SlidersHorizontal },
  { id: 'about', label: 'About', icon: Info },
];

export function Header({
  activePage,
  onNavigate,
  completedChecklistCount,
  totalChecklistCount,
  savedCount = 0,
  currentUser = null,
  onLogout,
  language = 'en',
  onLanguageChange,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[language].nav;

  const navLabels: Record<NavPage, string> = {
    home: t.home,
    browse: t.browse,
    simplify: t.simplify,
    categories: t.categories,
    checklist: t.checklist,
    saved: t.saved,
    settings: t.settings,
    about: t.about,
    login: t.signIn,
    signup: t.signIn,
  };

  const handleSelect = (page: NavPage) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white border-b border-blue-100 sticky top-0 z-40 shadow-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 gap-4">
          <Logo onClick={() => handleSelect('home')} />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_ITEMS.map(({ id, icon: Icon }) => {
              const isActive = activePage === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelect(id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:bg-blue-50 hover:text-blue-700'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{navLabels[id]}</span>
                  {id === 'checklist' && (
                    <span
                      className={`ml-0.5 text-xs px-1.5 py-0.5 rounded-full font-semibold ${
                        isActive
                          ? 'bg-blue-500 text-white'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {completedChecklistCount}/{totalChecklistCount}
                    </span>
                  )}
                  {id === 'saved' && savedCount > 0 && (
                    <span
                      className={`ml-0.5 text-xs px-1.5 py-0.5 rounded-full font-semibold ${
                        isActive
                          ? 'bg-blue-500 text-white'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {savedCount}
                    </span>
                  )}
                </button>
              );
            })}
            {onLanguageChange && (
              <div
                className="ml-2 inline-flex items-center rounded-lg border border-blue-200 bg-blue-50/60 p-0.5"
                role="group"
                aria-label="Language switcher"
              >
                {(['en', 'ta', 'hi'] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onLanguageChange(code)}
                    aria-pressed={language === code}
                    className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      language === code
                        ? 'bg-blue-600 text-white'
                        : 'text-blue-700 hover:bg-blue-100'
                    }`}
                  >
                    {code === 'en' ? 'EN' : code === 'ta' ? 'தமிழ்' : 'हि'}
                  </button>
                ))}
              </div>
            )}
            {currentUser ? (
              <button
                type="button"
                onClick={onLogout}
                className="ml-2 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors cursor-pointer"
                title={`Signed in as ${currentUser.email}`}
              >
                <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="max-w-[90px] truncate">{currentUser.name}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleSelect('login')}
                aria-current={activePage === 'login' || activePage === 'signup' ? 'page' : undefined}
                className={`ml-2 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                  activePage === 'login' || activePage === 'signup'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-blue-700 border-blue-200 hover:bg-blue-50'
                }`}
              >
                <LogIn className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Sign In</span>
              </button>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-xl text-slate-700 hover:bg-blue-50 hover:text-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" aria-hidden="true" />
            ) : (
              <Menu className="w-6 h-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="lg:hidden py-3 border-t border-blue-100 space-y-1"
          >
            {NAV_ITEMS.map(({ id, icon: Icon }) => {
              const isActive = activePage === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleSelect(id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-700 hover:bg-blue-50 hover:text-blue-700'
                  }`}
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{navLabels[id]}</span>
                  </span>
                  {id === 'checklist' && (
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                        isActive
                          ? 'bg-blue-500 text-white'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {completedChecklistCount}/{totalChecklistCount}
                    </span>
                  )}
                  {id === 'saved' && savedCount > 0 && (
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full font-semibold ${
                        isActive
                          ? 'bg-blue-500 text-white'
                          : 'bg-blue-100 text-blue-700'
                      }`}
                    >
                      {savedCount}
                    </span>
                  )}
                </button>
              );
            })}
            {onLanguageChange && (
              <div
                className="ml-2 inline-flex items-center rounded-lg border border-blue-200 bg-blue-50/60 p-0.5"
                role="group"
                aria-label="Language switcher"
              >
                {(['en', 'ta', 'hi'] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onLanguageChange(code)}
                    aria-pressed={language === code}
                    className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                      language === code
                        ? 'bg-blue-600 text-white'
                        : 'text-blue-700 hover:bg-blue-100'
                    }`}
                  >
                    {code === 'en' ? 'EN' : code === 'ta' ? 'தமிழ்' : 'हि'}
                  </button>
                ))}
              </div>
            )}
            {currentUser ? (
              <button
                type="button"
                onClick={onLogout}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 transition-colors cursor-pointer"
                title={`Signed in as ${currentUser.email}`}
              >
                <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Sign Out ({currentUser.name})</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleSelect('login')}
                aria-current={activePage === 'login' || activePage === 'signup' ? 'page' : undefined}
                className={`w-full mt-2 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-sm font-medium border transition-colors cursor-pointer ${
                  activePage === 'login' || activePage === 'signup'
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-blue-700 border-blue-200 hover:bg-blue-50'
                }`}
              >
                <LogIn className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Sign In</span>
              </button>
            )}
          </nav>
        )}
      </div>
    </header>
  );
}
