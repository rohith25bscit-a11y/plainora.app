import { NoticeCategory } from '../types/notice';
import { NavPage } from '../components/Header';

export type RouteMatch =
  | { page: 'home' }
  | { page: 'browse' }
  | { page: 'notice-detail'; noticeId: string }
  | { page: 'simplify' }
  | { page: 'categories' }
  | { page: 'category-detail'; category: NoticeCategory }
  | { page: 'checklist' }
  | { page: 'saved' }
  | { page: 'settings' }
  | { page: 'about' }
  | { page: 'login' }
  | { page: 'signup' }
  | { page: 'not-found'; path: string };

const CATEGORY_SLUGS: Record<string, NoticeCategory> = {
  scholarships: 'Scholarships',
  jobs: 'Jobs',
  healthcare: 'Healthcare',
  housing: 'Housing',
  pension: 'Pension',
  certificates: 'Certificates',
  admissions: 'Admissions',
  welfare: 'Welfare',
};

export function categoryToSlug(category: NoticeCategory): string {
  return category.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

export function pageToPath(page: NavPage): string {
  switch (page) {
    case 'home':
      return '/';
    case 'browse':
      return '/notices';
    case 'simplify':
      return '/simplify';
    case 'categories':
      return '/categories';
    case 'checklist':
      return '/checklist';
    case 'saved':
      return '/saved';
    case 'settings':
      return '/settings';
    case 'about':
      return '/about';
    case 'login':
      return '/login';
    case 'signup':
      return '/signup';
  }
}

export function parseRoute(pathname: string): RouteMatch {
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (cleanPath === '/') return { page: 'home' };
  if (cleanPath === '/notices') return { page: 'browse' };
  if (cleanPath === '/simplify') return { page: 'simplify' };
  if (cleanPath === '/categories') return { page: 'categories' };
  if (cleanPath === '/checklist') return { page: 'checklist' };
  if (cleanPath === '/saved') return { page: 'saved' };
  if (cleanPath === '/settings') return { page: 'settings' };
  if (cleanPath === '/about') return { page: 'about' };
  if (cleanPath === '/login') return { page: 'login' };
  if (cleanPath === '/signup') return { page: 'signup' };

  if (cleanPath.startsWith('/notices/')) {
    const noticeId = decodeURIComponent(cleanPath.slice('/notices/'.length));
    if (noticeId) return { page: 'notice-detail', noticeId };
  }

  if (cleanPath.startsWith('/categories/')) {
    const slug = cleanPath.slice('/categories/'.length).toLowerCase();
    const category = CATEGORY_SLUGS[slug];
    if (category) return { page: 'category-detail', category };
  }

  return { page: 'not-found', path: cleanPath };
}
