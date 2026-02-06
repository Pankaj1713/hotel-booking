import { Metadata, ResolvingMetadata } from "next";
import Details from "./Details";
import { APIS } from "@/api/endPoints";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

async function getHotelDetails(slug: string) {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!apiUrl) {
      console.error("API URL is missing");
      return null;
    }

    const url = `${apiUrl}${APIS.GET_PROPERTY_BY_ID}?propertyId=${slug}`;

    const res = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      console.error(`API Fetch Failed (${res.status}) for slug: ${slug}`);
      return null;
    }

    const json = await res.json();
    return json.data || json;
  } catch (error) {
    console.error("Network error fetching property:", error);
    return null;
  }
}

// 3. Metadata
export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { slug } = await params;

  const hotel = await getHotelDetails(slug);
  const previousImages = (await parent).openGraph?.images || [];

  if (!hotel) {
    return {
      title: "Property Details | Lebanon Rental",
      description: "View details for this property on Lebanon Rental.",
    };
  }

  const title =
    hotel.title || hotel.property?.title || "Seaside Serenity Villa";
  const description =
    hotel.property?.description?.substring(0, 160) ||
    "Discover this amazing property.";

  const mainImage = hotel.property?.photos?.[0]?.url || "/default-og-image.jpg";

  return {
    title: `${title} | Lebanon Rental`,
    description: description,
    openGraph: {
      title: title,
      description: description,
      images: [mainImage, ...previousImages],
    },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;

  const hotelData = await getHotelDetails(slug);

  return <Details hotelId={slug} initialData={hotelData?.property} />;
}
