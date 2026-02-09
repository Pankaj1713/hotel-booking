import { APIS } from "@/api/endPoints";
import Home from "./home";
import { serverGetAPI } from "@/api/serverApi";

export default async function HomePage() {
  const response = await serverGetAPI(APIS.HOME_DATA);
  const res = await serverGetAPI(APIS.USER_SHORTS, {
    page: 0,
    limit: 10,
  });
  const resp = await serverGetAPI(APIS.GET_TRENDING_DESTINATIONS, {
    page: 0,
    limit: 10,
  });

  const trendingDest = resp?.data?.trendingDesignations;

  const shortsData = res?.data?.data;

  const homeData = response?.data;

  return (
    <Home data={homeData} shortsData={shortsData} trendingDest={trendingDest} />
  );
}
