import type { Metadata } from "next";
import Head from "next/head";
import Footer from "@/components/home/Footer";
import Header from "@/components/home/Header";

export const metadata: Metadata = {
  title: "BzyBe | Find Jobs. Hire Services. Get Things Done.",
  description:
    "BzyBe is your go-to local platform to find work, post jobs, and hire trusted service providers. Simple, secure, and community-driven.",
  openGraph: {
    title: "BzyBe | Find Jobs. Hire Services. Get Things Done.",
    description:
      "BzyBe is your go-to local platform to find work, post jobs, and hire trusted service providers. Simple, secure, and community-driven.",
    url: "https://www.bzybe.com/",
    type: "website",
    siteName: "BzyBe",
    images: [
      {
        url: "https://www.bzybe.com/_next/static/media/BZYBE.fd707109.svg",
        width: 1200,
        height: 630,
        alt: "BzyBe Preview Image",
      },
    ],
  },
  metadataBase: new URL("https://www.bzybe.com"),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "BzyBe",
  url: "https://www.bzybe.com",
  description:
    "BzyBe is a local marketplace to find jobs, hire trusted service providers, and get things done—fast. Post jobs, book services, and connect with your community.",
  publisher: {
    "@type": "Organization",
    name: "BzyBe",
    url: "https://www.bzybe.com",
  },
  potentialAction: {
    "@type": "SearchAction",
    target: "https://www.bzybe.com/search?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>
      <Header />
      {children}
      <Footer />
    </>
  );
}
