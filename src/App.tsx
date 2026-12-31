import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { PUBLIC_NOTICES } from './data/notices';
import { NoticeCategory, UrgencyLevel } from './types/notice';
import { Header, NavPage } from './components/Header';
import { Footer } from './components/Footer';
import { NoticeDetail } from './components/NoticeDetail';
import { CustomSimplifier } from './components/CustomSimplifier';
import { BrowseNoticesView } from './components/views/BrowseNoticesView';
import { HomeView } from './components/views/HomeView';
import { CategoriesView } from './components/views/CategoriesView';
import { ChecklistView } from './components/views/ChecklistView';
import { SavedNoticesView } from './components/views/SavedNoticesView';
import {
  DEFAULT_SETTINGS,
  SettingsView,
  UserSettings,
} from './components/views/SettingsView';
import { AboutView } from './components/views/AboutView';
import { AuthUser, AuthView } from './components/views/AuthView';
import { NotFoundView } from './components/views/NotFoundView';
import { NoticeCard } from './components/NoticeCard';
import { Card } from './components/ui/Card';
import { Button } from './components/ui/Button';
import { filterNoticesByQuery } from './components/NoticeSearch';
import {
  DeadlineFilter,
  PublicationFilter,
  SortOption,
} from './components/SearchAndFilter';
import {
  categoryToSlug,
  pageToPath,
  parseRoute,
  RouteMatch,
} from './utils/router';

const STORAGE_KEY = 'plainora_checklist_progress_v1';
const SAVED_NOTICES_KEY = 'plainora_saved_notices_v1';
const SETTINGS_KEY = 'plainora_settings_v1';
const SESSION_KEY = 'plainora_auth_session_v1';

