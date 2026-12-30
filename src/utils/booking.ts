import type { Booking } from "../types/Booking";
import type { FitnessClass } from "../types/FitnessClass";

export function getSpotsLeft(fitnessClass: FitnessClass): number {
  return Math.max(0, fitnessClass.capacity - fitnessClass.booked);
}

export function getBookingError(
  fitnessClass: FitnessClass,
  myBookings: Booking[],
): string | null {
  if (myBookings.some((booking) => booking.classId === fitnessClass.id)) {
    return "You have already booked this class.";
  }
  if (getSpotsLeft(fitnessClass) === 0) {
    return "This class is full.";
  }
  return null;
}
