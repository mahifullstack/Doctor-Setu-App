import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { PatientShell } from '@/views/patient/PatientShell';

async function PatientGuard({ children }: { children: React.ReactNode }) {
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

export default function PatientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<div style={{ padding: '2.5rem', textAlign: 'center', color: '#506658', fontWeight: 600 }}>Loading Patient Panel...</div>}>
      <PatientGuard>{children}</PatientGuard>
    </Suspense>
  );
}
