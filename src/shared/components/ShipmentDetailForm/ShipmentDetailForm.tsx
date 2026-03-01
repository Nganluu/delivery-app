import React, { useEffect, useState, useRef } from "react";
import { useForm, Controller } from "react-hook-form";
import {
  Box,
  TextField,
  Button,
  Typography,
  Grid,
  Select,
  MenuItem,
  FormControl,
  FormHelperText,
} from "@mui/material";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";
import type { Shipment, Status } from "../../../services/types/shipment.types";
import { ShipmentStatus, ShipmentService, AssignmentService } from "../../../services";
import { Maps } from "../../components";
import "./ShipmentDetailForm.scss";
import { ShipmentHelpers } from "../../utils";

interface ShipmentDetailFormData {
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

interface FieldConfig {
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

interface ShipmentDetailFormProps {
  onSubmit: (data: ShipmentDetailFormData) => void;
  shipment?: Shipment;
  requiredFields?: FieldConfig;
  disabledFields?: FieldConfig;
}

const ShipmentDetailForm: React.FC<ShipmentDetailFormProps> = ({
  onSubmit,
  shipment,
  requiredFields = {},
  disabledFields = {},
}) => {
  const assignments = AssignmentService.getAllAssignments();
  const [assignmentSelectOpen, setAssignmentSelectOpen] = useState(false);
  const [statuses, setStatuses] = useState<Status[]>([]);
  const [statusesLoading, setStatusesLoading] = useState(true);
  const isFirstRender = useRef(true);

  const getFormValues = (shipment?: Shipment): ShipmentDetailFormData => ({
    clientName: shipment?.client_name || "",
    label: shipment?.label || "",
    status: shipment?.status || ShipmentStatus.OPEN,
    assignmentId: shipment?.assignment_id || "",
    warehouseId: shipment?.warehouse_id || "",
    arrivalDate: shipment?.arrival_date
      ? dayjs(shipment.arrival_date)
      : null,
    deliveryByDate: shipment?.delivery_by_date
      ? dayjs(shipment.delivery_by_date)
      : null,
    lat: shipment?.lat || 37.7749,
    lng: shipment?.lng || -122.4194,
  });

  const {
    register,
    handleSubmit,
    control,
    reset,
    setValue,
    watch,
    formState: { errors, isDirty },
  } = useForm<ShipmentDetailFormData>({
    defaultValues: getFormValues(shipment),
  });
  const currentLat = watch("lat");
  const currentLng = watch("lng");
  const status = watch("status");
  const arrivalDate = watch("arrivalDate");

  useEffect(() => {
    register("lat", {
      required: requiredFields.lat ? "Latitude is required" : false,
    });
    register("lng", {
      required: requiredFields.lng ? "Longitude is required" : false,
    });
  }, [register, requiredFields.lat, requiredFields.lng]);

  useEffect(() => {
    if (shipment) handleResetFormValue();
  }, [shipment, reset]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setAssignmentValueByStatus(status);
  }, [status]);

  useEffect(() => {
    const fetchStatuses = async () => {
      try {
        setStatusesLoading(true);
        const fetchedStatuses = await ShipmentService.getAllStatuses();
        setStatuses(fetchedStatuses);
      } catch (error) {
        console.error('Failed to fetch statuses:', error);
      } finally {
        setStatusesLoading(false);
      }
    };

    fetchStatuses();
  }, []);

  const handleResetFormValue = () => {
    reset(getFormValues(shipment));
    isFirstRender.current = true;
  };

  const onMapDragEnd = (lat: number, lng: number) => {
    setValue("lat", lat);
    setValue("lng", lng);
  };

  const setAssignmentValueByStatus = (status: string) => {
    if (status === ShipmentStatus.OPEN) {
      setValue("assignmentId", "");
      setAssignmentSelectOpen(false);
      return;
    }

    setAssignmentSelectOpen(true);
  };

