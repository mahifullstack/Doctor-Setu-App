import { connectDB } from '@/lib/db';
import { ok, fail } from '@/lib/api-response';
import { requirePatient } from '@/lib/patient-guard';
import { PrescriptionModel, ProviderModel, UserModel } from '@/models/db';

export async function GET() {
  const guard = await requirePatient();
  if (guard.errorResponse) return guard.errorResponse;

  try {
    await connectDB();
<<<<<<< HEAD
    const [list, patientUser] = await Promise.all([
      PrescriptionModel.find({ patientId: guard.user.userId })
        .sort({ createdAt: -1 })
        .lean(),
      UserModel.findById(guard.user.userId).select('name').lean(),
    ]);
=======
    const list = await PrescriptionModel.find({ patientId: guard.user.userId })
      .sort({ createdAt: -1 })
      .lean();
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb

    const providers = await ProviderModel.find({
      _id: { $in: list.map((p) => p.doctorId) },
    }).lean();
    const users = await UserModel.find({
      _id: { $in: providers.map((p) => p.userId) },
    }).lean();
    const uMap = new Map(users.map((u) => [u._id.toString(), u.name]));
    const docMap = new Map(
      providers.map((p) => [p._id.toString(), uMap.get(p.userId.toString()) || 'Doctor'])
    );

    return ok(
      list.map((p) => ({
        id: p._id.toString(),
<<<<<<< HEAD
        patientName: patientUser?.name || 'Patient',
=======
>>>>>>> f64b9f81b9cec3883dd318403b0294960bf3bccb
        doctorName: docMap.get(p.doctorId.toString()) || 'Doctor',
        diagnosis: p.diagnosis,
        medicines: p.medicines,
        notes: p.notes,
        createdAt: p.createdAt,
      }))
    );
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Failed to load prescriptions';
    return fail(message, 500);
  }
}

