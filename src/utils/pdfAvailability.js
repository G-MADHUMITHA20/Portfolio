/**
 * Checks whether a real PDF exists at `url`, rejecting SPA HTML fallback responses.
 */
export async function checkPdfExists(url, signal) {
  if (!url || typeof url !== 'string' || !url.trim()) {
    return false;
  }

  try {
    const response = await fetch(url.trim(), {
      method: 'GET',
      headers: { Range: 'bytes=0-4' },
      cache: 'no-store',
      signal,
    });

    if (!response.ok) {
      return false;
    }

    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    if (contentType.includes('text/html')) {
      return false;
    }

    const buffer = await response.arrayBuffer();
    const header = new TextDecoder().decode(buffer.slice(0, 5));

    return header === '%PDF-' || contentType.includes('application/pdf');
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw err;
    }
    return false;
  }
}
