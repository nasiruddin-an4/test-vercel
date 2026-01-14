import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";


import BackToTop from "./components/BackToTop";

export const metadata = {
  title: "Muhammad Monir Hossain - Entrepreneur & Visionary Leader",
  description: "Official portfolio of Muhammad Monir Hossain - Entrepreneur, business leader, and visionary. Explore the journey, ventures, and impact of a global innovator.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main className="min-h-screen pt-20">{children}</main>
        <BackToTop />
        <Footer />
      </body>
    </html>
  );
}
