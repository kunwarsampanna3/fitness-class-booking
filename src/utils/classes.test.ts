import { describe, expect, it } from "vitest";
import { fullSpinClass, yogaClass } from "../testUtils";
import { filterClasses, getToday, sortByTimetable } from "./classes";

const classes = [yogaClass, fullSpinClass];

describe("class utilities", () => {
  it("filters by instructor, category and day together", () => {
    expect(filterClasses(classes, { search: "MAYA", category: "Yoga", day: "Tuesday" })).toEqual([
      yogaClass,
    ]);
    expect(filterClasses(classes, { search: "maya", category: "Cardio", day: "" })).toEqual([]);
  });

  it("sorts classes from Monday to Sunday", () => {
    expect(sortByTimetable(classes)).toEqual([fullSpinClass, yogaClass]);
  });

  it("names the current day", () => {
    expect(getToday(new Date(2027, 0, 3))).toBe("Sunday");
    expect(getToday(new Date(2027, 0, 4))).toBe("Monday");
  });
});
