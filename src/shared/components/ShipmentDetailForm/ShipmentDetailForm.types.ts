import type dayjs from "dayjs";
import type { Shipment } from "../../../services";

export interface ShipmentDetailFormData {
  clientName: string;
  label: string;
  status: string;
  assignmentId: string;
  warehouseId: string;
  arrivalDate: dayjs.Dayjs | null;
  deliveryByDate: dayjs.Dayjs | null;
  lat: number;
  lng: number;
}

export interface FieldConfig {
  clientName?: boolean;
  label?: boolean;
  status?: boolean;
  assignmentId?: boolean;
  warehouseId?: boolean;
  arrivalDate?: boolean;
  deliveryByDate?: boolean;
  lat?: boolean;
  lng?: boolean;
  location?: boolean;
}

export interface ShipmentDetailFormProps {
  onSubmit: (data: ShipmentDetailFormData) => void;
  shipment?: Shipment;
  requiredFields?: FieldConfig;
  disabledFields?: FieldConfig;
}
