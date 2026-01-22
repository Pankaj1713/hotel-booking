"use client";

import Footer from "@/components/common/Footer";
import HeaderDashboard from "@/components/common/Header-dashboard";
import { usePathname } from "next/navigation";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const isShortsPage = pathname === "/dashboard/availability"; // Adjust path as needed
  return (
    <>
      <HeaderDashboard />
      {children}
      {!isShortsPage && <Footer />}
    </>
  );
}
