import { useQuery } from "@tanstack/react-query";
import { classService } from "../services/classService";
import { queryKeys } from "./queryKeys";

export function useClass(id: string) {
  const query = useQuery({
    queryKey: queryKeys.classes.detail(id),
    queryFn: () => classService.get(id),
  });

  return {
    fitnessClass: query.data ?? null,
    loading: query.isPending,
    error: query.error,
    refetch: query.refetch,
  };
}
