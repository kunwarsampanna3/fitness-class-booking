export const queryKeys = {
  classes: {
    all: ["classes"] as const,
    detail: (id: string) => ["classes", id] as const,
  },
  bookings: {
    all: ["bookings"] as const,
    mine: ["bookings", "mine"] as const,
  },
};
