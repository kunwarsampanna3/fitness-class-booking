import { describe, expect, it } from "vitest";
import { createClassSchema } from "./classSchema";

const validValues = {
  name: "Morning Yoga",
  instructor: "Maya Fernandes",
  category: "Yoga",
  level: "Beginner",
  day: "Tuesday",
  startTime: "07:00",
  duration: "60",
  capacity: "10",
  description: "A calm start to the day.",
};

describe("createClassSchema", () => {
  it("converts number fields from text", () => {
    const result = createClassSchema().parse(validValues);

    expect(result).toMatchObject({ duration: 60, capacity: 10 });
  });

  it("rejects empty number fields", () => {
    const result = createClassSchema().safeParse({ ...validValues, duration: "" });

    expect(result.error?.issues[0].message).toBe("Duration must be at least 15 minutes.");
  });

  it("rejects a capacity lower than the spots already booked", () => {
    const result = createClassSchema(4).safeParse({ ...validValues, capacity: "3" });

    expect(result.error?.issues[0].message).toBe("4 spots are already booked.");
  });
});
