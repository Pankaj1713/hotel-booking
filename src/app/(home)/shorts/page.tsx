import { APIS } from "@/api/endPoints";
import Shorts from "./shorts";
import { Metadata, ResolvingMetadata } from "next";
import { serverGetAPI } from "@/api/serverApi";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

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

  const title = short?.propertyId?.title || "Property Short";
  const description =
    short?.propertyId?.description || "Discover this amazing property.";
  const mainImage = short.thumbnail || "/default-og-image.jpg";
  const videoUrl = short.link;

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
          width: 720,
          height: 1280,
          alt: title,
        },
        ...previousImages,
      ],
      type: "video.other",
      videos: [
        {
          url: videoUrl,
          secureUrl: videoUrl,
          type: "video/mp4",
          width: 720,
          height: 1280,
        },
      ],
    },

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
