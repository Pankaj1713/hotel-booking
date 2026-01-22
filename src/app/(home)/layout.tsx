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
      {/* 1. h-full and overflow-hidden on body stops the 'page' scroll.
          2. We only apply it when isShortsPage is true.
      */}
      <body className={`${isShortsPage ? "h-screen overflow-hidden" : ""}`}>
        <Header />
        <main>{children}</main>
        {!isShortsPage && <Footer />}
      </body>
    </html>
  );
}
