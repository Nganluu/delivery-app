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
  private static statuses: Status[] = (shipmentsData as any)
    .statuses as Status[];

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

  static async getAllStatuses(): Promise<Status[]> {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return this.statuses;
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

  static createShipment(shipmentData: Omit<Shipment, "id">): Shipment {
    const newShipment: Shipment = {
      ...shipmentData,
      id: `shipment-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };

    this.shipments.push(newShipment);
    return newShipment;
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
