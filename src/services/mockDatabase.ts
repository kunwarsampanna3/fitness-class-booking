import type { Booking } from "../types/Booking";
import type { FitnessClass } from "../types/FitnessClass";
import { ApiError, request } from "./api";

let classes: FitnessClass[] | null = null;
let bookings: Booking[] = [];

export async function getClasses(): Promise<FitnessClass[]> {
  if (classes) return classes;

  const data = await request<FitnessClass[]>("/classes.json");
  if (!Array.isArray(data)) {
    throw new ApiError(500, "The class data is not in the expected format.");
  }
  if (!classes) classes = data;
  return classes;
}

export function setClasses(nextClasses: FitnessClass[]): void {
  classes = nextClasses;
}

export function getBookings(): Booking[] {
  return bookings;
}

export function setBookings(nextBookings: Booking[]): void {
  bookings = nextBookings;
}

export function resetDatabase(): void {
  classes = null;
  bookings = [];
}
