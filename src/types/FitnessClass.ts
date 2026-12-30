export const CATEGORIES = ["Yoga", "Cardio", "Strength", "HIIT", "Pilates"] as const;
export const LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;
export const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

export type Category = (typeof CATEGORIES)[number];
export type Level = (typeof LEVELS)[number];
export type Day = (typeof DAYS)[number];

export interface FitnessClass {
  id: string;
  name: string;
  category: Category;
  instructor: string;
  day: Day;
  startTime: string;
  duration: number;
  capacity: number;
  booked: number;
  level: Level;
  description: string;
}
