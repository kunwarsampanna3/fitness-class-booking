import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { renderWithProviders, yogaClass } from "../testUtils";
import ClassForm from "./ClassForm";

describe("ClassForm", () => {
  it("shows a field error and disables submit for an invalid name", async () => {
    const user = userEvent.setup();
    renderWithProviders(<ClassForm submitLabel="Add class" onSubmit={vi.fn()} />);

    await user.type(screen.getByLabelText("Class name"), "Yo");
    await user.tab();

    expect(
      await screen.findByText("Class name must be at least 3 characters."),
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Add class" })).toBeDisabled();
  });

  it("is pre-populated when editing and submits the changed values", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    renderWithProviders(
      <ClassForm fitnessClass={yogaClass} submitLabel="Save changes" onSubmit={onSubmit} />,
    );
    const capacityInput = screen.getByLabelText("Capacity");
    expect(screen.getByLabelText("Class name")).toHaveValue("Morning Yoga");

    await user.clear(capacityInput);
    await user.type(capacityInput, "12");
    await user.click(screen.getByRole("button", { name: "Save changes" }));

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ name: "Morning Yoga", capacity: 12 }),
    );
  });
});
