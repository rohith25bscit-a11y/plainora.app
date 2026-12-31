import {
  GraduationCap,
  Briefcase,
  HeartPulse,
  Home,
  Wallet,
  FileBadge,
  School,
  HandHeart,
  ArrowRight,
} from 'lucide-react';
import { NoticeCategory, PublicNotice } from '../../types/notice';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';

interface CategoriesViewProps {
  notices: PublicNotice[];
  onSelectCategory: (category: NoticeCategory) => void;
}

const CATEGORY_META: Array<{
  name: NoticeCategory;
  description: string;
  icon: typeof GraduationCap;
}> = [
  {
    name: 'Scholarships',
    description: 'Merit grants, need-based tuition aid, and student fellowships.',
    icon: GraduationCap,
  },
  {
    name: 'Jobs',
    description: 'Civil service exams, municipal openings, and youth apprenticeships.',
    icon: Briefcase,
  },
  {
    name: 'Healthcare',
    description: 'Free immunization clinics, preventive screenings, and health coverage.',
    icon: HeartPulse,
  },
  {
    name: 'Housing',
    description: 'Affordable rental lotteries, tenant support, and housing grants.',
    icon: Home,
  },
  {
    name: 'Pension',
    description: 'Senior life certificates, direct deposit renewals, and survivor benefits.',
    icon: Wallet,
  },
  {
    name: 'Certificates',
    description: 'Birth, marriage, and vital records requests and fee schedules.',
    icon: FileBadge,
  },
  {
    name: 'Admissions',
    description: 'Public Pre-K lotteries, magnet schools, and district enrollment.',
    icon: School,
  },
  {
    name: 'Welfare',
    description: 'Heating bill assistance, food vouchers, and family support programs.',
    icon: HandHeart,
  },
];

export function CategoriesView({ notices, onSelectCategory }: CategoriesViewProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Notice Categories</h1>
        <p className="text-sm text-slate-600 mt-1">
          Select a category to view demo public notices and plain-language guides.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {CATEGORY_META.map(({ name, description, icon: Icon }) => {
          const count = notices.filter((n) => n.category === name).length;
          return (
            <Card key={name} padding="md" className="flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700">
                    {count} {count === 1 ? 'notice' : 'notices'}
                  </span>
                </div>
                <h2 className="text-base font-bold text-slate-900">{name}</h2>
                <p className="text-sm text-slate-600 mt-1">{description}</p>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => onSelectCategory(name)}
                className="mt-5 w-full justify-between"
              >
                <span>Browse {name}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
