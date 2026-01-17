import "./globals.css";
import ClientLayout from "./ClientLayout";

export const metadata = {
  title: "Muhammad Monir Hossain - Entrepreneur & Visionary Leader",
  description:
    "Official portfolio of Muhammad Monir Hossain - Entrepreneur, business leader, and visionary. Explore the journey, ventures, and impact of a global innovator.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
