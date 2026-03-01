import type { Shipment, Status } from "./types/shipment.types";
import shipmentsData from "./mock-data/shipments.json";

export class ShipmentService {
  private static shipments: Shipment[] = shipmentsData.shipments as Shipment[];
  private static statuses: Status[] = (shipmentsData as any).statuses as Status[];

  static getAllShipments(): Shipment[] {
    return this.shipments;
  }

  static async getAllStatuses(): Promise<Status[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return this.statuses;
  }

  static getShipmentById(id: string): Shipment | undefined {
    return this.shipments.find((shipment) => shipment.id === id);
  }

  static async searchShipmentsByKeyword(keyword: string): Promise<Shipment[]> {
    await new Promise(resolve => setTimeout(resolve, 200));
    
    if (!keyword.trim()) {
      return this.shipments;
    }
    
    const searchTerm = keyword.toLowerCase();
    return this.shipments.filter((shipment) => 
      shipment.label.toLowerCase().includes(searchTerm) ||
      shipment.client_name.toLowerCase().includes(searchTerm)
    );
  }

  static createShipment(shipmentData: Omit<Shipment, 'id'>): Shipment {
    const newShipment: Shipment = {
      ...shipmentData,
      id: `shipment-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    };
    
    this.shipments.push(newShipment);
    return newShipment;
  }

  static deleteShipment(id: string): boolean {
    const initialLength = this.shipments.length;
    this.shipments = this.shipments.filter(shipment => shipment.id !== id);
    return this.shipments.length < initialLength;
  }
}

export default ShipmentService;
