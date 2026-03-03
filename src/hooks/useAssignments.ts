import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AssignmentService } from "../services";
import type { Assignment } from "../services/types/assignment.types";

export const assignmentsKeys = {
  all: ["assignments"] as const,
  list: ["assignments", "list"] as const,
  search: (keyword: string) => ["assignments", "search", keyword] as const,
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

export const useAssignmentsByLabel = (keyword: string) => {
  const query = useQuery<Assignment[]>({
    queryKey: assignmentsKeys.search(keyword),
    queryFn: () =>
      Promise.resolve(AssignmentService.searchAssignmentsByLabel(keyword)),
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

export const useDeleteAssignment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const result = AssignmentService.deleteAssignment(id);
      if (result) return Promise.resolve(result);
      return Promise.reject(new Error("Failed to delete assignment"));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: assignmentsKeys.all });
    },
  });
};

export const useCreateAssignment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      payload: Pick<Assignment, "label" | "status"> &
        Partial<Pick<Assignment, "clients">>,
    ) => {
      const result = AssignmentService.createAssignment(payload);
      if (result) return Promise.resolve(result);
      return Promise.reject(new Error("Failed to create assignment"));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: assignmentsKeys.all });
    },
  });
};
