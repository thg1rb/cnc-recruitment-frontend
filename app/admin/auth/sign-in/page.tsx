'use client';

import { signIn } from 'next-auth/react';
import GoogleIcon from '../_components/GoogleIcon';

function AdminLoginPage() {
  const handleSignIn = () => signIn('google', { callbackUrl: '/admin' });
  return (
    <div className='flex justify-center items-center h-screen'>
      <div className='p-4 space-y-4 w-full container mx-auto max-w-md'>
        <h4 className='text-xl text-center'>Sign In</h4>
        <button
          onClick={handleSignIn}
          className='px-4 py-2 rounded-lg bg-white border border-gray-200 flex justify-center items-center gap-4 w-full hover:bg-gray-50'
        >
          <GoogleIcon />
          Sign in with Google
        </button>
      </div>
    </div>
  );
}

export default AdminLoginPage;
