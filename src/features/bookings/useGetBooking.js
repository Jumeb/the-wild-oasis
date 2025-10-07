import { useQuery } from "@tanstack/react-query"
import { getBooking } from "../../services/apiBookings"
import { useParams } from "react-router-dom"

function useGetBooking() {

  const {bookingId} = useParams()

    const  {isLoading, data: booking, error} = useQuery({
        queryKey: ["booking", bookingId ],
        queryFn:() => getBooking(bookingId),
        retry: false
      })

      return {
        booking, error, isLoading
      }
}

export default useGetBooking
