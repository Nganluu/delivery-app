export const ShipmentStatus = {
  OPEN: "OPEN",
  IN_TRANSIT: "IN_TRANSIT",
  DELIVERED: "DELIVERED",
} as const;

export type ShipmentStatus =
  (typeof ShipmentStatus)[keyof typeof ShipmentStatus];

export interface Status {
  id: string;
}

export interface Shipment {
  id?: string;
  client_name: string;
  label: string;
  status: ShipmentStatus;
  arrival_date: string;
  delivery_by_date: string;
  eta: string;
  warehouse_id: string;
  assignment_id?: string;
  lat: number;
  lng: number;
}

export interface ShipmentData {
  shipments: Shipment[];
}

export interface ShipmentResponse {
  shipments: Shipment[];
  pages: number;
  current_page: number;
  total_items: number;
}
