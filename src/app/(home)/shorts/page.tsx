import { APIS } from "@/api/endPoints";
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

  let short = null;
  if (shortId) {
    const response = await serverGetAPI(APIS.GET_SHORT_DETAILS, {
      id: shortId,
    });
    short = response?.data;
  }

  const previousImages = (await parent).openGraph?.images || [];

  // Default Metadata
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

  // --- MAPPING DATA ---
  const title = short?.propertyId?.title || "Property Short";
  const description =
    short?.propertyId?.description || "Discover this amazing property.";
  const mainImage = short.thumbnail || "/default-og-image.jpg";
  const videoUrl = short.link; // The MP4 link from your API

  return {
    title: `${title} | Lebanon Rental`,
    description: description,

    openGraph: {
      title: title,
      description: description,
      siteName: "Lebanon Rental",
      images: [
        {
          url: mainImage,
          width: 720, // Shorts are usually vertical, these dims help
          height: 1280,
          alt: title,
        },
        ...previousImages,
      ],
      // ✅ CHANGE 1: Set type to video
      type: "video.other",
      // ✅ CHANGE 2: Add video array for inline playback
      videos: [
        {
          url: videoUrl,
          secureUrl: videoUrl,
          type: "video/mp4",
          width: 720, // Vertical resolution for Shorts
          height: 1280,
        },
      ],
    },

    // Twitter Card
    // Note: Twitter "player" cards are complex and require approval.
    // "summary_large_image" is safer and ensures a big clickable thumbnail.
    twitter: {
      card: "summary_large_image",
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
