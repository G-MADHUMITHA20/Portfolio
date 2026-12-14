import { useEffect, useState } from 'react';
import { checkPdfExists } from '@/utils/pdfAvailability';

/**
 * Checks PDF availability for a list of document URLs.
 * Returns a map of { [url]: boolean }.
 */
export function useDocumentAvailability(urls) {
  const [availability, setAvailability] = useState({});
  const urlKey = urls.filter(Boolean).join('|');

  useEffect(() => {
    const validUrls = urls.filter(Boolean);
    if (!validUrls.length) return undefined;

    const controller = new AbortController();

    Promise.all(
      validUrls.map(async (url) => {
        try {
          const exists = await checkPdfExists(url, controller.signal);
          return [url, exists];
        } catch (err) {
          if (err?.name === 'AbortError') throw err;
          return [url, false];
        }
      })
    )
      .then((results) => {
        setAvailability(Object.fromEntries(results));
      })
      .catch(() => {
        // Ignore aborts on unmount
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlKey]);

  return availability;
}
