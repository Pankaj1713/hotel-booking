import { APIS } from "@/api/endPoints";
import { cookies } from "next/headers";
import Shorts from "./shorts";
import { Metadata, ResolvingMetadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL!;

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

async function serverGetAPI(
  endpoint: string,
  params?: Record<string, string | number>
) {
  const cookieStore = await cookies();
  const token = cookieStore.get("userToken")?.value;

  const query = params
    ? `?${new URLSearchParams(
        Object.entries(params).map(([k, v]) => [k, String(v)])
      )}`
    : "";

  try {
    const res = await fetch(`${BASE_URL}${endpoint}${query}`, {
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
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

  const defaultTitle = "Explore Property Shorts | Lebanon Rental";
  const defaultDesc =
    "Browse the best properties in Lebanon through our immersive video shorts.";
  const defaultImage = "/default-og-image.jpg";
  const previousImages = (await parent).openGraph?.images || [];

  if (shortId) {
    const response = await serverGetAPI(`${APIS.USER_SHORTS}/${shortId}`);
    const short = response?.data;

    if (short) {
      const title = short.propertyId?.title || short.title || "Property Short";
      const description = short.description || defaultDesc;
      const image = short.thumbnail || short.imageUrl || defaultImage;

      return {
        title: `${title} | Lebanon Rental`,
        description: description,
        openGraph: {
          title: title,
          description: description,
          images: [image, ...previousImages],
          type: "video.other",
        },
        twitter: {
          card: "summary_large_image",
          title: title,
          description: description,
          images: [image],
        },
      };
    }
  }

  return {
    title: defaultTitle,
    description: defaultDesc,
    openGraph: {
      title: defaultTitle,
      description: defaultDesc,
      images: [defaultImage, ...previousImages],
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
