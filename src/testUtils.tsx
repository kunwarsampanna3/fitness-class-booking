import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import type { ReactNode } from "react";
import { MemoryRouter } from "react-router-dom";
import AuthProvider from "./context/AuthProvider";
import { saveAuth } from "./services/authStorage";
import type { FitnessClass } from "./types/FitnessClass";

export const yogaClass: FitnessClass = {
  id: "yoga",
  name: "Morning Yoga",
  category: "Yoga",
  instructor: "Maya Fernandes",
  day: "Tuesday",
  startTime: "07:00",
  duration: 60,
  capacity: 10,
  booked: 4,
  level: "Beginner",
  description: "A calm start to the day.",
};

export const fullSpinClass: FitnessClass = {
  ...yogaClass,
  id: "spin",
  name: "Power Spin",
  category: "Cardio",
  instructor: "Tom Archer",
  day: "Monday",
  capacity: 8,
  booked: 8,
};

export function logInTestUser() {
  saveAuth({ token: "test-token", user: { name: "Demo", email: "demo@repset.test" } });
}

export function renderWithProviders(ui: ReactNode, path = "/") {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <MemoryRouter initialEntries={[path]}>{ui}</MemoryRouter>
      </AuthProvider>
    </QueryClientProvider>,
  );
}
