import type { ClassDto } from "../types/ClassDto";
import type { FitnessClass } from "../types/FitnessClass";
import { ApiError, authenticatedRequest } from "./api";
import { getBookings, getClasses, setBookings, setClasses } from "./mockDatabase";

export const classService = {
  list: (): Promise<FitnessClass[]> => getClasses(),

  get: async (id: string): Promise<FitnessClass | null> => {
    const classes = await getClasses();
    return classes.find((item) => item.id === id) ?? null;
  },

  create: (dto: ClassDto): Promise<FitnessClass> =>
    authenticatedRequest(async () => {
      const created: FitnessClass = { ...dto, id: crypto.randomUUID(), booked: 0 };
      setClasses([...(await getClasses()), created]);
      return created;
    }),

  update: (id: string, dto: ClassDto): Promise<void> =>
    authenticatedRequest(async () => {
      const classes = await getClasses();
      const existing = classes.find((item) => item.id === id);
      if (!existing) {
        throw new ApiError(404, "This class no longer exists.");
      }
      if (dto.capacity < existing.booked) {
        throw new ApiError(409, "Capacity is lower than the number of spots booked.");
      }
      setClasses(classes.map((item) => (item.id === id ? { ...item, ...dto } : item)));
    }),

  remove: (id: string): Promise<void> =>
    authenticatedRequest(async () => {
      const classes = await getClasses();
      setClasses(classes.filter((item) => item.id !== id));
      setBookings(getBookings().filter((booking) => booking.classId !== id));
    }),
};
