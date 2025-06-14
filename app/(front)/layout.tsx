import Footer from '@/components/layout/footer';
import Navbar from '@/components/layout/navbar';
import React from 'react';

function FrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="">
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}

export default FrontLayout;
