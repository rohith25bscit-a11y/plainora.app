import { ChangeEvent, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  CheckSquare,
  Copy,
  DollarSign,
  FileCheck2,
  FileUp,
  HelpCircle,
  Printer,
  RotateCcw,
  Sparkles,
  Users,
} from 'lucide-react';
import { simplifyNoticeWithFallback } from '../utils/simplifier';
import { extractNoticeFromFile } from '../utils/fileExtractor';
import { SimplifiedResult } from '../types/notice';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { Textarea } from './ui/FormField';
import { Alert } from './ui/Alert';
import { Loader } from './ui/Loader';

const MAX_CHARS = 5000;
const MIN_CHARS = 20;

const SAMPLE_LEGAL_TEXT =
  'NOTICE IS HEREBY GIVEN that pursuant to Municipal Code Section 9.14, all property owners residing within the designated service perimeter shall be required to remit annual stormwater utility fees prior to March 15, 2027. Failure to tender payment by the aforementioned date will result in a late assessment. Interested parties may submit written remonstrances prior to February 28, 2027.';

interface CustomSimplifierProps {
  onGoToChecklist?: () => void;
}

export function CustomSimplifier({ onGoToChecklist }: CustomSimplifierProps = {}) {
  const [inputText, setInputText] = useState('');
  const [result, setResult] = useState<SimplifiedResult | null>(null);
  const [isSimplifying, setIsSimplifying] = useState(false);
  const [isExtracting, setIsExtracting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);
  const [ocrWarning, setOcrWarning] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCopy = async () => {
    if (!result) return;
    const formatted = [
      `SUMMARY:\n${result.summary}`,
      `SIMPLIFIED TEXT:\n${result.simplifiedText}`,
      result.detectedDates.length ? `DATES:\n- ${result.detectedDates.join('\n- ')}` : '',
      result.fees.length ? `FEES:\n- ${result.fees.join('\n- ')}` : '',
      result.actionItems.length ? `NEXT ACTIONS:\n- ${result.actionItems.join('\n- ')}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setError('Could not copy to clipboard in this browser.');
    }
  };

  const handleSimplify = async () => {
    const trimmed = inputText.trim();
    if (!trimmed) {
      setError('Please enter or upload a public notice before clicking Simplify.');
      setResult(null);
      return;
    }
    if (trimmed.length < MIN_CHARS) {
      setError(`Please enter at least ${MIN_CHARS} characters so we can simplify it effectively.`);
      setResult(null);
      return;
    }
    if (trimmed.length > MAX_CHARS) {
      setError(`Text exceeds the ${MAX_CHARS.toLocaleString()} character limit.`);
      setResult(null);
      return;
    }

    setError(null);
    setIsSimplifying(true);
    try {
      const output = await simplifyNoticeWithFallback(trimmed);
      setResult(output);
    } catch {
      setError('Something went wrong while simplifying the notice. Please try again.');
    } finally {
      setIsSimplifying(false);
    }
  };

  const handleLoadSample = () => {
    setError(null);
    setUploadedFileName(null);
    setInputText(SAMPLE_LEGAL_TEXT);
    setResult(null);
  };

  const handleClear = () => {
    setInputText('');
    setResult(null);
    setError(null);
    setUploadStatus(null);
    setOcrWarning(null);
    setUploadedFileName(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setUploadStatus(null);
    setOcrWarning(null);
    setResult(null);
    setIsExtracting(true);
    setUploadedFileName(file.name);

    try {
      const outcome = await extractNoticeFromFile(file);
      if (outcome.ok) {
        setInputText(outcome.text.slice(0, MAX_CHARS));
        setUploadStatus(outcome.message);
      } else if (outcome.errorType === 'scanned-pdf') {
        setOcrWarning(outcome.message);
      } else {
        setError(outcome.message);
      }
    } finally {
      setIsExtracting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Simplify a Public Notice</h1>
        <p className="text-sm text-slate-600 mt-1">
          Paste text or upload a .TXT/.PDF notice to translate legal jargon into plain language.
        </p>
      </div>

      {error && (
        <Alert variant="error" title="Action Needed" onDismiss={() => setError(null)}>
          {error}
        </Alert>
      )}

      {ocrWarning && (
        <Alert variant="warning" title="OCR Needed for Scanned PDF" onDismiss={() => setOcrWarning(null)}>
          {ocrWarning}
        </Alert>
      )}

      {uploadStatus && (
        <Alert variant="success" title="Text Extracted Successfully" onDismiss={() => setUploadStatus(null)}>
          {uploadStatus}
        </Alert>
      )}

      {isExtracting && (
        <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center">
          <Loader label={`Extracting text from ${uploadedFileName ?? 'file'}...`} />
        </div>
      )}

      {/* Side-by-side on desktop, stacked on mobile */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Original Input Panel */}
        <Card padding="lg" className="flex flex-col space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-slate-900">Original Text</h2>
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="secondary" size="sm" onClick={handleLoadSample}>
                Sample Notice
              </Button>
              <Button
                variant="outline"
                size="sm"
                leftIcon={<FileUp className="w-3.5 h-3.5" />}
                onClick={() => fileInputRef.current?.click()}
              >
                Upload PDF/TXT
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".txt,.pdf,text/plain,application/pdf"
                onChange={handleFileUpload}
                className="sr-only"
                aria-label="Upload PDF or TXT notice file"
              />
            </div>
          </div>

          {uploadedFileName && (
            <p className="text-xs text-blue-700 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-lg">
              File selected: <strong>{uploadedFileName}</strong>
            </p>
          )}

          <div className="flex-1 flex flex-col">
            <Textarea
              label="Original government notice text"
              hideLabel
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                if (error) setError(null);
              }}
              placeholder="Paste dense public notice text here (e.g., 'NOTICE IS HEREBY GIVEN that pursuant to...')"
              rows={10}
              maxLength={MAX_CHARS}
              className="flex-1 resize-none"
            />
            <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
              <span>Minimum {MIN_CHARS} characters</span>
              <span className={inputText.length > MAX_CHARS ? 'text-rose-600 font-semibold' : ''}>
                {inputText.length.toLocaleString()} / {MAX_CHARS.toLocaleString()} characters
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <Button
              variant="primary"
              size="md"
              leftIcon={<Sparkles className="w-4 h-4" />}
              isLoading={isSimplifying}
              onClick={handleSimplify}
            >
              Simplify Notice
            </Button>
            <Button
              variant="ghost"
              size="md"
              leftIcon={<RotateCcw className="w-4 h-4" />}
              onClick={handleClear}
              disabled={!inputText && !result && !uploadedFileName}
            >
              Clear
            </Button>
          </div>
        </Card>

        {/* Simplified Output Panel */}
        <Card padding="lg" className="flex flex-col space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <Sparkles className="w-5 h-5 text-blue-600" aria-hidden="true" />
              Simplified Text
            </h2>
            {result && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-1 rounded-full">
                  {result.source === 'ai-backend'
                    ? 'AI-Generated Content'
                    : 'Demo Fallback (Rule-Based)'}
                </span>
                <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2.5 py-1 rounded-full">
                  {result.replacementsCount} phrase{result.replacementsCount === 1 ? '' : 's'} simplified
                </span>
              </div>
            )}
          </div>

          {result && (
            <div className="flex flex-wrap items-center gap-2 pb-1 print:hidden">
              <Button
                variant="outline"
                size="sm"
                leftIcon={copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                onClick={handleCopy}
              >
                {copied ? 'Copied!' : 'Copy'}
              </Button>
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Printer className="w-3.5 h-3.5" />}
                onClick={() => window.print()}
              >
                Print
              </Button>
              {onGoToChecklist && (
                <Button
                  variant="secondary"
                  size="sm"
                  leftIcon={<CheckSquare className="w-3.5 h-3.5" />}
                  onClick={onGoToChecklist}
                >
                  Add to Checklist
                </Button>
              )}
            </div>
          )}

          {isSimplifying ? (
            <div className="flex-1 min-h-[200px] rounded-xl bg-blue-50/50 border border-blue-100 flex items-center justify-center">
              <Loader label="Simplifying your public notice..." />
            </div>
          ) : result ? (
            <>
              <Alert variant="info" title="Summary">
                {result.summary}
              </Alert>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-800 leading-relaxed">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-1.5">
                  Plain-Language Rewrite
                </p>
                {result.simplifiedText}
              </div>

              {result.warnings.length > 0 && (
                <Alert variant="warning" title="Conditions & Warnings">
                  <ul className="space-y-1 text-xs">
                    {result.warnings.map((w) => (
                      <li key={w}>• {w}</li>
                    ))}
                  </ul>
                </Alert>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                    <Users className="w-4 h-4 text-blue-600" aria-hidden="true" />
                    Eligibility
                  </h3>
                  {result.eligibility.length > 0 ? (
                    <ul className="space-y-1 text-xs text-slate-700">
                      {result.eligibility.map((item) => (
                        <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-slate-400">Not stated in notice.</p>
                  )}
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                    <Calendar className="w-4 h-4 text-blue-600" aria-hidden="true" />
                    Dates &amp; Deadlines
                  </h3>
                  {result.detectedDates.length > 0 ? (
                    <ul className="space-y-1 text-xs text-slate-800 font-medium">
                      {result.detectedDates.map((d) => (
                        <li key={d}>• {d}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-slate-400">No dates stated.</p>
                  )}
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                    <FileCheck2 className="w-4 h-4 text-blue-600" aria-hidden="true" />
                    Documents
                  </h3>
                  {result.documents.length > 0 ? (
                    <ul className="space-y-1 text-xs text-slate-700">
                      {result.documents.map((doc) => (
                        <li key={doc}>• {doc}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-slate-400">Not stated in notice.</p>
                  )}
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                  <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                    <DollarSign className="w-4 h-4 text-blue-600" aria-hidden="true" />
                    Fees
                  </h3>
                  {result.fees.length > 0 ? (
                    <ul className="space-y-1 text-xs text-slate-800 font-medium">
                      {result.fees.map((f) => (
                        <li key={f}>• {f}</li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-slate-400">No fee amount stated.</p>
                  )}
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-200">
                <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-blue-800 mb-1.5">
                  <ArrowRight className="w-4 h-4 text-blue-600" aria-hidden="true" />
                  Next Action
                </h3>
                <p className="text-xs text-blue-950">
                  {result.actionItems[0] ??
                    'Review the dates and missing information above, then verify details with the issuing department.'}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                  <CheckCircle2 className="w-4 h-4 text-blue-600" aria-hidden="true" />
                  Steps
                </h3>
                {result.actionItems.length > 0 ? (
                  <ul className="space-y-1 text-xs text-slate-700">
                    {result.actionItems.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-slate-400">No direct action steps detected.</p>
                )}
              </div>

              {result.missingInfo.length > 0 && (
                <div className="p-3.5 rounded-xl bg-amber-50/60 border border-amber-200">
                  <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-amber-800 mb-1.5">
                    <HelpCircle className="w-4 h-4 text-amber-600" aria-hidden="true" />
                    Missing Information (Not Stated in Text)
                  </h3>
                  <ul className="space-y-1 text-xs text-amber-900">
                    {result.missingInfo.map((m) => (
                      <li key={m}>• {m}</li>
                    ))}
                  </ul>
                </div>
              )}

              <p className="text-xs text-slate-500 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                {result.readingLevelNote} Never invents facts missing from your text.
              </p>
            </>
          ) : (
            <div className="flex-1 min-h-[200px] p-6 rounded-xl bg-blue-50/40 border border-dashed border-blue-200 text-sm text-slate-500 flex flex-col items-center justify-center text-center">
              <Sparkles className="w-6 h-6 text-blue-400 mb-2" aria-hidden="true" />
              <p className="font-medium text-slate-700">Ready to simplify</p>
              <p className="text-xs mt-1 max-w-xs">
                Paste a government notice or click &ldquo;Sample Notice&rdquo;, then press{' '}
                <strong>Simplify Notice</strong>.
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
