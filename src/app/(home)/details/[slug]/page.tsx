import { Metadata } from "next";
import Details from "./Details";

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const demo: Record<string, { title: string; favicon: string }> = {
    "1": { title: "Seaside Serenity Villa", favicon: "/villa-icon.png" },
    "2": { title: "Mountain View Apartment", favicon: "/mountain-icon.png" },
  };

  const hotel = demo[params.id] || {
    title: "Hotel Not Found",
    favicon: "/default-favicon.png",
  };

  return {
    title: `${hotel.title} | Lebanon Rental`,
    description: `Discover ${hotel.title}`,
    icons: {
      icon: hotel.favicon,
    },
  };
}

export default function Page({ params }: { params: { id: string } }) {
  return <Details hotelId={params.id} />;
}
