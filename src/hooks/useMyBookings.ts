import { useQuery } from "@tanstack/react-query";
import { bookingService } from "../services/bookingService";
import { queryKeys } from "./queryKeys";
import { useAuth } from "./useAuth";

export function useMyBookings() {
  const { isAuthenticated } = useAuth();
  const query = useQuery({
    queryKey: queryKeys.bookings.mine,
    queryFn: bookingService.listMine,
    enabled: isAuthenticated,
  });

  return {
    bookings: query.data ?? [],
    loading: query.isPending,
    error: query.error,
    refetch: query.refetch,
  };
}
