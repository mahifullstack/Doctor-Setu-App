'use client';

import React, { createContext, useContext, useEffect, useRef, useState, ReactNode } from 'react';
import { Language } from '@/models/language';
import { sharedTranslationCache } from '@/lib/useTranslateTexts';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  setLanguage: (lang: Language) => void;
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  toggleLanguage: () => {},
  setLanguage: () => {},
});

const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'CODE', 'PRE', 'SVG', 'TEXTAREA']);
const HI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
const GU_DIGITS = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'];

function localizeDigits(text: string, lang: Language): string {
  if (lang === 'hi') {
    return text.replace(/[0-9]/g, (d) => HI_DIGITS[Number(d)]);
  }
  if (lang === 'gu') {
    return text.replace(/[0-9]/g, (d) => GU_DIGITS[Number(d)]);
  }
  return text;
}

function shouldSkipElement(el: Element | null): boolean {
  let curr: Element | null = el;
  while (curr) {
    if (SKIP_TAGS.has(curr.tagName)) return true;
    if (curr.hasAttribute('data-no-translate')) return true;
    curr = curr.parentElement;
  }
  return false;
}

function hasLatinLetters(text: string): boolean {
  return /[A-Za-z]/.test(text);
}

function hasLatinOrDigits(text: string): boolean {
  return /[A-Za-z0-9]/.test(text);
}

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>('en');

  const originalTextMap = useRef(new WeakMap<Text, string>());
  const appliedTextMap = useRef(new WeakMap<Text, string>());
  const originalPlaceholderMap = useRef(new WeakMap<HTMLElement, string>());
  const appliedPlaceholderMap = useRef(new WeakMap<HTMLElement, string>());
  const isApplyingRef = useRef(false);

  const persistLanguage = (lang: Language) => {
    try {
      window.localStorage.setItem('docsetulang', lang);
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | null = null;
    try {
      const saved = window.localStorage.getItem('docsetulang');
      if (saved === 'hi' || saved === 'gu') {
        // Wait briefly so streamed Suspense boundaries hydrate cleanly in 'en' first
        timer = setTimeout(() => {
          setLanguageState(saved);
        }, 80);
      } else if (!saved) {
        window.localStorage.setItem('docsetulang', 'en');
      }
    } catch {
      // Ignore storage errors
    }
    return () => {
      if (timer) clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    persistLanguage(lang);
  };

  const toggleLanguage = () => {
    setLanguageState((prev) => {
      const next: Language = prev === 'en' ? 'hi' : prev === 'hi' ? 'gu' : 'en';
      persistLanguage(next);
      return next;
    });
  };

  useEffect(() => {
    if (typeof document === 'undefined') return;

    let active = true;
    let inFlight = false;
    let rerunRequested = false;
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    const snapshotNodes = () => {
      const textNodes: Text[] = [];
      const placeholderEls: HTMLElement[] = [];

      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      let node: Node | null;
      while ((node = walker.nextNode())) {
        const textNode = node as Text;
        if (shouldSkipElement(textNode.parentElement)) continue;
        const val = textNode.nodeValue || '';
        if (!val.trim()) continue;
        textNodes.push(textNode);
      }

      document
        .querySelectorAll<HTMLElement>('input[placeholder], textarea[placeholder]')
        .forEach((el) => {
          if (shouldSkipElement(el)) return;
          if (el.getAttribute('placeholder')?.trim()) {
            placeholderEls.push(el);
          }
        });

      return { textNodes, placeholderEls };
    };

    const runPass = async () => {
      if (!active) return;
      if (inFlight) {
        rerunRequested = true;
        return;
      }

      inFlight = true;
      try {
        const initial = snapshotNodes();

        if (language === 'en') {
          isApplyingRef.current = true;
          try {
            for (const tn of initial.textNodes) {
              const currentVal = tn.nodeValue || '';
              const lastApplied = appliedTextMap.current.get(tn);
              // Only restore if the node still holds our translated text (React didn't re-render it)
              if (lastApplied !== undefined && currentVal === lastApplied) {
                const orig = originalTextMap.current.get(tn);
                if (orig !== undefined && currentVal !== orig) {
                  tn.nodeValue = orig;
                }
              } else if (hasLatinOrDigits(currentVal)) {
                originalTextMap.current.set(tn, currentVal);
              }
              appliedTextMap.current.delete(tn);
            }
            for (const el of initial.placeholderEls) {
              const currentPh = el.getAttribute('placeholder') || '';
              const lastApplied = appliedPlaceholderMap.current.get(el);
              if (lastApplied !== undefined && currentPh === lastApplied) {
                const orig = originalPlaceholderMap.current.get(el);
                if (orig !== undefined && currentPh !== orig) {
                  el.setAttribute('placeholder', orig);
                }
              } else if (hasLatinOrDigits(currentPh)) {
                originalPlaceholderMap.current.set(el, currentPh);
              }
              appliedPlaceholderMap.current.delete(el);
            }
          } finally {
            isApplyingRef.current = false;
          }
          return;
        }

        const toTranslate = new Set<string>();

        for (const tn of initial.textNodes) {
          const currentVal = tn.nodeValue || '';
          const lastApplied = appliedTextMap.current.get(tn);
          if (lastApplied !== currentVal) {
            if (hasLatinOrDigits(currentVal)) {
              originalTextMap.current.set(tn, currentVal);
            } else {
              originalTextMap.current.delete(tn);
            }
          }
          const orig = originalTextMap.current.get(tn);
          if (!orig) continue;
          const trimmed = orig.trim();
          if (hasLatinLetters(trimmed) && !sharedTranslationCache.has(`${language}:${trimmed}`)) {
            toTranslate.add(trimmed);
          }
        }

        for (const el of initial.placeholderEls) {
          const currentPh = el.getAttribute('placeholder') || '';
          const lastApplied = appliedPlaceholderMap.current.get(el);
          if (lastApplied !== currentPh) {
            if (hasLatinOrDigits(currentPh)) {
              originalPlaceholderMap.current.set(el, currentPh);
            } else {
              originalPlaceholderMap.current.delete(el);
            }
          }
          const orig = originalPlaceholderMap.current.get(el);
          if (!orig) continue;
          const trimmed = orig.trim();
          if (hasLatinLetters(trimmed) && !sharedTranslationCache.has(`${language}:${trimmed}`)) {
            toTranslate.add(trimmed);
          }
        }

        if (toTranslate.size > 0) {
          const missing = Array.from(toTranslate);
          const CHUNK_SIZE = 50;
          for (let i = 0; i < missing.length; i += CHUNK_SIZE) {
            if (!active) return;
            const chunk = missing.slice(i, i + CHUNK_SIZE);
            try {
              const res = await fetch('/api/translate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ targetLang: language, texts: chunk }),
              });
              if (res.ok) {
                const json = (await res.json()) as {
                  success: boolean;
                  data?: { translations?: Record<string, string> };
                };
                const map = json.data?.translations;
                if (map) {
                  for (const [orig, translated] of Object.entries(map)) {
                    sharedTranslationCache.set(`${language}:${orig}`, translated);
                  }
                }
              }
            } catch {
              // Keep original text on network error
            }
          }
        }

        if (!active) return;

        // Re-snapshot DOM after async fetch so any newly rendered nodes are also updated
        const latest = snapshotNodes();
        isApplyingRef.current = true;
        try {
          for (const tn of latest.textNodes) {
            const currentVal = tn.nodeValue || '';
            const lastApplied = appliedTextMap.current.get(tn);
            if (lastApplied !== currentVal) {
              if (hasLatinOrDigits(currentVal)) {
                originalTextMap.current.set(tn, currentVal);
              } else {
                originalTextMap.current.delete(tn);
              }
            }
            const orig = originalTextMap.current.get(tn);
            if (!orig) continue;
            const trimmed = orig.trim();
            const translated = hasLatinLetters(trimmed)
              ? sharedTranslationCache.get(`${language}:${trimmed}`) || trimmed
              : trimmed;
            const localized = localizeDigits(translated, language);
            if (localized !== trimmed) {
              const leading = orig.match(/^\s*/)?.[0] || '';
              const trailing = orig.match(/\s*$/)?.[0] || '';
              const nextVal = `${leading}${localized}${trailing}`;
              if (tn.nodeValue !== nextVal) {
                tn.nodeValue = nextVal;
                appliedTextMap.current.set(tn, nextVal);
              }
            }
          }

          for (const el of latest.placeholderEls) {
            const currentPh = el.getAttribute('placeholder') || '';
            const lastApplied = appliedPlaceholderMap.current.get(el);
            if (lastApplied !== currentPh) {
              if (hasLatinOrDigits(currentPh)) {
                originalPlaceholderMap.current.set(el, currentPh);
              } else {
                originalPlaceholderMap.current.delete(el);
              }
            }
            const orig = originalPlaceholderMap.current.get(el);
            if (!orig) continue;
            const trimmed = orig.trim();
            const translated = hasLatinLetters(trimmed)
              ? sharedTranslationCache.get(`${language}:${trimmed}`) || trimmed
              : trimmed;
            const localized = localizeDigits(translated, language);
            if (localized !== trimmed) {
              if (el.getAttribute('placeholder') !== localized) {
                el.setAttribute('placeholder', localized);
                appliedPlaceholderMap.current.set(el, localized);
              }
            }
          }
        } finally {
          isApplyingRef.current = false;
        }
      } finally {
        inFlight = false;
        if (rerunRequested && active) {
          rerunRequested = false;
          void runPass();
        }
      }
    };

    const schedulePass = () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        void runPass();
      }, 100);
    };

    void runPass();

    const observer = new MutationObserver(() => {
      if (isApplyingRef.current) return;
      schedulePass();
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => {
      active = false;
      observer.disconnect();
      if (debounceTimer) clearTimeout(debounceTimer);
    };
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
