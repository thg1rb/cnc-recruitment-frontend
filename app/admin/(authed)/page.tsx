'use client';
import { useSession } from 'next-auth/react';
import React from 'react';

function AdminPage() {
  const { data: session } = useSession();

  return (
    <div>
      <pre className='text-sm'>{JSON.stringify(session, null, 2)}</pre>
    </div>
  );
}

export default AdminPage;
