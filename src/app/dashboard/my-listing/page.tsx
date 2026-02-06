import { APIS } from "@/api/endPoints";
import MyListing from "./myListing";
import { cookies } from "next/headers";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL!;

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
      cache: "no-store",
    });

    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error("SSR API Error:", error);
    return null;
  }
}

export default async function MyListingPage() {
  const limit = 10;

  // Initial Fetch: Page 0, Limit 10, Filter Empty (All)
  const data = await serverGetAPI(APIS.GET_MY_LISTING, {
    page: 0,
    limit: limit,
  });

  const listings = data?.data?.activities || [];
  const totalItems = data?.data?.total || 0;

  return (
    <MyListing
      initialListings={listings}
      initialTotal={totalItems}
      limit={limit}
    />
  );
}
