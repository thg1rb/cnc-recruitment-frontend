import Footer from '@/components/layout/footer';
import Navbar from '@/components/layout/navbar';
import { ReactNode } from 'react';
export default function ContactLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <div>{children}</div>
      <Footer />
    </>
  );
}
