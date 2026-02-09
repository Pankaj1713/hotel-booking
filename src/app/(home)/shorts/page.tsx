import { APIS } from "@/api/endPoints";
import { cookies } from "next/headers";
import Shorts from "./shorts";
import { Metadata, ResolvingMetadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL!;

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

// Reuse your serverGetAPI helper
async function serverGetAPI(
  endpoint: string,
  params?: Record<string, string | number>
) {
  const query = params
    ? `?${new URLSearchParams(
        Object.entries(params).map(([k, v]) => [k, String(v)])
      )}`
    : "";

  try {
    const res = await fetch(`${BASE_URL}${endpoint}${query}`, {
      headers: {
        "Content-Type": "application/json",
      },
      next: { revalidate: 60 },
    });

    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error("API Fetch Error:", error);
    return null;
  }
}

export async function generateMetadata(
  { searchParams }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const query = await searchParams;
  const shortId = query.shortId as string;

  // 1. Fetch data if shortId exists
  let short = null;
  if (shortId) {
    const response = await serverGetAPI(APIS.GET_SHORT_DETAILS, {
      id: shortId,
    });
    short = response?.data;
  }

  const previousImages = (await parent).openGraph?.images || [];

  if (!short) {
    return {
      title: "Explore Property Shorts | Lebanon Rental",
      description:
        "Browse the best properties in Lebanon through our immersive video shorts.",
      openGraph: {
        images: ["/default-og-image.jpg", ...previousImages],
      },
    };
  }

  // 3. Extract Data (following your pattern)
  const title = short.propertyId?.title || short.title || "Property Short";
  const description = short.description || "Discover this amazing property.";
  const mainImage =
    short.thumbnail || short.imageUrl || "/default-og-image.jpg";

  // 4. Return Metadata (Includes Large Card support)
  return {
    title: `${title} | Lebanon Rental`,
    description: description,
    openGraph: {
      title: title,
      description: description,
      images: [mainImage, ...previousImages],
      type: "website", // Use 'website' to ensure large image card instead of video player
    },
    twitter: {
      card: "summary_large_image", // Forces large image on Twitter/X
      title: title,
      description: description,
      images: [mainImage],
    },
  };
}

export default async function HomePage() {
  const response = await serverGetAPI(APIS.USER_SHORTS, {
    page: 0,
    limit: 10,
  });

  const shortsData = response?.data?.data || [];

  return <Shorts data={shortsData} />;
}
