import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "../store/Provider";
import OnlineStatusWrapper from "@/components/OfflineScreen/OnlineStatusWrapper";
import ToastProvider from "@/components/ui/Toaster";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lebanon-rental.com"),

  title: {
    default: "Lebanon Rental",
    template: "%s | Lebanon Rental", // Allows pages to add their own prefix
  },
  description: "Rental App",
  openGraph: {
    title: "Lebanon Rental",
    description: "Find your perfect stay.",
    siteName: "Lebanon Rental",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Script
          src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}&libraries=places`}
          strategy="afterInteractive"
        />

        <Providers>
          <OnlineStatusWrapper>{children}</OnlineStatusWrapper>
          <ToastProvider />
        </Providers>
      </body>
    </html>
  );
}
