import type { Booking } from "../types/Booking";
import { getBookingError } from "../utils/booking";
import { ApiError, authenticatedRequest } from "./api";
import { getBookings, getClasses, setBookings, setClasses } from "./mockDatabase";

async function changeBookedCount(classId: string, amount: number): Promise<void> {
  const classes = await getClasses();
  setClasses(
    classes.map((item) =>
      item.id === classId ? { ...item, booked: item.booked + amount } : item,
    ),
  );
}

export const bookingService = {
  listMine: (): Promise<Booking[]> =>
    authenticatedRequest((user) =>
      getBookings().filter((booking) => booking.userEmail === user.email),
    ),

  create: (classId: string): Promise<Booking> =>
    authenticatedRequest(async (user) => {
      const classes = await getClasses();
      const fitnessClass = classes.find((item) => item.id === classId);
      if (!fitnessClass) {
        throw new ApiError(404, "This class no longer exists.");
      }

      const myBookings = getBookings().filter((item) => item.userEmail === user.email);
      const bookingError = getBookingError(fitnessClass, myBookings);
      if (bookingError) {
        throw new ApiError(409, bookingError);
      }

      const booking: Booking = { id: crypto.randomUUID(), classId, userEmail: user.email };
      setBookings([...getBookings(), booking]);
      await changeBookedCount(classId, 1);
      return booking;
    }),

  cancel: (id: string): Promise<void> =>
    authenticatedRequest(async (user) => {
      const booking = getBookings().find(
        (item) => item.id === id && item.userEmail === user.email,
      );
      if (!booking) {
        throw new ApiError(404, "This booking no longer exists.");
      }
      setBookings(getBookings().filter((item) => item.id !== id));
      await changeBookedCount(booking.classId, -1);
    }),
};
