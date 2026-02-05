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
  const isShortsPage =
    pathname === "/dashboard/availability" || pathname === "/dashboard/chat";
  return (
    <>
      <HeaderDashboard />
      {children}
      {!isShortsPage && <Footer />}
    </>
  );
}
