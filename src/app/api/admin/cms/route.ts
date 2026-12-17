import { z } from 'zod';
import { connectDB } from '@/lib/db';
import { ok, fail, zodErrorToMessage } from '@/lib/api-response';
import { requireAdmin, revalidatePublicSite } from '@/lib/admin-guard';
<<<<<<< HEAD
import { logAdminAction, buildFieldDiffs } from '@/lib/audit-log';
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
<<<<<<< HEAD
  title: z.string().trim().min(2, 'Title is required'),
  subtitle: z
    .string()
    .trim()
    .min(1, 'Description is required')
    .max(148, 'Description must be 148 characters or less'),
  imageUrl: z.string().trim().min(1, 'Card image is required'),
  linkUrl: z.string().trim().optional().default(''),
  sectionSlot: z.coerce.number().int().min(1).max(3).optional().default(1),
  isPriority: z.boolean().optional().default(false),
  statusBadge: z.string().trim().optional().default(''),
  actualPrice: z.string().trim().optional().default(''),
  discountedPrice: z.string().trim().min(1, 'Discounted / Current Price is required'),
  tags: z.array(z.string().trim()).min(1, 'At least 1 tag is required').max(3),
  buttonText: z.string().trim().min(1, 'Button name is required'),
  smallText: z.string().trim().optional().default(''),
  imageBadge: z.string().trim().optional().default(''),
  imageBadgePos: z.enum(['top', 'bottom']).optional().default('bottom'),
=======
  title: z.string().trim().min(2),
  subtitle: z.string().trim().optional().default(''),
  imageUrl: z.string().trim().optional().default(''),
  linkUrl: z.string().trim().optional().default(''),
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
<<<<<<< HEAD
        sectionSlot: (b.sectionSlot === 2 || b.sectionSlot === 3 ? b.sectionSlot : 1) as 1 | 2 | 3,
        isPriority: Boolean(b.isPriority),
        statusBadge: b.statusBadge || '',
        actualPrice: b.actualPrice || '',
        discountedPrice: b.discountedPrice || '',
        tags: Array.isArray(b.tags) ? b.tags.slice(0, 3) : [],
        buttonText: b.buttonText || '',
        smallText: b.smallText || '',
        imageBadge: b.imageBadge || '',
        imageBadgePos: (b.imageBadgePos === 'top' ? 'top' : 'bottom') as 'top' | 'bottom',
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
<<<<<<< HEAD
      const formKind = String(form.get('kind') || '');

      if (formKind === 'hero-cards') {
        await connectDB();
        const updates: Record<string, string> = {};

        for (const idx of [1, 2, 3] as const) {
          const nameVal = String(form.get(`card${idx}Name`) || '').trim();
          let imgUrl = String(form.get(`card${idx}ImageUrl`) || '').trim();
          const imgFile = form.get(`card${idx}Image`);

          if (imgFile instanceof File && imgFile.size > 0) {
            try {
              imgUrl = await savePublicPhoto(imgFile, 'hero-cards');
            } catch (uploadError) {
              const uploadMessage =
                uploadError instanceof Error
                  ? uploadError.message
                  : `Invalid image upload for Card ${idx}`;
              return fail(uploadMessage, 400);
            }
          }

          updates[`heroCard${idx}Name`] = nameVal;
          updates[`heroCard${idx}Image`] = imgUrl;
        }

        const prevSettings = await SettingModel.find({
          key: { $in: Object.keys(updates) },
        }).lean();
        const prevMap = new Map(prevSettings.map((s) => [s.key, s.value]));
        const heroDiffs: string[] = [];
        for (const [key, value] of Object.entries(updates)) {
          const prevVal = prevMap.get(key) ?? '';
          if (prevVal !== value) {
            heroDiffs.push(`${key}: "${prevVal}" → "${value}"`);
          }
          await SettingModel.updateOne(
            { key },
            { $set: { key, value } },
            { upsert: true }
          );
        }

        revalidatePublicSite();
        await logAdminAction({
          adminId: guard.user.userId,
          adminEmail: guard.user.email,
          action: 'UPDATE_HERO_CARDS',
          module: 'CMS & Ads',
          summary:
            heroDiffs.length > 0
              ? `Updated Hero 3 Cards: ${heroDiffs.join(', ')}`
              : 'Saved Hero 3 Cards (no field changes)',
          details: updates,
        });
        return ok({ saved: true, settings: updates });
      }

=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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

