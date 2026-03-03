import React from "react";
import { Box, Typography, Chip, Divider } from "@mui/material";
import type { Shipment } from "../../services/types/shipment.types";

interface ShipmentInformationProps {
  shipment?: Shipment | null;
}

const ShipmentInformation: React.FC<ShipmentInformationProps> = ({
  shipment,
}) => {
  if (!shipment) {
    return (
      <Box sx={{ p: 4, textAlign: "left" }}>
        <Typography variant="h6" gutterBottom>
          Shipment Detail
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Choose a shipment to view more
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 4, textAlign: "left" }}>
      <Typography variant="h6" gutterBottom>
        Shipment Detail
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <Typography variant="subtitle1" gutterBottom>
        {shipment.label}
      </Typography>
      <Chip
        label={shipment.status}
        size="small"
        color="primary"
        sx={{ mb: 2 }}
      />
      <Typography variant="body2" gutterBottom>
        <strong>Client name:</strong> {shipment.client_name}
      </Typography>
      <Typography variant="body2" gutterBottom>
        <strong>Assignment ID:</strong> {shipment.assignment_id ?? "N/A"}
      </Typography>
      <Typography variant="body2" gutterBottom>
        <strong>Warehouse ID:</strong> {shipment.warehouse_id}
      </Typography>
      <Typography variant="body2" gutterBottom>
        <strong>Arrival date:</strong> {shipment.arrival_date}
      </Typography>
      <Typography variant="body2" gutterBottom>
        <strong>Delivery by date:</strong> {shipment.delivery_by_date}
      </Typography>
    </Box>
  );
};

export default ShipmentInformation;
