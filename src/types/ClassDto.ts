import type { FitnessClass } from "./FitnessClass";

export type ClassDto = Omit<FitnessClass, "id" | "booked">;
