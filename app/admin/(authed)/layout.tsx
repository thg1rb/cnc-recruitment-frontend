import { authOptions } from '@/auth';
import SessionProvider from '@/auth/providers/SessionProvider';
import { getServerSession } from 'next-auth';
import { redirect } from 'next/navigation';
import React from 'react';

async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);

  if (session === null) {
    return redirect('/admin/auth/sign-in');
  }

  return <SessionProvider {...{ session }}>{children}</SessionProvider>;
}

export default AdminLayout;
