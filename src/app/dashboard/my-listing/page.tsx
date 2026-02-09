import { APIS } from "@/api/endPoints";
import MyListing from "./myListing";
import { cookies } from "next/headers";
import { serverGetAPI } from "@/api/serverApi";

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
