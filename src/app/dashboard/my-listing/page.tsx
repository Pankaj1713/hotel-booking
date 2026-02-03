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

  const res = await fetch(`${BASE_URL}${endpoint}${query}`, {
    headers: {
      ...(token && { Authorization: `Bearer ${token}` }),
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!res.ok) return null;
  return res.json();
}

export default async function MyListingPage({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string; page?: string; limit?: string }>; // 1. Define as Promise
}) {
  // 2. Await the searchParams before use
  const resolvedParams = await searchParams;

  const currentStatus = resolvedParams.filter ?? "all";
  const page = Number(resolvedParams.page ?? 0);
  const limit = Number(resolvedParams.limit ?? 10);

  const data = await serverGetAPI(APIS.GET_MY_LISTING, {
    page,
    limit,
    ...(currentStatus !== "all" && { filter: currentStatus }),
  });

  const totalItems = data?.data?.total || 0;
  // This correctly turns 22 items into 3 pages
  const totalPages = Math.ceil(totalItems / limit);

  return (
    <MyListing
      initialListings={data?.data?.activities || []}
      activeStatus={currentStatus}
      currentPage={page} // Sends 0 to component
      totalPages={totalPages} // Sends 3 to component
      limit={limit}
    />
  );
}
