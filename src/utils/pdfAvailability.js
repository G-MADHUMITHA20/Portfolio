/**
 * Resolves a public-folder path (e.g. `/resume.pdf`) against Vite's `BASE_URL`
 * so root (`/`) and subpath (`/Portfolio/`) deployments both resolve cleanly.
 */
export function resolvePublicUrl(url) {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed || /^https?:\/\//i.test(trimmed)) return trimmed;

  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const normalizedPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${base}${normalizedPath}`;
}

/**
 * Checks whether a real PDF exists at `url`, rejecting SPA HTML fallback responses.
 */
export async function checkPdfExists(url, signal) {
  const targetUrl = resolvePublicUrl(url);
  if (!targetUrl) {
    return false;
  }

  try {
    const headResponse = await fetch(targetUrl, {
      method: 'HEAD',
      cache: 'no-store',
      signal,
    });

    if (headResponse.ok) {
      const headType = (
        headResponse.headers.get('content-type') || ''
      ).toLowerCase();

      if (headType.includes('text/html')) {
        return false;
      }

      if (headType.includes('application/pdf')) {
        return true;
      }
    } else if (headResponse.status === 404) {
      return false;
    }

    const getResponse = await fetch(targetUrl, {
      method: 'GET',
      headers: { Range: 'bytes=0-4' },
      cache: 'no-store',
      signal,
    });

    if (!getResponse.ok) {
      return false;
    }

    const getType = (
      getResponse.headers.get('content-type') || ''
    ).toLowerCase();
    if (getType.includes('text/html')) {
      return false;
    }

    const buffer = await getResponse.arrayBuffer();
    const header = new TextDecoder().decode(buffer.slice(0, 5));

    return header === '%PDF-' || getType.includes('application/pdf');
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw err;
    }
    return false;
  }
}
