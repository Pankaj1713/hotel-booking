import { APIS } from "@/api/endPoints";
import Home from "./home";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL!;

async function serverGetAPI(
  endpoint: string,
  params?: Record<string, string | number>
) {
  const query = params
    ? `?${new URLSearchParams(
        Object.entries(params).map(([k, v]) => [k, String(v)])
      )}`
    : "";

  const res = await fetch(`${BASE_URL}${endpoint}${query}`, {
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  });

  if (!res.ok) return null;
  return res.json();
}

export default async function HomePage() {
  const response = await serverGetAPI(APIS.HOME_DATA);
  const res = await serverGetAPI(APIS.USER_SHORTS, {
    page: 0,
    limit: 10,
  });

  const shortsData = res?.data?.data;

  const homeData = response?.data;

  return <Home data={homeData} shortsData={shortsData} />;
}
