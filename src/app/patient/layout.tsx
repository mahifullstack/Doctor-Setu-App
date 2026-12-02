import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { PatientShell } from '@/views/patient/PatientShell';

export default async function PatientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'patient') {
    redirect('/login');
  }

  return (
    <PatientShell userName={user.name || 'Patient'} userEmail={user.email}>
      {children}
    </PatientShell>
  );
}

