'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';

export const sharedTranslationCache = new Map<string, string>();
const clientCache = sharedTranslationCache;

export function useTranslatedMap(texts: string[]) {
  const { language } = useLanguage();
  const [version, setVersion] = useState(0);

  const uniqueTexts = useMemo(
    () => Array.from(new Set(texts.map((t) => t.trim()).filter(Boolean))),
    [texts]
  );

  const missingTexts = useMemo(() => {
    if (language === 'en') return [];
    return uniqueTexts.filter((t) => !clientCache.has(`${language}:${t}`));
  }, [language, uniqueTexts]);

  useEffect(() => {
    if (language === 'en' || missingTexts.length === 0) return;

    let active = true;
    const fetchTranslations = async () => {
      try {
        const CHUNK_SIZE = 80;
        for (let i = 0; i < missingTexts.length; i += CHUNK_SIZE) {
          const chunk = missingTexts.slice(i, i + CHUNK_SIZE);
          const res = await fetch('/api/translate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ targetLang: language, texts: chunk }),
          });
          if (!res.ok) continue;
          const json = (await res.json()) as {
            success: boolean;
            data?: { translations?: Record<string, string> };
          };
          const map = json.data?.translations;
          if (map) {
            for (const [orig, translated] of Object.entries(map)) {
              clientCache.set(`${language}:${orig}`, translated);
            }
          }
        }
        if (active) {
          setVersion((v) => v + 1);
        }
      } catch {
        // Keep original text on error
      }
    };

    fetchTranslations();
    return () => {
      active = false;
    };
  }, [language, missingTexts]);

  const tr = useCallback(
    (text: string): string => {
      if (language === 'en') return text;
      const trimmed = text.trim();
      if (!trimmed) return text;
      return clientCache.get(`${language}:${trimmed}`) || text;
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [language, version]
  );

  return tr;
}
