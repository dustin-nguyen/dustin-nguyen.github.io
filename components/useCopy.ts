import { useCallback, useEffect, useRef, useState } from 'react';

// Copies text and reports success for a short time. A mailto link fails silently
// when the visitor has no mail app, so every email action has this fallback.
export const useCopy = (resetMs = 2000) => {
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(async (text: string, key = text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    setCopied(key);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(null), resetMs);
  }, [resetMs]);

  return { copied, copy };
};
