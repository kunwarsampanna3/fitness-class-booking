import { z } from "zod";
import { CATEGORIES, DAYS, LEVELS } from "../types/FitnessClass";

export function createClassSchema(booked = 0) {
  return z.object({
    name: z
      .string()
      .trim()
      .min(3, "Class name must be at least 3 characters.")
      .max(40, "Class name must be 40 characters or fewer."),
    instructor: z.string().trim().min(1, "Instructor is required."),
    category: z.enum(CATEGORIES),
    level: z.enum(LEVELS),
    day: z.enum(DAYS),
    startTime: z.string().min(1, "Start time is required."),
    duration: z.coerce
      .number<string>("Duration must be a number.")
      .int("Duration must be a whole number.")
      .min(15, "Duration must be at least 15 minutes.")
      .max(120, "Duration must be 120 minutes or less."),
    capacity: z.coerce
      .number<string>("Capacity must be a number.")
      .int("Capacity must be a whole number.")
      .min(1, "Capacity must be at least 1.")
      .max(50, "Capacity must be 50 or less.")
      .refine((value) => value >= booked, `${booked} spots are already booked.`),
    description: z
      .string()
      .trim()
      .min(10, "Description must be at least 10 characters.")
      .max(200, "Description must be 200 characters or fewer."),
  });
}

export type ClassFormValues = z.input<ReturnType<typeof createClassSchema>>;
