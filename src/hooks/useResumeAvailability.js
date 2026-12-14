import { useCallback, useEffect, useState } from 'react';

/**
 * Verifies whether a real PDF file exists at `url` (guarding against SPA HTML fallbacks).
 * Returns status: 'checking' | 'available' | 'missing'
 */
export function useResumeAvailability(url) {
  const [status, setStatus] = useState('checking');
  const [checkCount, setCheckCount] = useState(0);

  const recheck = useCallback(() => {
    setStatus('checking');
    setCheckCount((c) => c + 1);
  }, []);

  useEffect(() => {
    if (!url) {
      setStatus('missing');
      return undefined;
    }

    const controller = new AbortController();

    async function verifyPdf() {
      try {
        const response = await fetch(url, {
          method: 'GET',
          headers: { Range: 'bytes=0-4' },
          cache: 'no-store',
          signal: controller.signal,
        });

        if (!response.ok) {
          setStatus('missing');
          return;
        }

        const contentType = (response.headers.get('content-type') || '').toLowerCase();
        if (contentType.includes('text/html')) {
          setStatus('missing');
          return;
        }

        const buffer = await response.arrayBuffer();
        const header = new TextDecoder().decode(buffer.slice(0, 5));

        if (header === '%PDF-' || contentType.includes('application/pdf')) {
          setStatus('available');
        } else {
          setStatus('missing');
        }
      } catch (err) {
        if (err.name !== 'AbortError') {
          setStatus('missing');
        }
      }
    }

    verifyPdf();

    return () => controller.abort();
  }, [url, checkCount]);

  return { status, recheck };
}
