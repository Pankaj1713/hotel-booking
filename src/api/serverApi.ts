import { BASE_URL } from "./client";

export async function serverGetAPI(
  endpoint: string,
  params?: Record<string, string | number>
) {
  const query = params
    ? `?${new URLSearchParams(
        Object.entries(params).map(([k, v]) => [k, String(v)])
      )}`
    : "";

  try {
    const res = await fetch(`${BASE_URL}${endpoint}${query}`, {
      headers: {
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
