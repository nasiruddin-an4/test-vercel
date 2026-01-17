'use client';

import { usePathname } from 'next/navigation';
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BackToTop from "./components/BackToTop";

export default function ClientLayout({ children }) {
  const pathname = usePathname();
  const isAdmin = pathname?.startsWith('/admin');

  return (
    <>
      {!isAdmin && <Navbar />}
      <main className={!isAdmin ? "min-h-screen pt-20" : "min-h-screen"}>
        {children}
      </main>
      {!isAdmin && <BackToTop />}
      {!isAdmin && <Footer />}
    </>
  );
}
