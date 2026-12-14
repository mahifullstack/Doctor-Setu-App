import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requireAdmin, revalidatePublicSite } from '@/lib/admin-guard';
import { savePublicPhoto } from '@/lib/private-storage';
import {
  BannerModel,
  FaqModel,
  PageModel,
  SettingModel,
  TestimonialModel,
} from '@/models/db';

const settingsBatchSchema = z.object({
  kind: z.literal('settings'),
  items: z.record(z.string(), z.string()),
});

const bannerSchema = z.object({
  kind: z.literal('banner'),
  title: z.string().trim().min(2),
  subtitle: z.string().trim().optional().default(''),
  imageUrl: z.string().trim().optional().default(''),
  linkUrl: z.string().trim().optional().default(''),
  isActive: z.boolean().optional().default(true),
});

const faqSchema = z.object({
  kind: z.literal('faq'),
  question: z.string().trim().min(3),
  answer: z.string().trim().min(3),
  isActive: z.boolean().optional().default(true),
});

const testimonialSchema = z.object({
  kind: z.literal('testimonial'),
  name: z.string().trim().min(2),
  role: z.string().trim().optional().default('Patient'),
  quote: z.string().trim().min(5),
  rating: z.coerce.number().min(1).max(5).default(5),
  isActive: z.boolean().optional().default(true),
});

const pageSchema = z.object({
  kind: z.literal('page'),
  slug: z.string().trim().min(2).toLowerCase(),
  title: z.string().trim().min(2),
  content: z.string().trim().min(2),
  isActive: z.boolean().optional().default(true),
});

const cmsPostSchema = z.discriminatedUnion('kind', [
  settingsBatchSchema,
  bannerSchema,
  faqSchema,
  testimonialSchema,
  pageSchema,
]);

export async function GET() {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
    const [banners, faqs, testimonials, pages, settings] = await Promise.all([
      BannerModel.find({}).sort({ order: 1, createdAt: 1 }).lean(),
      FaqModel.find({}).sort({ order: 1, createdAt: -1 }).lean(),
      TestimonialModel.find({}).sort({ createdAt: -1 }).lean(),
      PageModel.find({}).sort({ createdAt: -1 }).lean(),
      SettingModel.find({}).lean(),
    ]);

    const settingsObj: Record<string, string> = {};
    for (const s of settings) {
      settingsObj[s.key] = s.value;
    }

    return ok({
      banners: banners.map((b) => ({
        id: b._id.toString(),
        title: b.title,
        subtitle: b.subtitle || '',
        imageUrl: b.imageUrl || '',
        linkUrl: b.linkUrl || '',
        isActive: b.isActive,
      })),
      faqs: faqs.map((f) => ({
        id: f._id.toString(),
        question: f.question,
        answer: f.answer,
        isActive: f.isActive,
      })),
      testimonials: testimonials.map((t) => ({
        id: t._id.toString(),
        name: t.name,
        role: t.role || 'Patient',
        quote: t.quote,
        rating: t.rating,
        isActive: t.isActive,
      })),
      pages: pages.map((p) => ({
        id: p._id.toString(),
        slug: p.slug,
        title: p.title,
        content: p.content,
        isActive: p.isActive,
      })),
      settings: settingsObj,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load CMS data';
    return fail(message, 500);
  }
}

export async function POST(req: Request) {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const contentType = req.headers.get('content-type') || '';
    let body: unknown;

    if (contentType.includes('multipart/form-data')) {
      const form = await req.formData();
      let imageUrl = String(form.get('imageUrl') || '').trim();
      const imageFile = form.get('image');
      if (imageFile instanceof File && imageFile.size > 0) {
        try {
          imageUrl = await savePublicPhoto(imageFile, 'cms-banners');
        } catch (uploadError) {
          const uploadMessage =
            uploadError instanceof Error ? uploadError.message : 'Invalid banner image upload';
          return fail(uploadMessage, 400);
        }
      }

      body = {
        kind: String(form.get('kind') || ''),
        title: String(form.get('title') || ''),
        subtitle: String(form.get('subtitle') || ''),
        imageUrl,
        linkUrl: String(form.get('linkUrl') || ''),
        isActive: form.get('isActive') !== 'false',
      };
    } else {
      body = await req.json();
    }

    const parsed = cmsPostSchema.safeParse(body);
    if (!parsed.success) {
      return fail(zodErrorToMessage(parsed.error), 400);
    }

    await connectDB();
    const payload = parsed.data;

    if (payload.kind === 'settings') {
      for (const [key, value] of Object.entries(payload.items)) {
        await SettingModel.updateOne(
          { key },
          { $set: { key, value } },
          { upsert: true }
        );
      }
      revalidatePublicSite();
      return ok({ saved: true });
    }

    if (payload.kind === 'banner') {
      const created = await BannerModel.create({
        title: payload.title,
        subtitle: payload.subtitle,
        imageUrl: payload.imageUrl,
        linkUrl: payload.linkUrl,
        isActive: payload.isActive,
      });
      revalidatePublicSite();
      return ok({ id: created._id.toString() }, 201);
    }

    if (payload.kind === 'faq') {
      const created = await FaqModel.create({
        question: payload.question,
        answer: payload.answer,
        isActive: payload.isActive,
      });
      revalidatePublicSite();
      return ok({ id: created._id.toString() }, 201);
    }

    if (payload.kind === 'testimonial') {
      const created = await TestimonialModel.create({
        name: payload.name,
        role: payload.role,
        quote: payload.quote,
        rating: payload.rating,
        isActive: payload.isActive,
      });
      revalidatePublicSite();
      return ok({ id: created._id.toString() }, 201);
    }

    const created = await PageModel.findOneAndUpdate(
      { slug: payload.slug },
      {
        $set: {
          slug: payload.slug,
          title: payload.title,
          content: payload.content,
          isActive: payload.isActive,
        },
      },
      { upsert: true, new: true }
    );
    revalidatePublicSite();
    return ok({ id: created._id.toString() }, 201);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to save CMS entry';
    return fail(message, 500);
  }
}

export async function DELETE(req: Request) {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const { searchParams } = new URL(req.url);
    const kind = searchParams.get('kind');
    const id = searchParams.get('id');
    if (!kind || !id) return fail('kind and id are required', 400);

    await connectDB();
    if (kind === 'banner') await BannerModel.findByIdAndDelete(id);
    else if (kind === 'faq') await FaqModel.findByIdAndDelete(id);
    else if (kind === 'testimonial') await TestimonialModel.findByIdAndDelete(id);
    else if (kind === 'page') await PageModel.findByIdAndDelete(id);
    else return fail('Invalid CMS kind', 400);

    revalidatePublicSite();
    return ok({ deleted: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to delete CMS entry';
    return fail(message, 500);
  }
}

