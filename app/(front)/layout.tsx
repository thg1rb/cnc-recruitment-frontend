import Navbar from '@/components/layout/navbar';
import React from 'react';

function FrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className='px-[33px] sm:px-[56px] md:px-[100px] pt-[5.8rem]'>
      <Navbar />
      {children}
    </div>
  );
}

export default FrontLayout;
