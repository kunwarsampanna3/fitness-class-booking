import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { DEMO_ACCOUNT } from "./services/authService";
import { clearAuth } from "./services/authStorage";
import { classService } from "./services/classService";
import { resetDatabase } from "./services/mockDatabase";
import { fullSpinClass, logInTestUser, renderWithProviders, yogaClass } from "./testUtils";

describe("App", () => {
  beforeEach(() => {
    clearAuth();
    resetDatabase();
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve(Response.json([yogaClass, fullSpinClass]))),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("shows a loading state, then the classes", async () => {
    renderWithProviders(<App />, "/classes");

    expect(screen.getByText("Loading classes…")).toBeInTheDocument();
    expect(await screen.findByText("Morning Yoga")).toBeInTheDocument();
    expect(screen.getByText("Class full")).toBeInTheDocument();
  });

  it("loads the classes after the user retries a failed request", async () => {
    const user = userEvent.setup();
    vi.mocked(fetch).mockRejectedValueOnce(new Error("Network error"));
    renderWithProviders(<App />, "/classes");

    await user.click(await screen.findByRole("button", { name: "Try again" }));

    expect(await screen.findByText("Morning Yoga")).toBeInTheDocument();
  });

  it("redirects to login, then back to the protected page", async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />, "/manage");

    await user.type(screen.getByLabelText("Email"), DEMO_ACCOUNT.email);
    await user.type(screen.getByLabelText("Password"), DEMO_ACCOUNT.password);
    await user.click(screen.getByRole("button", { name: "Log in" }));

    expect(await screen.findByRole("heading", { name: "Manage classes" })).toBeInTheDocument();
  });

  it("shows an error when the login details are wrong", async () => {
    const user = userEvent.setup();
    renderWithProviders(<App />, "/login");

    await user.type(screen.getByLabelText("Email"), DEMO_ACCOUNT.email);
    await user.type(screen.getByLabelText("Password"), "wrong-password");
    await user.click(screen.getByRole("button", { name: "Log in" }));

    expect(await screen.findByText("Email or password is incorrect.")).toBeInTheDocument();
  });

  it("deletes a class only after confirmation", async () => {
    const user = userEvent.setup();
    logInTestUser();
    renderWithProviders(<App />, "/manage");

    await user.click(await screen.findByRole("button", { name: "Delete Morning Yoga" }));
    expect(screen.getByRole("link", { name: "Morning Yoga" })).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Delete class" }));

    expect(await screen.findByText("Morning Yoga deleted")).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Morning Yoga" })).not.toBeInTheDocument();
  });

  it("keeps the class and shows an error when deleting fails", async () => {
    const user = userEvent.setup();
    logInTestUser();
    vi.spyOn(classService, "remove").mockRejectedValue(new Error("Could not delete"));
    renderWithProviders(<App />, "/manage");

    await user.click(await screen.findByRole("button", { name: "Delete Morning Yoga" }));
    await user.click(screen.getByRole("button", { name: "Delete class" }));

    expect(await screen.findByText("Could not delete")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Morning Yoga" })).toBeInTheDocument();
  });
});
