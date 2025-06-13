import Navbar from '@/components/layout/navbar';
import React from 'react';

function FrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className=''>
      <Navbar />
      {children}
    </div>
  );
}

export default FrontLayout;
