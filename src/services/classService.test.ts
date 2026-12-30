import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { logInTestUser, yogaClass } from "../testUtils";
import { clearAuth } from "./authStorage";
import { classService } from "./classService";
import { resetDatabase, setClasses } from "./mockDatabase";

describe("classService", () => {
  beforeEach(() => {
    clearAuth();
    resetDatabase();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("reads the classes from the JSON file", async () => {
    const fetchMock = vi.fn().mockResolvedValue(Response.json([yogaClass]));
    vi.stubGlobal("fetch", fetchMock);

    await expect(classService.list()).resolves.toEqual([yogaClass]);
    expect(fetchMock).toHaveBeenCalledWith(expect.stringContaining("/data/classes.json"));
  });

  it("throws an ApiError when the request fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 404 })));

    await expect(classService.list()).rejects.toMatchObject({ name: "ApiError", status: 404 });
  });

  it("rejects changes from a user who is not logged in", async () => {
    setClasses([yogaClass]);

    await expect(classService.remove("yoga")).rejects.toMatchObject({ status: 401 });
  });

  it("keeps the booked count when a class is updated", async () => {
    logInTestUser();
    setClasses([yogaClass]);
    const { id, booked, ...dto } = yogaClass;

    await classService.update(id, { ...dto, name: "Evening Yoga" });

    await expect(classService.get(id)).resolves.toMatchObject({ name: "Evening Yoga", booked });
  });
});
