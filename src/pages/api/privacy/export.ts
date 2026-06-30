import type { APIRoute } from 'astro';
import {
  isSameOriginRequest,
  jsonResponse,
  readWithSizeLimit,
} from '@/lib/api-utils';
import { createPrivacyExportPackage } from '@/lib/privacy';

export const prerender = false;

const MAX_BODY_SIZE = 16 * 1024;

export const GET: APIRoute = () =>
  jsonResponse(405, { success: false, error: 'Method not allowed' });

export const POST: APIRoute = async ({ request }) => {
  if (!isSameOriginRequest(request)) {
    return jsonResponse(403, {
      success: false,
      error: 'Cross-origin requests are not allowed.',
    });
  }

  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.includes('application/json')) {
    return jsonResponse(415, { success: false, error: 'Unsupported content type.' });
  }

  let payload: unknown;
  try {
    const rawBody = await readWithSizeLimit(request, MAX_BODY_SIZE);
    payload = rawBody ? JSON.parse(rawBody) : {};
  } catch (err) {
    if (err instanceof Error && err.message.includes('maximum size')) {
      return jsonResponse(413, { success: false, error: 'Request body too large.' });
    }
    return jsonResponse(400, { success: false, error: 'Invalid request body.' });
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return jsonResponse(400, { success: false, error: 'Invalid request body.' });
  }

  return jsonResponse(200, {
    success: true,
    export: createPrivacyExportPackage(payload),
  });
};
