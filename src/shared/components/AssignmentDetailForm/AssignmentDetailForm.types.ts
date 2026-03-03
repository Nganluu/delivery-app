export interface AssignmentDetailFormData {
  label: string;
  status: string;
}

export interface FieldConfig {
  label?: boolean;
  status?: boolean;
}

export interface AssignmentDetailFormProps {
  onSubmit: (data: AssignmentDetailFormData) => void;
  assignment?: import("../../../services/types/assignment.types").Assignment;
  requiredFields?: FieldConfig;
  disabledFields?: FieldConfig;
}
