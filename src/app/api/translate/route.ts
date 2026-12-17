import { NextRequest } from 'next/server';
import { z } from 'zod';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { translateTextsServer } from '@/lib/translate-server';

const translateSchema = z.object({
  targetLang: z.enum(['en', 'hi', 'gu']),
  texts: z.array(z.string().max(500)).max(120),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = translateSchema.safeParse(body);
    if (!parsed.success) {
      return fail(zodErrorToMessage(parsed.error), 400);
    }

    const { targetLang, texts } = parsed.data;
    const translations = await translateTextsServer(texts, targetLang, 'en');
    return ok({ translations });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Translation failed';
    return fail(message, 500);
  }
}
