import React from "react";
import { useForm, Controller } from "react-hook-form";
import {
  Box,
  TextField,
  Typography,
  Select,
  MenuItem,
  FormControl,
  FormHelperText,
  Grid,
  Button,
} from "@mui/material";

import { AssignmentService } from "../../../services";
import { useStatuses } from "../../../hooks/useShipments";
import type {
  AssignmentDetailFormData,
  AssignmentDetailFormProps,
} from "./AssignmentDetailForm.types";
import "./AssignmentDetailForm.scss";

const AssignmentDetailForm: React.FC<AssignmentDetailFormProps> = ({
  onSubmit,
  assignment,
  requiredFields = {},
  disabledFields = {},
}) => {
  const assignments = AssignmentService.getAllAssignments();
  const { statuses, isLoading: statusesLoading } = useStatuses();

  const getFormValues = (
    assignment?: (typeof assignments)[number],
  ): AssignmentDetailFormData | undefined => {
    if (!assignment) {
      return {
        label: "",
        status: "",
      };
    }
    return {
      label: assignment.label,
      status: assignment.status,
    };
  };

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<AssignmentDetailFormData>({
    defaultValues: getFormValues(assignment) ?? {
      label: "",
      status: "",
    },
  });

  return (
    <Box
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      className="assignment-detail-form__form"
    >
      <Grid container spacing={2} alignItems="center">
        <Grid size={{ xs: 12, md: 4 }}>
          <Typography className="assignment-detail-form__typography">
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
            className="assignment-detail-form__text-field"
          />
        </Grid>
      </Grid>

      <Grid
        container
        spacing={2}
        alignItems="center"
        className="assignment-detail-form__grid-container"
      >
        <Grid size={{ xs: 12, md: 4 }}>
          <Typography className="assignment-detail-form__typography">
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
                className="assignment-detail-form__form-control"
              >
                <Select
                  {...field}
                  disabled={disabledFields.status || statusesLoading}
                  className="assignment-detail-form__select"
                >
                  {statusesLoading ? (
                    <MenuItem disabled>Loading statuses...</MenuItem>
                  ) : (
                    statuses.map((status) => (
                      <MenuItem
                        key={status.id}
                        value={status.id}
                        className="assignment-detail-form__menu-item"
                      >
                        {status.id}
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
        className="assignment-detail-form__grid-container"
      ></Grid>

      <Box mt={2} display="flex" justifyContent="flex-end">
        <Button type="submit" variant="contained" color="primary" size="small">
          Save
        </Button>
      </Box>
    </Box>
  );
};

export default AssignmentDetailForm;
