export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export interface FileExtractionResult {
  ok: true;
  text: string;
  fileName: string;
  fileType: 'txt' | 'pdf';
  message: string;
}

export interface FileExtractionError {
  ok: false;
  errorType: 'unsupported' | 'size-limit' | 'empty' | 'corrupted' | 'scanned-pdf' | 'read-error';
  message: string;
}

export type FileExtractionOutcome = FileExtractionResult | FileExtractionError;

/**
 * Lightweight browser-side PDF text extractor that checks for corruption
 * and detects scanned/image-only PDFs where OCR is required.
 */
function extractTextFromPdfBuffer(buffer: ArrayBuffer): {
  isValidHeader: boolean;
  text: string;
} {
  const bytes = new Uint8Array(buffer);
  const decoder = new TextDecoder('latin1');
  const raw = decoder.decode(bytes);

  const isValidHeader = raw.startsWith('%PDF-');
  if (!isValidHeader) {
    return { isValidHeader: false, text: '' };
  }

  // Extract printable text inside PDF parentheses strings `( ... ) Tj` or `[...] TJ`
  const chunks: string[] = [];
  const tjRegex = /\(([^()\\]*(?:\\.[^()\\]*)*)\)\s*Tj/g;
  let match: RegExpExecArray | null;
  while ((match = tjRegex.exec(raw)) !== null) {
    const cleaned = match[1]
      .replace(/\\n/g, ' ')
      .replace(/\\r/g, ' ')
      .replace(/\\t/g, ' ')
      .replace(/\\\(/g, '(')
      .replace(/\\\)/g, ')')
      .replace(/\\\\/g, '\\')
      .trim();
    if (cleaned.length > 1) chunks.push(cleaned);
  }

  const tjArrayRegex = /\[([^\]]+)\]\s*TJ/g;
  while ((match = tjArrayRegex.exec(raw)) !== null) {
    const inner = match[1];
    const strRegex = /\(([^()\\]*(?:\\.[^()\\]*)*)\)/g;
    let strMatch: RegExpExecArray | null;
    const parts: string[] = [];
    while ((strMatch = strRegex.exec(inner)) !== null) {
      parts.push(
        strMatch[1]
          .replace(/\\\(/g, '(')
          .replace(/\\\)/g, ')')
          .replace(/\\\\/g, '\\')
      );
    }
    const joined = parts.join('').trim();
    if (joined.length > 1) chunks.push(joined);
  }

  return {
    isValidHeader: true,
    text: chunks.join(' ').replace(/\s{2,}/g, ' ').trim(),
  };
}

export async function extractNoticeFromFile(file: File): Promise<FileExtractionOutcome> {
  const ext = file.name.split('.').pop()?.toLowerCase();

  if (ext !== 'txt' && ext !== 'pdf') {
    return {
      ok: false,
      errorType: 'unsupported',
      message: `"${file.name}" is not a supported file type. Please upload a .TXT or .PDF file.`,
    };
  }

  if (file.size === 0) {
    return {
      ok: false,
      errorType: 'empty',
      message: `"${file.name}" is empty (0 bytes). Please upload a file containing notice text.`,
    };
  }

  if (file.size > MAX_UPLOAD_BYTES) {
    return {
      ok: false,
      errorType: 'size-limit',
      message: `"${file.name}" exceeds the 5 MB size limit. Please upload a smaller file.`,
    };
  }

  if (ext === 'txt') {
    try {
      const text = (await file.text()).trim();
      if (!text) {
        return {
          ok: false,
          errorType: 'empty',
          message: `"${file.name}" contains no readable text.`,
        };
      }
      return {
        ok: true,
        text,
        fileName: file.name,
        fileType: 'txt',
        message: `Extracted ${text.length.toLocaleString()} characters from "${file.name}".`,
      };
    } catch {
      return {
        ok: false,
        errorType: 'read-error',
        message: `Unable to read "${file.name}". The file may be locked or corrupted.`,
      };
    }
  }

  // Handle PDF
  try {
    const buffer = await file.arrayBuffer();
    const { isValidHeader, text } = extractTextFromPdfBuffer(buffer);

    if (!isValidHeader) {
      return {
        ok: false,
        errorType: 'corrupted',
        message: `"${file.name}" does not appear to be a valid PDF file (it may be corrupted or renamed).`,
      };
    }

    if (!text || text.length < 15) {
      return {
        ok: false,
        errorType: 'scanned-pdf',
        message: `"${file.name}" appears to be a scanned, image-only, or compressed PDF with no directly readable text. OCR (Optical Character Recognition) is needed to extract text from scanned documents — please run OCR first or paste the text directly into the box below.`,
      };
    }

    return {
      ok: true,
      text,
      fileName: file.name,
      fileType: 'pdf',
      message: `Extracted ${text.length.toLocaleString()} characters from "${file.name}".`,
    };
  } catch {
    return {
      ok: false,
      errorType: 'corrupted',
      message: `Failed to parse "${file.name}". The PDF may be corrupted or password-protected.`,
    };
  }
}
