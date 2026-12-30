import { DAYS, type Day, type FitnessClass } from "../types/FitnessClass";

export interface ClassFilterValues {
  search: string;
  category: string;
  day: string;
}

export function sortByTimetable(classes: FitnessClass[]): FitnessClass[] {
  return [...classes].sort(
    (a, b) =>
      DAYS.indexOf(a.day) - DAYS.indexOf(b.day) || a.startTime.localeCompare(b.startTime),
  );
}

export function filterClasses(
  classes: FitnessClass[],
  filters: ClassFilterValues,
): FitnessClass[] {
  const search = filters.search.trim().toLowerCase();
  return classes.filter(
    (item) =>
      (item.name.toLowerCase().includes(search) ||
        item.instructor.toLowerCase().includes(search)) &&
      (filters.category === "" || item.category === filters.category) &&
      (filters.day === "" || item.day === filters.day),
  );
}

export function getToday(date = new Date()): Day {
  return DAYS[(date.getDay() + 6) % 7];
}
