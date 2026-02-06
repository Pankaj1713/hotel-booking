import { cookies } from "next/headers";
import { APIS } from "@/api/endPoints";
import SavedShorts from "./SavedShorts";

// 1. Define Props to accept searchParams
type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

async function getSavedData(page: number) {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;
  const cookieStore = await cookies();
  const token = cookieStore.get("userToken")?.value;

  try {
    const shortsRes = await fetch(
      `${apiUrl}${APIS.SAVED_SHORTS}?page=${page}&limit=10`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        cache: "no-store",
      }
    );

    const shortsJson = await shortsRes.json();

    return {
      shorts: shortsJson?.data?.shorts || [],
    };
  } catch (error) {
    console.error("SSR Fetch Error:", error);
    return { shorts: [] };
  }
}

export default async function SavedPage({ searchParams }: Props) {
  const params = await searchParams;

  const page = typeof params.page === "string" ? parseInt(params.page) : 0;

  const data = await getSavedData(page);
  console.log({ data });

  return <SavedShorts initialShorts={data.shorts} initialPage={page} />;
}
