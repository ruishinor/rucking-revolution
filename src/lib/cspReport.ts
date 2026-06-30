export interface SanitizedCspReport {
  blockedOrigin: string | null;
  directive: string | null;
  documentPath: string | null;
}

function safePathFromUrl(input: string | undefined): string | null {
  if (!input) {
    return null;
  }

  try {
    const parsed = new URL(input);
    return parsed.pathname || '/';
  } catch {
    return null;
  }
}

function safeOrigin(input: string | undefined): string | null {
  if (!input) {
    return null;
  }

  if (input === 'inline' || input === 'eval' || input === 'self') {
    return input;
  }

  try {
    const parsed = new URL(input);
    return parsed.origin;
  } catch {
    return null;
  }
}

export function sanitizeCspReportPayload(payload: unknown): SanitizedCspReport {
  const rawReport =
    payload &&
    typeof payload === 'object' &&
    !Array.isArray(payload) &&
    ('csp-report' in payload || 'body' in payload)
      ? ((payload as Record<string, unknown>)['csp-report'] ??
          (payload as Record<string, unknown>).body)
      : payload;

  const report =
    rawReport && typeof rawReport === 'object' && !Array.isArray(rawReport)
      ? (rawReport as Record<string, unknown>)
      : {};

  const directive =
    typeof report['effective-directive'] === 'string'
      ? report['effective-directive']
      : typeof report['violated-directive'] === 'string'
        ? report['violated-directive']
        : null;

  const blockedOrigin = safeOrigin(
    typeof report['blocked-uri'] === 'string' ? report['blocked-uri'] : undefined,
  );
  const documentPath = safePathFromUrl(
    typeof report['document-uri'] === 'string' ? report['document-uri'] : undefined,
  );

  return {
    blockedOrigin,
    directive,
    documentPath,
  };
}
