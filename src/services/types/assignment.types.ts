export interface Assignment {
  id: string;
  label: string;
  status: string;
  clients: string[];
  shipment_count: number;
}

export interface AssignmentData {
  assignments: Assignment[];
}
