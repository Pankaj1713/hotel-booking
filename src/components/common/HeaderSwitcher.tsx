"use client";

import { usePathname } from "next/navigation";
import Header from "@/components/common/Header";
import HeaderDashboard from "@/components/common/Header-dashboard";

export default function HeaderSwitcher() {
  const pathname = usePathname();

  const isHostPage = pathname.startsWith("/host");

  return isHostPage ? <HeaderDashboard /> : <Header />;
}