<<<<<<< HEAD
      const rawTags = String(form.get('tags') || '');
      const parsedTags = rawTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 3);

      body = {
        kind: formKind,
=======
      body = {
        kind: String(form.get('kind') || ''),
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
        title: String(form.get('title') || ''),
        subtitle: String(form.get('subtitle') || ''),
        imageUrl,
        linkUrl: String(form.get('linkUrl') || ''),
<<<<<<< HEAD
        sectionSlot: Number(form.get('sectionSlot') || 1),
        isPriority: form.get('isPriority') === 'true',
        statusBadge: String(form.get('statusBadge') || ''),
        actualPrice: String(form.get('actualPrice') || ''),
        discountedPrice: String(form.get('discountedPrice') || ''),
        tags: parsedTags,
        buttonText: String(form.get('buttonText') || ''),
        smallText: String(form.get('smallText') || ''),
        imageBadge: String(form.get('imageBadge') || ''),
        imageBadgePos: form.get('imageBadgePos') === 'top' ? 'top' : 'bottom',
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
<<<<<<< HEAD
      const pKeys = ['adSection1Priority', 'adSection2Priority', 'adSection3Priority'] as const;
      const hasSectionPriorities = pKeys.some((k) => k in payload.items);
      if (hasSectionPriorities) {
        const vals = pKeys.map((k) => String(payload.items[k] || '').trim());
        const validSet = new Set(vals);
        if (validSet.size !== 3 || !['1', '2', '3'].every((p) => validSet.has(p))) {
          return fail('Section priorities must uniquely cover 1, 2, and 3 (no duplicates).', 400);
        }
      }

      const prevRows = await SettingModel.find({
        key: { $in: Object.keys(payload.items) },
      }).lean();
      const prevMap = new Map(prevRows.map((r) => [r.key, r.value]));
      const settingDiffs: string[] = [];

      for (const [key, value] of Object.entries(payload.items)) {
        const prevVal = prevMap.get(key) ?? '';
        if (prevVal !== value) {
          settingDiffs.push(`${key}: "${prevVal}" → "${value}"`);
        }
=======
      for (const [key, value] of Object.entries(payload.items)) {
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
        await SettingModel.updateOne(
          { key },
          { $set: { key, value } },
          { upsert: true }
        );
      }
      revalidatePublicSite();
<<<<<<< HEAD
      await logAdminAction({
        adminId: guard.user.userId,
        adminEmail: guard.user.email,
        action: hasSectionPriorities ? 'UPDATE_AD_SECTION_PRIORITIES' : 'UPDATE_SETTINGS',
        module: hasSectionPriorities ? 'CMS & Ads' : 'Site Settings',
        summary:
          settingDiffs.length > 0
            ? `${hasSectionPriorities ? 'Updated Ad Section Priorities' : 'Updated Site Settings'}: ${settingDiffs.join(', ')}`
            : `${hasSectionPriorities ? 'Saved Ad Section Priorities' : 'Saved Site Settings'} (no changes)`,
        details: payload.items,
      });
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      return ok({ saved: true });
    }

    if (payload.kind === 'banner') {
<<<<<<< HEAD
      const slot = payload.sectionSlot as 1 | 2 | 3;
      const existingCount = await BannerModel.countDocuments({ sectionSlot: slot });
      if (existingCount >= 3) {
        return fail(`Section ${slot} already has 3 ad cards (maximum 3 cards per section). Delete one first.`, 400);
      }

      if (payload.isPriority) {
        await BannerModel.updateMany({ sectionSlot: slot }, { $set: { isPriority: false } });
      }

=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      const created = await BannerModel.create({
        title: payload.title,
        subtitle: payload.subtitle,
        imageUrl: payload.imageUrl,
        linkUrl: payload.linkUrl,
<<<<<<< HEAD
        sectionSlot: slot,
        isPriority: payload.isPriority,
        statusBadge: payload.statusBadge,
        actualPrice: payload.actualPrice,
        discountedPrice: payload.discountedPrice,
        tags: payload.tags.slice(0, 3),
        buttonText: payload.buttonText,
        smallText: payload.smallText,
        imageBadge: payload.imageBadge,
        imageBadgePos: payload.imageBadgePos,
        isActive: payload.isActive,
      });
      revalidatePublicSite();
      await logAdminAction({
        adminId: guard.user.userId,
        adminEmail: guard.user.email,
        action: 'CREATE_AD_CARD',
        module: 'CMS & Ads',
        targetId: created._id.toString(),
        summary: `Created ad card "${payload.title}" in Section ${slot}`,
        details: { sectionSlot: slot, isPriority: payload.isPriority, discountedPrice: payload.discountedPrice },
      });
=======
        isActive: payload.isActive,
      });
      revalidatePublicSite();
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
      return ok({ id: created._id.toString() }, 201);
    }

    if (payload.kind === 'faq') {
      const created = await FaqModel.create({
        question: payload.question,
        answer: payload.answer,
        isActive: payload.isActive,
      });
      revalidatePublicSite();
<<<<<<< HEAD
      await logAdminAction({
        adminId: guard.user.userId,
        adminEmail: guard.user.email,
        action: 'CREATE_FAQ',
        module: 'CMS & Ads',
        targetId: created._id.toString(),
        summary: `Created FAQ "${payload.question}"`,
      });
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
<<<<<<< HEAD
      await logAdminAction({
        adminId: guard.user.userId,
        adminEmail: guard.user.email,
        action: 'CREATE_TESTIMONIAL',
        module: 'CMS & Ads',
        targetId: created._id.toString(),
        summary: `Created testimonial by "${payload.name}"`,
      });
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
<<<<<<< HEAD
    await logAdminAction({
      adminId: guard.user.userId,
      adminEmail: guard.user.email,
      action: 'UPSERT_CMS_PAGE',
      module: 'CMS & Ads',
      targetId: created._id.toString(),
      summary: `Saved static page "/${payload.slug}" (${payload.title})`,
    });
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    return ok({ id: created._id.toString() }, 201);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to save CMS entry';
    return fail(message, 500);
  }
}

