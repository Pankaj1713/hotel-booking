import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { APIS } from "@/api/endPoints";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = searchParams.get("page") || "0";
  const limit = searchParams.get("limit") || "10";

  // 1. Retrieve the token securely on the server side
  const cookieStore = await cookies();
  const token = cookieStore.get("userToken")?.value;

  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiUrl) {
    return NextResponse.json(
      { error: "API URL not configured" },
      { status: 500 }
    );
  }

  try {
    // 2. Call the Real Backend (This happens on the server, hidden from the browser)
    const backendRes = await fetch(
      `${apiUrl}${APIS.SAVED_SHORTS}?page=${page}&limit=${limit}`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        // Important: Do not cache this request so pagination works correctly
        cache: "no-store",
      }
    );

    if (!backendRes.ok) {
      throw new Error(`Backend responded with ${backendRes.status}`);
    }

    const data = await backendRes.json();

    // 3. Return the data to your frontend
    return NextResponse.json(data);
  } catch (error) {
    console.error("Proxy Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch shorts" },
      { status: 500 }
    );
  }
}
