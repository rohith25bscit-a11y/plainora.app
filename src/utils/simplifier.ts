import { SimplifiedResult } from '../types/notice';

const JARGON_REPLACEMENTS: Array<[RegExp, string]> = [
  [/\bpursuant to\b/gi, 'under'],
  [/\bhereinafter\b/gi, 'from now on'],
  [/\baforementioned\b/gi, 'mentioned above'],
  [/\bnotwithstanding\b/gi, 'even though'],
  [/\bshall be required to\b/gi, 'must'],
  [/\bshall\b/gi, 'will'],
  [/\bcommence\b/gi, 'start'],
  [/\bterminate\b/gi, 'end'],
  [/\bremit\b/gi, 'pay or send'],
  [/\btendered\b/gi, 'submitted'],
  [/\btender\b/gi, 'submit'],
  [/\bprior to\b/gi, 'before'],
  [/\bsubsequent to\b/gi, 'after'],
  [/\bremonstrances\b/gi, 'objections'],
  [/\bpotable water\b/gi, 'drinking water'],
  [/\bresiding within\b/gi, 'living in'],
  [/\bdesignated service perimeter\b/gi, 'affected area'],
  [/\btransient\b/gi, 'temporary'],
  [/\bnotice is hereby given\b/gi, 'Please note'],
  [/\bbe advised that\b/gi, 'Please know that'],
  [/\bhereby\b/gi, ''],
  [/\bin order to\b/gi, 'to'],
  [/\bwith respect to\b/gi, 'about'],
  [/\bpertaining to\b/gi, 'about'],
  [/\bfacilitate\b/gi, 'help'],
  [/\butilize\b/gi, 'use'],
  [/\bindemnification\b/gi, 'insurance or financial protection'],
];

const DATE_PATTERN =
  /\b(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2}(?:,\s+\d{4})?|\b\d{1,2}\/\d{1,2}\/\d{2,4}\b|\b\d{4}-\d{2}-\d{2}\b/gi;

const FEE_PATTERN = /(?:₹|Rs\.?\s?|INR\s?|\$)\d+(?:,\d+)*(?:\.\d{2})?|\bfree\b|\bno (?:application )?fee\b|\bwaived\b/gi;

/**
 * Deterministic demo fallback that only extracts facts present in the input text.
 * Never invents dates, fees, eligibility, or documents.
 */
export function simplifyNoticeText(rawText: string): SimplifiedResult {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return {
      simplifiedText: '',
      summary: '',
      replacementsCount: 0,
      detectedDates: [],
      eligibility: [],
      documents: [],
      fees: [],
      actionItems: [],
      warnings: [],
      missingInfo: [],
      readingLevelNote: 'Paste a public notice above to see a plain-language version.',
      source: 'demo-fallback',
    };
  }

  let simplified = trimmed;
  let replacementsCount = 0;

  for (const [pattern, replacement] of JARGON_REPLACEMENTS) {
    const matches = simplified.match(pattern);
    if (matches) {
      replacementsCount += matches.length;
      simplified = simplified.replace(pattern, replacement);
    }
  }

  simplified = simplified.replace(/\s{2,}/g, ' ').replace(/\s+([.,;:])/g, '$1').trim();

  const sentences = simplified
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const summary = sentences[0] ?? simplified;
  const detectedDates = Array.from(new Set(trimmed.match(DATE_PATTERN) ?? []));
  const feeMatches = Array.from(new Set(trimmed.match(FEE_PATTERN) ?? []));

  const eligibility = sentences.filter((s) =>
    /\b(eligible|eligibility|qualified|property owners|residents|students|applicants|aged|income|households)\b/i.test(
      s
    )
  );

  const documents = sentences.filter((s) =>
    /\b(document|certificate|id|photo id|transcript|tax return|pay stub|proof|bill|form|card|letter|application)\b/i.test(
      s
    )
  );

  const actionItems = sentences.filter((s) =>
    /\b(must|need to|submit|pay|attend|avoid|check|file|contact|renew|apply|upload|bring)\b/i.test(
      s
    )
  );

  const warnings = sentences.filter((s) =>
    /\b(failure to|late|penalty|suspended|disconnection|fine|assessment|expired|mandatory|required)\b/i.test(
      s
    )
  );

  const missingInfo: string[] = [];
  if (detectedDates.length === 0) missingInfo.push('No specific deadline or date stated.');
  if (feeMatches.length === 0) missingInfo.push('No fee amount or cost stated.');
  if (eligibility.length === 0) missingInfo.push('Eligibility rules are not explicitly listed.');
  if (documents.length === 0) missingInfo.push('Required documents are not explicitly listed.');
  if (!/\b(http|www\.|@|\(\d{3}\)|\d{3}-\d{4})\b/i.test(trimmed)) {
    missingInfo.push('No contact phone, email, or official website link stated.');
  }

  const wordCount = simplified.split(/\s+/).length;
  const readingLevelNote =
    replacementsCount > 0
      ? `Replaced ${replacementsCount} legal/bureaucratic phrase${replacementsCount === 1 ? '' : 's'} (${wordCount} words).`
      : `Checked ${wordCount} words — text is already fairly clear.`;

  return {
    simplifiedText: simplified,
    summary,
    replacementsCount,
    detectedDates,
    eligibility: eligibility.slice(0, 4),
    documents: documents.slice(0, 4),
    fees: feeMatches,
    actionItems: actionItems.slice(0, 4),
    warnings: warnings.slice(0, 3),
    missingInfo,
    readingLevelNote,
    source: 'demo-fallback',
  };
}

/**
 * Uses a secure AI backend when `VITE_SIMPLIFIER_API_URL` is configured;
 * otherwise falls back to the local rule-based demo simplifier.
 */
export async function simplifyNoticeWithFallback(rawText: string): Promise<SimplifiedResult> {
  const apiUrl = import.meta.env.VITE_SIMPLIFIER_API_URL as string | undefined;

  if (apiUrl) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: rawText }),
      });

      if (response.ok) {
        const data = await response.json();
        return {
          ...simplifyNoticeText(rawText),
          ...data,
          source: 'ai-backend',
        };
      }
    } catch {
      // Fall through cleanly to local demo fallback
    }
  }

  return simplifyNoticeText(rawText);
}