<<<<<<< HEAD
export async function PATCH(req: Request) {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    const contentType = req.headers.get('content-type') || '';

    if (contentType.includes('multipart/form-data')) {
      const form = await req.formData();
      const id = String(form.get('id') || '').trim();
      if (!id) return fail('Ad card id is required', 400);

      await connectDB();
      const target = await BannerModel.findById(id);
      if (!target) return fail('Ad card not found', 404);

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

      const slot = Math.min(3, Math.max(1, Number(form.get('sectionSlot') || target.sectionSlot || 1))) as 1 | 2 | 3;
      const isPriority = form.get('isPriority') === 'true';
      if (isPriority) {
        await BannerModel.updateMany({ sectionSlot: slot, _id: { $ne: target._id } }, { $set: { isPriority: false } });
      }

      const rawTags = String(form.get('tags') || '');
      const parsedTags = rawTags
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean)
        .slice(0, 3);

      const nextSubtitle = String(form.get('subtitle') || '').trim();
      if (!nextSubtitle) return fail('Description is required', 400);
      if (nextSubtitle.length > 148) {
        return fail('Description must be 148 characters or less', 400);
      }
      const nextDiscountedPrice = String(form.get('discountedPrice') || '').trim();
      if (!nextDiscountedPrice) return fail('Discounted / Current Price is required', 400);
      if (parsedTags.length === 0) return fail('At least 1 tag is required', 400);
      const nextButtonText = String(form.get('buttonText') || '').trim();
      if (!nextButtonText) return fail('Button name is required', 400);
      if (!imageUrl) return fail('Card image is required', 400);

      const beforeSnapshot = target.toObject() as unknown as Record<string, unknown>;
      target.title = String(form.get('title') || target.title).trim();
      target.subtitle = nextSubtitle;
      target.imageUrl = imageUrl;
      target.linkUrl = String(form.get('linkUrl') || '').trim();
      target.sectionSlot = slot;
      target.isPriority = isPriority;
      target.statusBadge = String(form.get('statusBadge') || '').trim();
      target.actualPrice = String(form.get('actualPrice') || '').trim();
      target.discountedPrice = nextDiscountedPrice;
      target.tags = parsedTags;
      target.buttonText = nextButtonText;
      target.smallText = String(form.get('smallText') || '').trim();
      target.imageBadge = String(form.get('imageBadge') || '').trim();
      target.imageBadgePos = form.get('imageBadgePos') === 'top' ? 'top' : 'bottom';
      const afterSnapshot = target.toObject() as unknown as Record<string, unknown>;
      const diffs = buildFieldDiffs(beforeSnapshot, afterSnapshot, [
        'sectionSlot',
        'isPriority',
        'statusBadge',
        'title',
        'subtitle',
        'actualPrice',
        'discountedPrice',
        'tags',
        'buttonText',
        'smallText',
        'imageBadge',
        'imageBadgePos',
        'imageUrl',
        'linkUrl',
      ]);
      await target.save();

      revalidatePublicSite();
      await logAdminAction({
        adminId: guard.user.userId,
        adminEmail: guard.user.email,
        action: 'UPDATE_AD_CARD',
        module: 'CMS & Ads',
        targetId: target._id.toString(),
        summary:
          diffs.length > 0
            ? `Updated ad card "${target.title}": ${diffs.join(', ')}`
            : `Updated ad card "${target.title}" (no field changes)`,
        details: { sectionSlot: slot, isPriority },
      });
      return ok({ updated: true });
    }

    const body = (await req.json()) as Record<string, unknown>;

    if (body.kind === 'update-banner') {
      const id = String(body.id || '').trim();
      if (!id) return fail('Ad card id is required', 400);

      await connectDB();
      const target = await BannerModel.findById(id);
      if (!target) return fail('Ad card not found', 404);

      const slot = Math.min(3, Math.max(1, Number(body.sectionSlot || target.sectionSlot || 1))) as 1 | 2 | 3;
      const isPriority = Boolean(body.isPriority);
      if (isPriority) {
        await BannerModel.updateMany({ sectionSlot: slot, _id: { $ne: target._id } }, { $set: { isPriority: false } });
      }

      const rawTags = Array.isArray(body.tags) ? body.tags : [];
      const parsedTags = rawTags
        .map((t) => String(t).trim())
        .filter(Boolean)
        .slice(0, 3);

      const nextSubtitle = String(body.subtitle || '').trim();
      if (!nextSubtitle) return fail('Description is required', 400);
      if (nextSubtitle.length > 148) {
        return fail('Description must be 148 characters or less', 400);
      }
      const nextDiscountedPrice = String(body.discountedPrice || '').trim();
      if (!nextDiscountedPrice) return fail('Discounted / Current Price is required', 400);
      if (parsedTags.length === 0) return fail('At least 1 tag is required', 400);
      const nextButtonText = String(body.buttonText || '').trim();
      if (!nextButtonText) return fail('Button name is required', 400);
      const nextImageUrl = String(body.imageUrl || '').trim();
      if (!nextImageUrl) return fail('Card image is required', 400);

      const beforeSnapshot = target.toObject() as unknown as Record<string, unknown>;
      target.title = String(body.title || target.title).trim();
      target.subtitle = nextSubtitle;
      target.imageUrl = nextImageUrl;
      target.linkUrl = String(body.linkUrl || '').trim();
      target.sectionSlot = slot;
      target.isPriority = isPriority;
      target.statusBadge = String(body.statusBadge || '').trim();
      target.actualPrice = String(body.actualPrice || '').trim();
      target.discountedPrice = nextDiscountedPrice;
      target.tags = parsedTags;
      target.buttonText = nextButtonText;
      target.smallText = String(body.smallText || '').trim();
      target.imageBadge = String(body.imageBadge || '').trim();
      target.imageBadgePos = body.imageBadgePos === 'top' ? 'top' : 'bottom';
      const afterSnapshot = target.toObject() as unknown as Record<string, unknown>;
      const diffs = buildFieldDiffs(beforeSnapshot, afterSnapshot, [
        'sectionSlot',
        'isPriority',
        'statusBadge',
        'title',
        'subtitle',
        'actualPrice',
        'discountedPrice',
        'tags',
        'buttonText',
        'smallText',
        'imageBadge',
        'imageBadgePos',
        'imageUrl',
        'linkUrl',
      ]);
      await target.save();

      revalidatePublicSite();
      await logAdminAction({
        adminId: guard.user.userId,
        adminEmail: guard.user.email,
        action: 'UPDATE_AD_CARD',
        module: 'CMS & Ads',
        targetId: target._id.toString(),
        summary:
          diffs.length > 0
            ? `Updated ad card "${target.title}": ${diffs.join(', ')}`
            : `Updated ad card "${target.title}" (no field changes)`,
        details: { sectionSlot: slot, isPriority },
      });
      return ok({ updated: true });
    }

    if (body.kind !== 'card-priority' || !body.id) {
      return fail('kind and id are required', 400);
    }

    await connectDB();
    const target = await BannerModel.findById(body.id);
    if (!target) return fail('Ad card not found', 404);

    const slot = target.sectionSlot || 1;
    await BannerModel.updateMany({ sectionSlot: slot }, { $set: { isPriority: false } });
    target.isPriority = true;
    await target.save();

    revalidatePublicSite();
    await logAdminAction({
      adminId: guard.user.userId,
      adminEmail: guard.user.email,
      action: 'SET_AD_CARD_PRIORITY',
      module: 'CMS & Ads',
      targetId: target._id.toString(),
      summary: `Set priority card "${target.title}" in Section ${slot}`,
    });
    return ok({ updated: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to update priority';
    return fail(message, 500);
  }
}

=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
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
<<<<<<< HEAD
    await logAdminAction({
      adminId: guard.user.userId,
      adminEmail: guard.user.email,
      action: `DELETE_${kind.toUpperCase()}`,
      module: 'CMS & Ads',
      targetId: id,
      summary: `Deleted CMS ${kind} (${id})`,
    });
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
    return ok({ deleted: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to delete CMS entry';
    return fail(message, 500);
  }
}

