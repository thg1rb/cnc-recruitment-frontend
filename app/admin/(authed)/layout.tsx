import { authOptions } from '@/auth';
import SessionProvider from '@/auth/providers/SessionProvider';
import { getServerSession } from 'next-auth';
import React from 'react';

async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  return <SessionProvider {...{ session }}>{children}</SessionProvider>;
}

export default AdminLayout;
