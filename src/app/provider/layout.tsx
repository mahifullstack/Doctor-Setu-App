import { Suspense } from 'react';
import { redirect } from 'next/navigation';
import { connectDB } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { ProviderModel } from '@/models/db';
import { ProviderShell } from '@/views/provider/ProviderShell';

async function ProviderGuard({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();
  if (!user || user.role !== 'provider') {
    redirect('/login');
  }

  await connectDB();
  const provider = await ProviderModel.findOne({ userId: user.userId }).lean();
  if (!provider || provider.status !== 'approved') {
    redirect('/login');
  }

  return (
    <ProviderShell
      userName={user.name || 'Provider'}
      userEmail={user.email}
      providerType={provider.type}
    >
      {children}
    </ProviderShell>
  );
}

export default function ProviderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<div style={{ padding: '2.5rem', textAlign: 'center', color: '#506658', fontWeight: 600 }}>Loading Provider Panel...</div>}>
      <ProviderGuard>{children}</ProviderGuard>
    </Suspense>
  );
}
