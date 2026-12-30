import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { renderWithProviders, yogaClass } from "../testUtils";
import ClassCard from "./ClassCard";

describe("ClassCard", () => {
  it("shows the class and links to its details", () => {
    renderWithProviders(<ClassCard fitnessClass={yogaClass} />);

    expect(screen.getByRole("heading", { name: "Morning Yoga" })).toBeInTheDocument();
    expect(screen.getByText("6 spots left")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View details for Morning Yoga" })).toHaveAttribute(
      "href",
      "/classes/yoga",
    );
  });

  it("saves and unsaves the class", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ClassCard fitnessClass={yogaClass} />);

    await user.click(screen.getByRole("button", { name: "Save Morning Yoga" }));
    await user.click(screen.getByRole("button", { name: "Unsave Morning Yoga" }));

    expect(screen.getByRole("button", { name: "Save Morning Yoga" })).toBeInTheDocument();
  });
});
