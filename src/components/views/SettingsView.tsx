import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Select } from '../ui/FormField';
import { Alert } from '../ui/Alert';
import { AppLanguage, TRANSLATIONS } from '../../utils/i18n';

export type { AppLanguage };
export type FontSizeOption = 'normal' | 'large' | 'xlarge';

export interface UserSettings {
  language: AppLanguage;
  fontSize: FontSizeOption;
  relaxedLineHeight: boolean;
  wideLetterSpacing: boolean;
  highContrast: boolean;
}

export const DEFAULT_SETTINGS: UserSettings = {
  language: 'en',
  fontSize: 'normal',
  relaxedLineHeight: false,
  wideLetterSpacing: false,
  highContrast: false,
};

interface SettingsViewProps {
  settings: UserSettings;
  onChange: (next: UserSettings) => void;
  onReset: () => void;
}

export function SettingsView({ settings, onChange, onReset }: SettingsViewProps) {
  const t = TRANSLATIONS[settings.language].settings;
  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <SlidersHorizontal className="w-6 h-6 text-blue-600" aria-hidden="true" />
            {t.title}
          </h1>
          <p className="text-sm text-slate-600 mt-1">{t.subtitle}</p>
        </div>

        <Button
          variant="outline"
          size="sm"
          leftIcon={<RotateCcw className="w-3.5 h-3.5" />}
          onClick={onReset}
        >
          {t.resetDefaults}
        </Button>
      </div>

      <Alert variant="info" title={t.savedLocallyTitle}>
        {t.savedLocallyDesc}
      </Alert>

      {/* Language */}
      <Card padding="lg" className="space-y-3">
        <h2 className="text-base font-bold text-slate-900">{t.languageHeading}</h2>
        <Select
          label="Preferred interface language"
          value={settings.language}
          onChange={(e) =>
            onChange({ ...settings, language: e.target.value as AppLanguage })
          }
          helperText="Sets the preferred language attribute for assistive technologies and future translations."
        >
          <option value="en">English (EN)</option>
          <option value="ta">தமிழ் (Tamil — TA)</option>
          <option value="hi">हिन्दी (Hindi — HI)</option>
        </Select>
      </Card>

      {/* Font Size */}
      <Card padding="lg" className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">Font Size</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Adjust base text size throughout Plainora.
          </p>
        </div>

        <div className="flex flex-wrap gap-3" role="group" aria-label="Font size options">
          {(
            [
              { id: 'normal', label: 'Normal (100%)' },
              { id: 'large', label: 'Large (112%)' },
              { id: 'xlarge', label: 'Extra Large (125%)' },
            ] as const
          ).map((option) => {
            const isActive = settings.fontSize === option.id;
            return (
              <Button
                key={option.id}
                variant={isActive ? 'primary' : 'outline'}
                size="md"
                aria-pressed={isActive}
                onClick={() => onChange({ ...settings, fontSize: option.id })}
              >
                {option.label}
              </Button>
            );
          })}
        </div>
      </Card>

      {/* Readability & High Contrast */}
      <Card padding="lg" className="space-y-4">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Readability &amp; Contrast
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Enable visual adjustments to make long public notices easier to read.
          </p>
        </div>

        <div className="space-y-3">
          <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 hover:bg-blue-50/40 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.relaxedLineHeight}
              onChange={(e) =>
                onChange({ ...settings, relaxedLineHeight: e.target.checked })
              }
              className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600 cursor-pointer"
            />
            <div>
              <span className="block text-sm font-semibold text-slate-900">
                Extra Line Spacing
              </span>
              <span className="block text-xs text-slate-500">
                Increases vertical space between lines of text for easier reading.
              </span>
            </div>
          </label>

          <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 hover:bg-blue-50/40 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.wideLetterSpacing}
              onChange={(e) =>
                onChange({ ...settings, wideLetterSpacing: e.target.checked })
              }
              className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600 cursor-pointer"
            />
            <div>
              <span className="block text-sm font-semibold text-slate-900">
                Wider Letter &amp; Word Spacing
              </span>
              <span className="block text-xs text-slate-500">
                Adds subtle horizontal spacing to help prevent visual crowding.
              </span>
            </div>
          </label>

          <label className="flex items-start gap-3 p-3.5 rounded-xl border border-slate-200 hover:bg-blue-50/40 cursor-pointer">
            <input
              type="checkbox"
              checked={settings.highContrast}
              onChange={(e) =>
                onChange({ ...settings, highContrast: e.target.checked })
              }
              className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-600 cursor-pointer"
            />
            <div>
              <span className="block text-sm font-semibold text-slate-900">
                High-Contrast Mode
              </span>
              <span className="block text-xs text-slate-500">
                Enhances text contrast and border visibility across the entire app.
              </span>
            </div>
          </label>
        </div>
      </Card>
    </div>
  );
}