export function App() {
  const [route, setRoute] = useState<RouteMatch>(() =>
    parseRoute(window.location.pathname)
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('All');
  const [selectedCategory, setSelectedCategory] = useState<NoticeCategory | 'All'>('All');
  const [selectedPublication, setSelectedPublication] = useState<PublicationFilter>('All');
  const [selectedDeadline, setSelectedDeadline] = useState<DeadlineFilter>('All');
  const [selectedUrgency, setSelectedUrgency] = useState<UrgencyLevel | 'All'>('All');
  const [sortBy, setSortBy] = useState<SortOption>('newest');

  const [completedIds, setCompletedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [savedNoticeIds, setSavedNoticeIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(SAVED_NOTICES_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [settings, setSettings] = useState<UserSettings>(() => {
    try {
      const saved = localStorage.getItem(SETTINGS_KEY);
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  const [currentUser, setCurrentUser] = useState<AuthUser | null>(() => {
    try {
      const saved = localStorage.getItem(SESSION_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const handleAuthSuccess = (user: AuthUser) => {
    setCurrentUser(user);
    try {
      localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    } catch {
      // Ignore storage errors
    }
    handleNavigate('home');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
    handleNavigate('login');
  };

  useEffect(() => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage errors
    }
    const root = document.documentElement;
    root.lang = settings.language;
    root.dataset.fontSize = settings.fontSize;
    root.classList.toggle('relaxed-lines', settings.relaxedLineHeight);
    root.classList.toggle('wide-spacing', settings.wideLetterSpacing);
    root.classList.toggle('high-contrast', settings.highContrast);
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_NOTICES_KEY, JSON.stringify(savedNoticeIds));
    } catch {
      // Ignore storage errors
    }
  }, [savedNoticeIds]);

  const handleToggleSaveNotice = (noticeId: string) => {
    setSavedNoticeIds((prev) => ({
      ...prev,
      [noticeId]: !prev[noticeId],
    }));
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [completedIds]);

  // Listen to browser Back / Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToPath = (path: string) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setRoute(parseRoute(path));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page: NavPage) => {
    navigateToPath(pageToPath(page));
  };

  // Update document.title based on active route
  useEffect(() => {
    const base = 'Plainora';
    switch (route.page) {
      case 'home':
        document.title = `Home — ${base}`;
        break;
      case 'browse':
        document.title = `Browse Notices — ${base}`;
        break;
      case 'notice-detail': {
        const found = PUBLIC_NOTICES.find((n) => n.id === route.noticeId);
        document.title = found
          ? `${found.title} — ${base}`
          : `Notice Not Found — ${base}`;
        break;
      }
      case 'simplify':
        document.title = `Simplify Notice — ${base}`;
        break;
      case 'categories':
        document.title = `Categories — ${base}`;
        break;
      case 'category-detail':
        document.title = `${route.category} — ${base}`;
        break;
      case 'checklist':
        document.title = `My Checklist — ${base}`;
        break;
      case 'saved':
        document.title = `Saved Notices — ${base}`;
        break;
      case 'settings':
        document.title = `Settings — ${base}`;
        break;
      case 'about':
        document.title = `About — ${base}`;
        break;
      case 'login':
        document.title = `Sign In — ${base}`;
        break;
      case 'signup':
        document.title = `Sign Up — ${base}`;
        break;
      case 'not-found':
        document.title = `Page Not Found — ${base}`;
        break;
    }
  }, [route]);

  const filteredNotices = useMemo(() => {
    const referenceDate = new Date('2026-12-31T00:00:00').getTime();
    const msPerDay = 1000 * 60 * 60 * 24;

    const queryFiltered = filterNoticesByQuery(PUBLIC_NOTICES, searchQuery);
    const matched = queryFiltered.filter((notice) => {
      const matchesDept =
        selectedDepartment === 'All' || notice.department === selectedDepartment;
      const matchesCategory =
        selectedCategory === 'All' || notice.category === selectedCategory;
      const matchesUrgency =
        selectedUrgency === 'All' || notice.urgency === selectedUrgency;

      let matchesPublication = true;
      if (selectedPublication !== 'All') {
        const pubTime = new Date(`${notice.dates.published}T00:00:00`).getTime();
        const daysAgo = (referenceDate - pubTime) / msPerDay;
        if (selectedPublication === 'last-7-days') matchesPublication = daysAgo <= 7;
        if (selectedPublication === 'last-14-days') matchesPublication = daysAgo <= 14;
        if (selectedPublication === 'last-30-days') matchesPublication = daysAgo <= 30;
      }

      let matchesDeadline = true;
      if (selectedDeadline !== 'All') {
        const dueTime = new Date(`${notice.dates.deadline}T00:00:00`).getTime();
        const daysUntil = (dueTime - referenceDate) / msPerDay;
        if (selectedDeadline === 'within-30-days') matchesDeadline = daysUntil <= 30;
        if (selectedDeadline === 'within-60-days') matchesDeadline = daysUntil <= 60;
        if (selectedDeadline === 'later') matchesDeadline = daysUntil > 60;
      }

      if (!currentUser) {
    return (
      <div className="min-h-screen flex flex-col justify-center bg-blue-50/40 text-slate-900 px-4">
        <AuthView
          mode={route.page === 'signup' ? 'signup' : 'login'}
          onSwitchMode={(nextMode) => handleNavigate(nextMode)}
          onAuthSuccess={handleAuthSuccess}
        />
      </div>
    );
  }

  return (
        matchesDept &&
        matchesCategory &&
        matchesUrgency &&
        matchesPublication &&
        matchesDeadline
      );
    });

    return [...matched].sort((a, b) => {
      if (sortBy === 'newest') return b.dates.published.localeCompare(a.dates.published);
      if (sortBy === 'oldest') return a.dates.published.localeCompare(b.dates.published);
      return a.title.localeCompare(b.title);
    });
  }, [
    searchQuery,
    selectedDepartment,
    selectedCategory,
    selectedPublication,
    selectedDeadline,
    selectedUrgency,
    sortBy,
  ]);

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    selectedDepartment !== 'All' ||
    selectedCategory !== 'All' ||
    selectedPublication !== 'All' ||
    selectedDeadline !== 'All' ||
    selectedUrgency !== 'All' ||
    sortBy !== 'newest';

  const handleResetAllFilters = () => {
    setSearchQuery('');
    setSelectedDepartment('All');
    setSelectedCategory('All');
    setSelectedPublication('All');
    setSelectedDeadline('All');
    setSelectedUrgency('All');
    setSortBy('newest');
  };

  const totalChecklistCount = useMemo(
    () => PUBLIC_NOTICES.reduce((sum, n) => sum + n.steps.length, 0),
    []
  );

  const completedChecklistCount = useMemo(
    () => Object.values(completedIds).filter(Boolean).length,
    [completedIds]
  );

  const handleToggleChecklistItem = (id: string) => {
    setCompletedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleSelectCategory = (category: NoticeCategory) => {
    navigateToPath(`/categories/${categoryToSlug(category)}`);
  };

  const handleOpenNotice = (noticeId: string) => {
    navigateToPath(`/notices/${encodeURIComponent(noticeId)}`);
  };

  const handleSearchSubmit = (query: string) => {
    setSearchQuery(query);
    setSelectedCategory('All');
    setSelectedUrgency('All');
    handleNavigate('browse');
  };

  const headerActivePage: NavPage =
    route.page === 'notice-detail'
      ? 'browse'
      : route.page === 'category-detail'
        ? 'categories'
        : route.page === 'not-found'
          ? 'home'
          : route.page;

  if (!currentUser) {
    return (
      <div className="min-h-screen flex flex-col justify-center bg-blue-50/40 text-slate-900 px-4">
        <AuthView
          mode={route.page === 'signup' ? 'signup' : 'login'}
          onSwitchMode={(nextMode) => handleNavigate(nextMode)}
          onAuthSuccess={handleAuthSuccess}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-blue-50/40 text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-blue-600 focus:text-white focus:rounded-lg focus:shadow-md"
      >
        Skip to main content
      </a>

      <Header
        activePage={headerActivePage}
        onNavigate={handleNavigate}
        completedChecklistCount={completedChecklistCount}
        totalChecklistCount={totalChecklistCount}
        savedCount={Object.values(savedNoticeIds).filter(Boolean).length}
        currentUser={currentUser}
        onLogout={handleLogout}
        language={settings.language}
        onLanguageChange={(lang) => setSettings((prev) => ({ ...prev, language: lang }))}
      />

      <main
        id="main-content"
        className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8"
      >
        {route.page === 'home' && (
          <HomeView
            notices={PUBLIC_NOTICES}
            completedChecklistCount={completedChecklistCount}
            totalChecklistCount={totalChecklistCount}
            onNavigate={handleNavigate}
            onSearchSubmit={handleSearchSubmit}
            onOpenNotice={handleOpenNotice}
            onSelectCategory={handleSelectCategory}
          />
        )}

        {route.page === 'browse' && (
          <BrowseNoticesView
            allNotices={PUBLIC_NOTICES}
            notices={filteredNotices}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedDepartment={selectedDepartment}
            onDepartmentChange={setSelectedDepartment}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            selectedPublication={selectedPublication}
            onPublicationChange={setSelectedPublication}
            selectedDeadline={selectedDeadline}
            onDeadlineChange={setSelectedDeadline}
            selectedUrgency={selectedUrgency}
            onUrgencyChange={setSelectedUrgency}
            sortBy={sortBy}
            onSortChange={setSortBy}
            hasActiveFilters={hasActiveFilters}
            onResetAll={handleResetAllFilters}
            completedIds={completedIds}
            onOpenNotice={handleOpenNotice}
          />
        )}

        {route.page === 'notice-detail' && (() => {
          const notice = PUBLIC_NOTICES.find((n) => n.id === route.noticeId);
          if (!notice) {
            return (
              <NotFoundView
                path={`/notices/${route.noticeId}`}
                onNavigate={handleNavigate}
              />
            );
          }
          return (
            <div className="space-y-4 max-w-4xl mx-auto">
              <NoticeDetail
                notice={notice}
                completedIds={completedIds}
                onToggleChecklistItem={handleToggleChecklistItem}
                isSaved={Boolean(savedNoticeIds[notice.id])}
                onToggleSave={handleToggleSaveNotice}
                onGoToChecklist={() => handleNavigate('checklist')}
                onBack={() => handleNavigate('browse')}
              />
            </div>
          );
        })()}

        {route.page === 'simplify' && (
          <CustomSimplifier onGoToChecklist={() => handleNavigate('checklist')} />
        )}

        {route.page === 'categories' && (
          <CategoriesView
            notices={PUBLIC_NOTICES}
            onSelectCategory={handleSelectCategory}
          />
        )}

        {route.page === 'category-detail' && (() => {
          const categoryNotices = PUBLIC_NOTICES.filter(
            (n) => n.category === route.category
          );
          return (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <Button
                    variant="ghost"
                    size="sm"
                    leftIcon={<ArrowLeft className="w-4 h-4" />}
                    onClick={() => handleNavigate('categories')}
                    className="mb-2 px-0 hover:bg-transparent"
                  >
                    Back to Categories
                  </Button>
                  <h1 className="text-2xl font-bold text-slate-900">
                    {route.category}
                  </h1>
                  <p className="text-sm text-slate-600 mt-1">
                    Showing {categoryNotices.length}{' '}
                    {categoryNotices.length === 1 ? 'notice' : 'notices'} in this category.
                  </p>
                </div>
              </div>

              {categoryNotices.length === 0 ? (
                <Card padding="lg" className="text-center py-10">
                  <p className="text-slate-700 font-medium">
                    There are currently no active notices in {route.category}.
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="mt-4"
                    onClick={() => handleNavigate('categories')}
                  >
                    Explore Other Categories
                  </Button>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {categoryNotices.map((notice) => (
                    <NoticeCard
                      key={notice.id}
                      notice={notice}
                      isSelected={false}
                      onSelect={() => handleOpenNotice(notice.id)}
                      completedIds={completedIds}
                    />
                  ))}
                </div>
              )}
            </div>
          );
        })()}

        {route.page === 'checklist' && (
          <ChecklistView
            notices={PUBLIC_NOTICES}
            completedIds={completedIds}
            onToggleChecklistItem={handleToggleChecklistItem}
            onOpenNotice={handleOpenNotice}
          />
        )}

        {route.page === 'saved' && (
          <SavedNoticesView
            notices={PUBLIC_NOTICES}
            savedNoticeIds={savedNoticeIds}
            onToggleSave={handleToggleSaveNotice}
            onOpenNotice={handleOpenNotice}
            onBrowseNotices={() => handleNavigate('browse')}
          />
        )}

        {route.page === 'settings' && (
          <SettingsView
            settings={settings}
            onChange={setSettings}
            onReset={() => setSettings(DEFAULT_SETTINGS)}
          />
        )}

        {route.page === 'about' && <AboutView onNavigate={handleNavigate} />}

        {(route.page === 'login' || route.page === 'signup') && (
          <AuthView
            mode={route.page}
            onSwitchMode={(nextMode) => handleNavigate(nextMode)}
            onAuthSuccess={handleAuthSuccess}
          />
        )}

        {route.page === 'not-found' && (
          <NotFoundView path={route.path} onNavigate={handleNavigate} />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
