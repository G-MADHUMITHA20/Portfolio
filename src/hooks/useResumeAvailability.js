import { useCallback, useEffect, useState } from 'react';
import { checkPdfExists } from '@/utils/pdfAvailability';

/**
 * Verifies whether a real PDF file exists at `url`.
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

    checkPdfExists(url, controller.signal)
      .then((exists) => {
        setStatus(exists ? 'available' : 'missing');
      })
      .catch((err) => {
        if (err?.name !== 'AbortError') {
          setStatus('missing');
        }
      });

    return () => controller.abort();
  }, [url, checkCount]);

  return { status, recheck };
}
