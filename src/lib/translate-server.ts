const serverCache = new Map<string, string>();

const HI_TO_EN_DIGITS: Record<string, string> = {
  '०': '0', '१': '1', '२': '2', '३': '3', '४': '4',
  '५': '5', '६': '6', '७': '7', '८': '8', '९': '9',
};

const GU_TO_EN_DIGITS: Record<string, string> = {
  '૦': '0', '૧': '1', '૨': '2', '૩': '3', '૪': '4',
  '૫': '5', '૬': '6', '૭': '7', '૮': '8', '૯': '9',
};

export function normalizeDigitsToAscii(text: string): string {
  return text.replace(/[०-९૦-૯]/g, (ch) => HI_TO_EN_DIGITS[ch] ?? GU_TO_EN_DIGITS[ch] ?? ch);
}

async function translateBatchViaClients5(
  batch: string[],
  sourceLang: string,
  targetLang: string
): Promise<string[] | null> {
  try {
    const params = new URLSearchParams({
      client: 'dict-chrome-ex',
      sl: sourceLang,
      tl: targetLang,
    });
    for (const item of batch) {
      params.append('q', item.replace(/\r?\n/g, ' ').trim());
    }

    const url = `https://clients5.google.com/translate_a/t?${params.toString()}`;
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
      cache: 'no-store',
    });
    if (!res.ok) return null;

    const data = (await res.json()) as unknown;
    if (!Array.isArray(data)) return null;

    const results: string[] = [];
    for (const entry of data) {
      if (typeof entry === 'string') {
        results.push(entry.trim());
      } else if (Array.isArray(entry) && typeof entry[0] === 'string') {
        results.push(entry[0].trim());
      } else {
        return null;
      }
    }

    if (results.length === batch.length) {
      return results;
    }
  } catch {
    // Fall back to single-item translator
  }
  return null;
}

async function translateSingleFallback(
  text: string,
  sourceLang: string,
  targetLang: string
): Promise<string> {
  const trimmed = text.trim();
  if (!trimmed) return text;

  const cacheKey = `${sourceLang}->${targetLang}:${trimmed}`;
  const cached = serverCache.get(cacheKey);
  if (cached) return cached;

  try {
    const apiKey = process.env.GOOGLE_TRANSLATE_API_KEY;
    if (apiKey) {
      const bodyPayload: Record<string, string> = {
        q: trimmed,
        target: targetLang,
        format: 'text',
      };
      if (sourceLang !== 'auto') bodyPayload.source = sourceLang;

      const res = await fetch(
        `https://translation.googleapis.com/language/translate/v2?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(bodyPayload),
        }
      );
      if (res.ok) {
        const json = (await res.json()) as {
          data?: { translations?: Array<{ translatedText?: string }> };
        };
        const translated = json.data?.translations?.[0]?.translatedText;
        if (translated) {
          serverCache.set(cacheKey, translated);
          return translated;
        }
      }
    }

    if (sourceLang !== 'auto') {
      const mmUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(trimmed)}&langpair=${sourceLang}|${targetLang}`;
      const mmRes = await fetch(mmUrl, { cache: 'no-store' });
      if (mmRes.ok) {
        const mmJson = (await mmRes.json()) as {
          responseStatus?: number;
          responseData?: { translatedText?: string };
        };
        const translated = mmJson.responseData?.translatedText?.trim();
        if (
          mmJson.responseStatus === 200 &&
          translated &&
          !translated.toUpperCase().includes('MYMEMORY WARNING')
        ) {
          serverCache.set(cacheKey, translated);
          return translated;
        }
      }
    }
  } catch {
    // Keep original text on network error
  }

  return text;
}

export async function translateTextsServer(
  texts: string[],
  targetLang: 'en' | 'hi' | 'gu',
  sourceLang = 'en'
): Promise<Record<string, string>> {
  const uniqueTexts = Array.from(new Set(texts.map((t) => t.trim()).filter(Boolean)));
  if (uniqueTexts.length === 0) return {};

  if (sourceLang === targetLang) {
    const identity: Record<string, string> = {};
    for (const t of uniqueTexts) identity[t] = t;
    return identity;
  }

  const translations: Record<string, string> = {};
  const uncached: string[] = [];

  for (const orig of uniqueTexts) {
    const cached = serverCache.get(`${sourceLang}->${targetLang}:${orig}`);
    if (cached) {
      translations[orig] = cached;
    } else {
      uncached.push(orig);
    }
  }

  const batches: string[][] = [];
  let currentBatch: string[] = [];
  let currentLen = 0;

  for (const item of uncached) {
    const encodedLen = encodeURIComponent(item).length + 4;
    if (currentBatch.length >= 15 || (currentBatch.length > 0 && currentLen + encodedLen > 1400)) {
      batches.push(currentBatch);
      currentBatch = [item];
      currentLen = encodedLen;
    } else {
      currentBatch.push(item);
      currentLen += encodedLen;
    }
  }
  if (currentBatch.length > 0) batches.push(currentBatch);

  for (const batch of batches) {
    const batchResult = await translateBatchViaClients5(batch, sourceLang, targetLang);
    if (batchResult) {
      batch.forEach((orig, idx) => {
        const translated = batchResult[idx] || orig;
        serverCache.set(`${sourceLang}->${targetLang}:${orig}`, translated);
        translations[orig] = translated;
      });
    } else {
      const CONCURRENCY = 3;
      for (let j = 0; j < batch.length; j += CONCURRENCY) {
        const sub = batch.slice(j, j + CONCURRENCY);
        const results = await Promise.all(
          sub.map((t) => translateSingleFallback(t, sourceLang, targetLang))
        );
        sub.forEach((orig, idx) => {
          translations[orig] = results[idx];
        });
      }
    }
  }

  return translations;
}

export async function expandSearchQueries(rawQuery: string): Promise<string[]> {
  const normalized = normalizeDigitsToAscii(rawQuery).trim().toLowerCase();
  if (!normalized) return [];

  const queries = new Set<string>([normalized]);
  const hasNonAscii = /[^\x00-\x7F]/.test(normalized);

  if (hasNonAscii) {
    const translatedMap = await translateTextsServer([normalized], 'en', 'auto');
    const enQuery = (translatedMap[normalized] || '').trim().toLowerCase();
    if (enQuery && enQuery !== normalized) {
      queries.add(enQuery);
      // Also include significant words (length >= 3) for multi-word translated queries
      for (const word of enQuery.split(/\s+/)) {
        if (word.length >= 3) queries.add(word);
      }
    }
  }

  return Array.from(queries);
}
