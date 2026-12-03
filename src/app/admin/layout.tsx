import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { getCurrentUser } from '@/lib/auth';
import { AdminShell } from '@/views/admin/AdminShell';

async function AdminGuard({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'admin') {
    redirect('/login');
  }

  return (
    <AdminShell userName={user.name || 'Super Admin'} userEmail={user.email}>
      {children}
    </AdminShell>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<div style={{ padding: '2.5rem', textAlign: 'center', color: '#506658', fontWeight: 600 }}>Loading Admin Panel...</div>}>
      <AdminGuard>{children}</AdminGuard>
    </Suspense>
  );
}
