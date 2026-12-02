import { connectDB } from '@/lib/db';
import { LabCategoryModel } from '@/models/db';

export interface LabCategoryDTO {
  id: string;
  name: string;
  nameHi: string;
  nameGu: string;
  icon: string;
  slug: string;
  keywords: string[];
  isActive: boolean;
}

export const DEFAULT_LAB_CATEGORIES: Omit<LabCategoryDTO, 'id'>[] = [
  {
    slug: 'blood',
    icon: '🩸',
    name: 'Routine Blood & Pathology (CBC, ESR)',
    nameHi: 'रूटीन ब्लड व पैथोलॉजी',
    nameGu: 'રૂટિન બ્લડ & પેથોલોજી',
    keywords: ['cbc', 'blood'],
    isActive: true,
  },
  {
    slug: 'fullbody',
    icon: '🧬',
    name: 'Preventive Full Body Health Packages',
    nameHi: 'सम्पूर्ण शरीर स्वास्थ्य पैकेज',
    nameGu: 'સંપૂર્ણ શરીર હેલ્થ પેકેજ',
    keywords: ['full body', 'aarogyam', 'package'],
    isActive: true,
  },
  {
    slug: 'diabetes',
    icon: '🍬',
    name: 'Diabetes & HbA1c Monitoring',
    nameHi: 'मधुमेह व HbA1c प्रोफाइल',
    nameGu: 'ડાયાબિટીસ & HbA1c પ્રોફાઇલ',
    keywords: ['sugar', 'hba1c', 'diabetes'],
    isActive: true,
  },
  {
    slug: 'lipid',
    icon: '❤️',
    name: 'Cardiac Risk & Lipid (Cholesterol)',
    nameHi: 'लिपिड प्रोफाइल व हृदय जांच',
    nameGu: 'લિપિડ પ્રોફાઇલ & હાર્ટ ટેસ્ટ',
    keywords: ['lipid', 'cardiac', 'cholesterol'],
    isActive: true,
  },
  {
    slug: 'thyroid',
    icon: '🩺',
    name: 'Thyroid (T3, T4, TSH) & Hormones',
    nameHi: 'थायरॉयड व हार्मोन पैनल',
    nameGu: 'થાઇરોઇડ & હોર્મોન પેનલ',
    keywords: ['thyroid', 't3', 't4', 'tsh'],
    isActive: true,
  },
  {
    slug: 'vitamins',
    icon: '🦴',
    name: 'Vitamin D & B12 Vitality Screen',
    nameHi: 'विटामिन D व B12 जांच',
    nameGu: 'વિટામિન D & B12 ટેસ્ટ',
    keywords: ['vitamin'],
    isActive: true,
  },
];

export async function ensureDefaultLabCategories() {
  await connectDB();
  const count = await LabCategoryModel.countDocuments();
  if (count === 0) {
    await LabCategoryModel.insertMany(DEFAULT_LAB_CATEGORIES);
  }
}

export async function getActiveLabCategories(): Promise<LabCategoryDTO[]> {
  await ensureDefaultLabCategories();
  const docs = await LabCategoryModel.find({ isActive: true })
    .sort({ createdAt: 1, name: 1 })
    .lean();

  return docs.map((c) => ({
    id: c._id.toString(),
    name: c.name,
    nameHi: c.nameHi || '',
    nameGu: c.nameGu || '',
    icon: c.icon || '🧪',
    slug: c.slug,
    keywords: Array.isArray(c.keywords) ? c.keywords : [],
    isActive: c.isActive,
  }));
}