  const validateDeliveryByDate = () => (value: dayjs.Dayjs | null) => {
    if (!value) return "Delivery by date is required";
    if (value.isBefore(dayjs())) return "Delivery by date must be in the future";
    if (value.isBefore(arrivalDate)) return "Delivery by date must be after arrival date";
    return true;
  };

  const validateAssignmentId = (value: string) => {
    if (
      status !== ShipmentStatus.OPEN &&
      (!value || value === "")
    ) {
      return "Please select an assignment";
    }
    return true;
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        className="shipment-detail-form__form"
      >
        <Grid container spacing={2} alignItems="center">
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography className="shipment-detail-form__typography">
              Client Name
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
            <TextField
              {...register("clientName", {
                required: requiredFields.clientName
                  ? "Client name is required"
                  : false,
              })}
              placeholder="Enter client name"
              fullWidth
              disabled={disabledFields.clientName}
              error={!!errors.clientName}
              helperText={errors.clientName?.message}
              className="shipment-detail-form__text-field"
            />
          </Grid>
        </Grid>

        <Grid
          container
          spacing={2}
          alignItems="center"
          className="shipment-detail-form__grid-container"
        >
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography className="shipment-detail-form__typography">
              Label
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
            <TextField
              {...register("label", {
                required: requiredFields.label ? "Label is required" : false,
              })}
              placeholder="Enter label"
              fullWidth
              disabled={disabledFields.label}
              error={!!errors.label}
              helperText={errors.label?.message}
              className="shipment-detail-form__text-field"
            />
          </Grid>
        </Grid>

        <Grid
          container
          spacing={2}
          alignItems="center"
          className="shipment-detail-form__grid-container"
        >
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography className="shipment-detail-form__typography">
              Status
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
            <Controller
              name="status"
              control={control}
              rules={{
                required: requiredFields.status ? "Status is required" : false,
              }}
              render={({ field }) => (
                <FormControl
                  fullWidth
                  error={!!errors.status}
                  className="shipment-detail-form__form-control"
                >
                  <Select
                    {...field}
                    displayEmpty
                    disabled={disabledFields.status || statusesLoading}
                    className="shipment-detail-form__select"
                  >
                    {statusesLoading ? (
                      <MenuItem disabled>
                        Loading statuses...
                      </MenuItem>
                    ) : (
                      statuses.map((status) => (
                        <MenuItem
                          key={status.id}
                          value={status.id}
                          className="shipment-detail-form__menu-item"
                        >
                          {ShipmentHelpers.getStatusLabel(status.id as ShipmentStatus)}
                        </MenuItem>
                      ))
                    )}
                  </Select>
                  {errors.status && (
                    <FormHelperText>{errors.status.message}</FormHelperText>
                  )}
                </FormControl>
              )}
            />
          </Grid>
        </Grid>

        <Grid
          container
          spacing={2}
          alignItems="center"
          className="shipment-detail-form__grid-container"
        >
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography className="shipment-detail-form__typography">
              Assignment ID
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
            <Controller
              name="assignmentId"
              control={control}
              rules={{
                required:
                  status !== ShipmentStatus.OPEN || requiredFields.assignmentId
                    ? "Assignment is required"
                    : false,
                validate: validateAssignmentId,
              }}
              render={({ field }) => (
                <FormControl
                  fullWidth
                  error={!!errors.assignmentId}
                  className="shipment-detail-form__form-control"
                >
                  <Select
                    {...field}
                    displayEmpty
                    disabled={status === ShipmentStatus.OPEN}
                    open={assignmentSelectOpen}
                    onOpen={() => setAssignmentSelectOpen(true)}
                    onClose={() => setAssignmentSelectOpen(false)}
                    className="shipment-detail-form__select"
                  >
                    {assignments.map((assignment) => (
                      <MenuItem
                        key={assignment.id}
                        value={assignment.id}
                        className="shipment-detail-form__menu-item"
                      >
                        {assignment.id}
                      </MenuItem>
                    ))}
                  </Select>
                  {errors.assignmentId && (
                    <FormHelperText>
                      {errors.assignmentId.message}
                    </FormHelperText>
                  )}
                </FormControl>
              )}
            />
          </Grid>
        </Grid>

        <Grid
          container
          spacing={2}
          alignItems="center"
          className="shipment-detail-form__grid-container"
        >
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography className="shipment-detail-form__typography">
              Warehouse ID
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
            <TextField
              {...register("warehouseId", {
                required: requiredFields.warehouseId
                  ? "Warehouse ID is required"
                  : false,
              })}
              placeholder="Warehouse ID"
              fullWidth
              disabled={disabledFields.warehouseId}
              error={!!errors.warehouseId}
              helperText={errors.warehouseId?.message}
              className="shipment-detail-form__text-field"
            />
          </Grid>
        </Grid>

        <Grid
          container
          spacing={2}
          alignItems="center"
          className="shipment-detail-form__grid-container"
        >
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography className="shipment-detail-form__typography">
              Arrival Date
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
            <Controller
              name="arrivalDate"
              control={control}
              rules={{
                required: requiredFields.arrivalDate
                  ? "Arrival date is required"
                  : false,
              }}
              render={({ field: { value, onChange } }) => (
                <DateTimePicker
                  value={value}
                  onChange={onChange}
                  disabled={disabledFields.arrivalDate}
                  className="shipment-detail-form__text-field"
                  slotProps={{
                    textField: {
                      error: !!errors.arrivalDate,
                      helperText: errors.arrivalDate?.message,
                      fullWidth: true,
                    },
                  }}
                />
              )}
            />
          </Grid>
        </Grid>

        <Grid
          container
          spacing={2}
          alignItems="center"
          className="shipment-detail-form__grid-container"
        >
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography className="shipment-detail-form__typography">
              Delivery By Date
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
            <Controller
              name="deliveryByDate"
              control={control}
              rules={{
                validate: validateDeliveryByDate(),
                required: requiredFields.deliveryByDate
                  ? "Delivery date is required"
                  : false,
              }}
              render={({ field: { value, onChange } }) => {
                return (
                  <DateTimePicker
                    value={value}
                    onChange={onChange}
                    disabled={disabledFields.deliveryByDate}
                    minDateTime={arrivalDate || undefined}
                    className="shipment-detail-form__text-field"
                    slotProps={{
                      textField: {
                        error: !!errors.deliveryByDate,
                        helperText: errors.deliveryByDate?.message,
                        fullWidth: true,
                      },
                    }}
                  />
                );
              }}
            />
          </Grid>
        </Grid>

        <Grid
          container
          spacing={2}
          alignItems="center"
          className="shipment-detail-form__grid-container"
        >
          <Grid size={{ xs: 12, md: 4 }}>
            <Typography className="shipment-detail-form__typography">
              Location
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, md: 8 }}>
            <Maps
              lat={currentLat || 37.7749}
              lng={currentLng || -122.4194}
              height={300}
              markerTitle={shipment?.label || "New Shipment"}
              popupContent={shipment 
                ? `${shipment.client_name} - ${shipment.label}` 
                : "New Shipment Location"
              }
              draggable={!disabledFields.location}
              onDragEnd={onMapDragEnd}
            />
          </Grid>
        </Grid>

        <Box
          sx={{ display: "flex", gap: 2, mt: 2, justifyContent: "flex-end" }}
        >
          {
            <Button
              variant="outlined"
              disabled={!isDirty}
              onClick={handleResetFormValue}
              className="shipment-detail-form__submit-button"
            >
              Cancel
            </Button>
          }
          <Button
            type="submit"
            variant="contained"
            disabled={!isDirty}
            className="shipment-detail-form__submit-button"
          >
            Save
          </Button>
        </Box>
      </Box>
    </LocalizationProvider>
  );
};

export default ShipmentDetailForm;
