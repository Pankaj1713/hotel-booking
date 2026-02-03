"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isShortsPage = pathname === "/shorts"; // Adjust path as needed

  return (
    <html lang="en">
      <body className={`${isShortsPage ? "h-screen overflow-hidden" : ""}`}>
        <Header />
        <main>{children}</main>
        {!isShortsPage && <Footer />}
      </body>
    </html>
  );
}
