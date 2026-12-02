import { redirect } from 'next/navigation';
import { connectDB } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import { ProviderModel } from '@/models/db';
import { ProviderShell } from '@/views/provider/ProviderShell';

export default async function ProviderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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

