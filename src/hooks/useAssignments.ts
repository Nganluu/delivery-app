import { useQuery } from "@tanstack/react-query";
import { AssignmentService } from "../services";
import type { Assignment } from "../services/types/assignment.types";

export const assignmentsKeys = {
  all: ["assignments"] as const,
  list: ["assignments", "list"] as const,
  detail: (id: string) => ["assignments", "detail", id] as const,
};

export const useAssignments = () => {
  const query = useQuery<Assignment[]>({
    queryKey: assignmentsKeys.list,
    queryFn: () => Promise.resolve(AssignmentService.getAllAssignments()),
  });

  return {
    assignments: query.data ?? [],
    ...query,
  };
};

export const useAssignmentById = (id: string | undefined) => {
  const query = useQuery<Assignment | undefined>({
    queryKey: id
      ? assignmentsKeys.detail(id)
      : ["assignments", "detail", "unknown"],
    queryFn: () =>
      id
        ? Promise.resolve(AssignmentService.getAssignmentById(id))
        : Promise.resolve(undefined),
    enabled: Boolean(id),
  });

  return {
    assignment: query.data,
    ...query,
  };
};
