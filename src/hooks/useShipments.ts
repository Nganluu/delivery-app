import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ShipmentService } from "../services";
import type {
  Shipment,
  ShipmentResponse,
  Status,
} from "../services/types/shipment.types";

export const shipmentsKeys = {
  all: ["shipments"] as const,
  list: (page: number, perPage: number) =>
    ["shipments", "list", page, perPage] as const,
  detail: (id: string) => ["shipments", "detail", id] as const,
  search: (keyword: string, page: number, perPage: number) =>
    ["shipments", "search", keyword, page, perPage] as const,
  statuses: ["shipments", "statuses"] as const,
};

type UseShipmentsParams = {
  page?: number;
  perPage?: number;
  keyword?: string;
};

export const useShipments = ({
  page = 1,
  perPage = 25,
  keyword,
}: UseShipmentsParams = {}) => {
  const hasKeyword = Boolean(keyword && keyword.trim());

  const query = useQuery<ShipmentResponse>({
    queryKey: hasKeyword
      ? shipmentsKeys.search(keyword!, page, perPage)
      : shipmentsKeys.list(page, perPage),
    queryFn: () => ShipmentService.getAllShipments(page, perPage, keyword),
  });

  return {
    shipments: query.data?.shipments ?? [],
    pages: query.data?.pages ?? 0,
    currentPage: query.data?.current_page ?? 0,
    totalItems: query.data?.total_items ?? 0,
    ...query,
  };
};

export const useShipmentById = (id: string | undefined) => {
  const query = useQuery<Shipment | undefined>({
    queryKey: id
      ? shipmentsKeys.detail(id)
      : ["shipments", "detail", "unknown"],
    queryFn: () =>
      id ? ShipmentService.getShipmentById(id) : Promise.resolve(undefined),
    enabled: Boolean(id),
  });

  return {
    shipment: query.data,
    ...query,
  };
};

export const useShipmentsByAssignmentId = (assignmentId: string) => {
  const query = useQuery<Shipment[]>({
    queryKey: ["shipments", "by-assignment", assignmentId],
    queryFn: async () => {
      if (!assignmentId) return [];
      const result = await ShipmentService.getShipmentsByAssignmentId(
        assignmentId,
      );
      return result ?? [];
    },
    enabled: Boolean(assignmentId),
  });

  return {
    shipments: query.data ?? [],
    ...query,
  };
};


export const useDeleteShipmentById = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const result = await ShipmentService.deleteShipment(id);
      if (result) return Promise.resolve(result);
      else return Promise.reject(new Error("Failed to delete shipment"));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: shipmentsKeys.all });
    },
  });
};

export const useCreateShipment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (shipment: Shipment) => {
      const result = await ShipmentService.createShipment(shipment);
      if (!result) {
        return Promise.reject(new Error("Failed to create shipment"));
      }
      return result;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: shipmentsKeys.all });
    },
  });
};

export const useEditShipment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      data,
    }: {
      id: string;
      data: Partial<Shipment>;
    }) => {
      const result = await ShipmentService.editShipment(id, data);
      if (!result) {
        return Promise.reject(new Error("Failed to edit shipment"));
      }
      return result;
    },
    onSuccess: (updatedShipment) => {
      queryClient.invalidateQueries({ queryKey: shipmentsKeys.all });
      if (updatedShipment?.id) {
        queryClient.invalidateQueries({
          queryKey: shipmentsKeys.detail(updatedShipment.id),
        });
      }
    },
  });
};

export const useStatuses = () => {
  const query = useQuery<Status[] | []>({
    queryKey: shipmentsKeys.statuses,
    queryFn: ShipmentService.getAllStatuses,
  });

  return {
    statuses: query.data ?? [],
    ...query,
  };
};
