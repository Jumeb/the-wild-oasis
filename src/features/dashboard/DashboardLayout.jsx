import styled from "styled-components";
import { useRecentBookings } from "./useRecentBookings";
import Spinner from "../../ui/Spinner";
import { useRecentStays } from "./useRecentStays";
import Stats from "./Stats";
import useGetCabins from "../cabins/useGetCabins";
import SalesChart from "./SalesChart";
import DurationsChart from "./DurationChart";
import TodayActivity from "../check-in-out/TodayActivity";

const StyledDashboardLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr 1fr;
  grid-template-rows: auto 34rem auto;
  gap: 2.4rem;
`;

export default function DashboardLayout() {


  const {bookings, isPending} = useRecentBookings()
  const {isPending: isLoading, confirmedStays, numDays} = useRecentStays()
  const {cabins, isLoading: isLoading1} = useGetCabins()

  if(isPending || isLoading || isLoading1) return <Spinner />

  return (
    <StyledDashboardLayout>
      <Stats bookings={bookings} confirmedStays={confirmedStays} numDays={numDays} cabinCount={cabins?.length} />
      <TodayActivity />
      <DurationsChart confirmedStays={confirmedStays} />
      <SalesChart bookings={bookings} numDays={numDays} />
    </StyledDashboardLayout>
  )
}

