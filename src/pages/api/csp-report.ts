import type { APIRoute } from 'astro';
import {
  checkRateLimit,
  createRequestId,
  getRequesterKey,
  jsonResponse,
  logApiEvent,
  readWithSizeLimit,
} from '@/lib/api-utils';
import { sanitizeCspReportPayload } from '@/lib/cspReport';

export const prerender = false;

const MAX_CSP_REPORT_BYTES = 4096;

export const POST: APIRoute = async ({ request }) => {
  const requestId = createRequestId();
  const requesterKey = getRequesterKey(request);
  const rateLimit = await checkRateLimit(requesterKey, {
    windowMs: 60 * 1000,
    maxRequests: 30,
    storeKey: '__cspReportRateLimitStore',
  });

  if (!rateLimit.allowed) {
    return jsonResponse(429, { success: false, error: 'Too many CSP reports.' }, {
      'Retry-After': String(Math.ceil((rateLimit.resetAt - Date.now()) / 1000)),
    });
  }

  try {
    const contentType = request.headers.get('content-type') || '';
    let payload: unknown = null;
    if (contentType.includes('application/json')) {
      const rawBody = await readWithSizeLimit(request, MAX_CSP_REPORT_BYTES);
      payload = JSON.parse(rawBody || '{}');
    } else {
      payload = await readWithSizeLimit(request, MAX_CSP_REPORT_BYTES);
    }

    const sanitized = sanitizeCspReportPayload(payload);

    logApiEvent(
      '/api/csp-report',
      'warn',
      'CSP violation report received',
      {
        requesterKey,
        directive: sanitized.directive,
        blockedOrigin: sanitized.blockedOrigin,
        documentPath: sanitized.documentPath,
      },
      requestId,
    );
    return new Response(null, { status: 204 });
  } catch (err) {
    logApiEvent(
      '/api/csp-report',
      'warn',
      'Invalid CSP report ignored',
      {
        requesterKey,
        error: err instanceof Error ? err.message : String(err),
      },
      requestId,
    );
    return new Response(null, { status: 400 });
  }
};
