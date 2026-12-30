import { useQuery } from "@tanstack/react-query";
import { classService } from "../services/classService";
import { queryKeys } from "./queryKeys";

export function useClasses() {
  const query = useQuery({
    queryKey: queryKeys.classes.all,
    queryFn: classService.list,
  });

  return {
    classes: query.data ?? [],
    loading: query.isPending,
    error: query.error,
    refetch: query.refetch,
  };
}
