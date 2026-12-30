import { useMutation, useQueryClient } from "@tanstack/react-query";
import { bookingService } from "../services/bookingService";
import { queryKeys } from "./queryKeys";

export function useBookingMutations() {
  const queryClient = useQueryClient();

  const refresh = () =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: queryKeys.bookings.all }),
      queryClient.invalidateQueries({ queryKey: queryKeys.classes.all, refetchType: "all" }),
    ]);

  const createBooking = useMutation({
    mutationFn: (classId: string) => bookingService.create(classId),
    onSuccess: refresh,
  });

  const cancelBooking = useMutation({
    mutationFn: (id: string) => bookingService.cancel(id),
    onSuccess: refresh,
  });

  return { createBooking, cancelBooking };
}
