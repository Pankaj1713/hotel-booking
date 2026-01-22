import { APIS } from "@/api/endPoints";
import MyListing from "./myListing";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { deleteCookie } from "cookies-next";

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

  if (res.status === 401) {
    deleteCookie("userToken");
    redirect("/");
  }

  if (!res.ok) {
    const error = await res.text();
    throw new Error(`API failed (${res.status}): ${error}`);
  }

  return res.json();
}

export default async function MyListingPage() {
  const data = await serverGetAPI(APIS.GET_MY_LISTING, {
    page: 0,
    limit: 10,
  });

  return <MyListing initialListings={data?.data?.activities || []} />;
}
