import { beforeEach, describe, expect, it } from "vitest";
import { fullSpinClass, logInTestUser, yogaClass } from "../testUtils";
import { bookingService } from "./bookingService";
import { classService } from "./classService";
import { resetDatabase, setClasses } from "./mockDatabase";

describe("bookingService", () => {
  beforeEach(() => {
    resetDatabase();
    setClasses([yogaClass, fullSpinClass]);
    logInTestUser();
  });

  it("takes a spot when booking and releases it when cancelling", async () => {
    const booking = await bookingService.create("yoga");
    await expect(classService.get("yoga")).resolves.toMatchObject({ booked: 5 });

    await bookingService.cancel(booking.id);
    await expect(classService.get("yoga")).resolves.toMatchObject({ booked: 4 });
  });

  it("rejects a second booking for the same class", async () => {
    await bookingService.create("yoga");

    await expect(bookingService.create("yoga")).rejects.toThrow("already booked");
  });

  it("rejects a booking for a full class", async () => {
    await expect(bookingService.create("spin")).rejects.toThrow("full");
  });

  it("removes the bookings for a deleted class", async () => {
    await bookingService.create("yoga");
    await classService.remove("yoga");

    await expect(bookingService.listMine()).resolves.toEqual([]);
  });
});
