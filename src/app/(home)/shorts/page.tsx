import { APIS } from "@/api/endPoints";
import { cookies } from "next/headers";
import Shorts from "./shorts";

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

export default async function HomePage() {
  // ✅ Pass page & limit here
  const response = await serverGetAPI(APIS.USER_SHORTS, {
    page: 0,
    limit: 10,
  });

  // Extract the inner data array: response.data.data
  const shortsData = response?.data?.data || [];

  return <Shorts data={shortsData} />;
}
