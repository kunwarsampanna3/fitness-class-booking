import { useMutation, useQueryClient } from "@tanstack/react-query";
import { classService } from "../services/classService";
import type { ClassDto } from "../types/ClassDto";
import { queryKeys } from "./queryKeys";

interface UpdateClassVariables {
  id: string;
  dto: ClassDto;
}

export function useClassMutations() {
  const queryClient = useQueryClient();

  const refreshClasses = () =>
    queryClient.invalidateQueries({ queryKey: queryKeys.classes.all, refetchType: "all" });

  const createClass = useMutation({
    mutationFn: (dto: ClassDto) => classService.create(dto),
    onSuccess: refreshClasses,
  });

  const updateClass = useMutation({
    mutationFn: ({ id, dto }: UpdateClassVariables) => classService.update(id, dto),
    onSuccess: refreshClasses,
  });

  const deleteClass = useMutation({
    mutationFn: (id: string) => classService.remove(id),
    onSuccess: async () => {
      queryClient.removeQueries({ queryKey: queryKeys.bookings.all });
      await refreshClasses();
    },
  });

  return { createClass, updateClass, deleteClass };
}
