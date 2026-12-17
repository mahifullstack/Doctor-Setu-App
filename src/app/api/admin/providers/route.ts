import { NextRequest } from 'next/server';
import { connectDB } from '@/lib/db';
import { ok, fail } from '@/lib/api-response';
import { requireAdmin } from '@/lib/admin-guard';
import {
  DepartmentModel,
  DoctorProfileModel,
  LabProfileModel,
  ProviderDocumentModel,
  ProviderModel,
  UserModel,
} from '@/models/db';

export async function GET(req: NextRequest) {
  const guard = await requireAdmin();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status') || 'all';
    const type = searchParams.get('type') || 'all';
    const q = (searchParams.get('q') || '').trim().toLowerCase();

    const query: Record<string, unknown> = {};
    if (status !== 'all') query.status = status;
    if (type !== 'all') query.type = type;

    const providers = await ProviderModel.find(query)
      .sort({ createdAt: -1 })
      .lean();

    if (providers.length === 0) return ok([]);

    const providerIds = providers.map((p) => p._id);
    const userIds = providers.map((p) => p.userId);

    const [users, docProfiles, labProfiles, departments, documents] = await Promise.all([
      UserModel.find({ _id: { $in: userIds } }).lean(),
      DoctorProfileModel.find({ providerId: { $in: providerIds } }).lean(),
      LabProfileModel.find({ providerId: { $in: providerIds } }).lean(),
      DepartmentModel.find({}).lean(),
      ProviderDocumentModel.find({ providerId: { $in: providerIds } }).lean(),
    ]);

    const userMap = new Map(users.map((u) => [u._id.toString(), u]));
    const docMap = new Map(docProfiles.map((d) => [d.providerId.toString(), d]));
    const labMap = new Map(labProfiles.map((l) => [l.providerId.toString(), l]));
    const deptMap = new Map(departments.map((d) => [d._id.toString(), d]));

    const docsByProv = new Map<string, typeof documents>();
    for (const d of documents) {
      const key = d.providerId.toString();
      const arr = docsByProv.get(key) || [];
      arr.push(d);
      docsByProv.set(key, arr);
    }

    const list = providers
      .map((p) => {
        const pid = p._id.toString();
        const user = userMap.get(p.userId.toString());
        const docProf = docMap.get(pid);
        const labProf = labMap.get(pid);
        const dept = docProf ? deptMap.get(docProf.departmentId.toString()) : null;
        const provDocs = docsByProv.get(pid) || [];

        return {
          id: pid,
          userId: p.userId.toString(),
          type: p.type,
          status: p.status,
          isVerified: p.isVerified ?? true,
          slug: p.slug,
          rejectionReason: p.rejectionReason || '',
          approvedAt: p.approvedAt || null,
          createdAt: p.createdAt,
          user: user
            ? {
                name: user.name,
                email: user.email,
                mobile: user.mobile,
                isActive: user.isActive,
              }
            : null,
          doctorProfile: docProf
            ? {
                departmentName: dept?.name || '',
                qualification: docProf.qualification,
                experience: docProf.experience,
                regNo: docProf.regNo,
                regCouncil: docProf.regCouncil,
                fees: docProf.fees,
                clinicName: docProf.clinicName,
                address: docProf.address,
                city: docProf.city,
                state: docProf.state,
                pincode: docProf.pincode,
                consultType: docProf.consultType,
                bio: docProf.bio,
              }
            : null,
          labProfile: labProf
            ? {
                labName: labProf.labName,
                contactPerson: labProf.contactPerson,
                licenseNo: labProf.licenseNo,
                nablNo: labProf.nablNo || '',
                homeCollection: labProf.homeCollection,
                opensAt: labProf.opensAt,
                closesAt: labProf.closesAt,
                address: labProf.address,
                city: labProf.city,
                state: labProf.state,
                pincode: labProf.pincode,
                about: labProf.about,
              }
            : null,
          documents: provDocs.map((d) => ({
            id: d._id.toString(),
            docType: d.docType,
            originalName: d.originalName || 'document',
            mimeType: d.mimeType || 'application/octet-stream',
          })),
        };
      })
      .filter((item) => {
        if (!q) return true;
        const haystack = [
          item.user?.name,
          item.user?.email,
          item.doctorProfile?.clinicName,
          item.doctorProfile?.city,
          item.labProfile?.labName,
          item.labProfile?.city,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });

    return ok(list);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to fetch providers';
    return fail(message, 500);
  }
}

