import type {
  Shipment,
  ShipmentResponse,
  Status,
} from "./types/shipment.types";
import shipmentsData from "../../shipments.json";
import { api, API_ROUTES } from "../api";
import { logger } from "../shared/utils";

export class ShipmentService {
  private static shipments: Shipment[] = shipmentsData.shipments as Shipment[];

  static async getAllShipments(
    page: number = 1,
    perPage: number = 25,
    keyword?: string,
  ): Promise<ShipmentResponse> {
    try {
      const params: Record<string, unknown> = {
        _page: page,
        _per_page: perPage,
      };

      if (keyword && keyword.trim()) {
        const whereClause = {
          or: [
            { client_name: { contains: keyword } },
            { label: { contains: keyword } },
          ],
        };

        params._where = JSON.stringify(whereClause);
      }

      const response = await api.get(API_ROUTES.SHIPMENTS.BASE, { params });
      const { data, pages, first, items } = response.data;
      this.shipments = data;
      return {
        shipments: data,
        pages,
        current_page: first,
        total_items: items,
      };
    } catch (error) {
      logger.error("Error fetching shipments:", error);
      return { shipments: [], pages: 0, current_page: 0, total_items: 0 };
    }
  }

  static async getAllStatuses(): Promise<Status[] | []> {
    try {
      const response = await api.get(API_ROUTES.STATUSES.BASE);
      return response.data;
    } catch (error) {
      logger.error("Error fetching shipment statuses:", error);
      return [];
    }
  }

  static async getShipmentById(id: string): Promise<Shipment | undefined> {
    try {
      const response = await api.get(API_ROUTES.SHIPMENTS.BY_ID(id));
      return response.data;
    } catch (error) {
      logger.error("Error fetching shipment by ID:", error);
      return this.shipments.find((shipment) => shipment.id === id);
    }
  }

  static async getShipmentsByAssignmentId(
    assignmentId: string,
  ): Promise<Shipment[] | undefined> {
    try {
      const params = {
        [`assignment_id:eq`]: `${assignmentId}`,
      };
      const response = await api.get(API_ROUTES.SHIPMENTS.BASE, { params });
      return response.data;
    } catch (error) {
      logger.error("Error fetching shipments by assignment ID:", error);
      return this.shipments.filter(
        (shipment) => shipment.assignment_id === assignmentId,
      );
    }
  }

  static async createShipment(
    shipmentData: Shipment,
  ): Promise<Shipment | undefined> {
    try {
      const response = await api.post(API_ROUTES.SHIPMENTS.BASE, shipmentData);
      const created: Shipment = response.data;
      this.shipments = [created, ...this.shipments];
      return created;
    } catch (error) {
      logger.error("Error creating shipment:", error);
      return undefined;
    }
  }

  static async editShipment(
    id: string,
    shipmentData: Partial<Shipment>,
  ): Promise<Shipment | undefined> {
    try {
      const response = await api.patch(
        API_ROUTES.SHIPMENTS.BY_ID(id),
        shipmentData,
      );
      const updated: Shipment = response.data;

      this.shipments = this.shipments.map((shipment) =>
        shipment.id === id ? { ...shipment, ...updated } : shipment,
      );

      return updated;
    } catch (error) {
      logger.error("Error updating shipment:", error);
      return undefined;
    }
  }

  static async deleteShipment(id: string): Promise<Shipment | undefined> {
    try {
      const response = await api.delete(API_ROUTES.SHIPMENTS.BY_ID(id));
      return response.data;
    } catch (error) {
      logger.error("Error fetching shipment by ID:", error);
      return undefined;
    }
  }
}

export default ShipmentService;
