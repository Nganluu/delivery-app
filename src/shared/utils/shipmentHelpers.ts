import {
  ShipmentStatus,
  type Shipment,
} from "../../services/types/shipment.types";

export class ShipmentHelpers {
  static getStatusColor(status: Shipment["status"]): string {
    switch (status) {
      case ShipmentStatus.DELIVERED:
        return "#28a745";
      case ShipmentStatus.IN_TRANSIT:
        return "#007bff";
      case ShipmentStatus.OPEN:
        return "#ffc107";
      default:
        return "#6c757d";
    }
  }

  static getStatusLabel(status: ShipmentStatus): string {
    switch (status) {
      case ShipmentStatus.IN_TRANSIT:
        return "In Transit";
      case ShipmentStatus.DELIVERED:
        return "Delivered";
      case ShipmentStatus.OPEN:
        return "Open";
      default:
        return status;
    }
  }

  static formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }
}

export default ShipmentHelpers;
