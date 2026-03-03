import React from "react";
import { Box, Typography } from "@mui/material";
import { ShipmentDetailForm } from "../../shared/components";
import { logger } from "../../shared/utils";
import { useShipmentById, useEditShipment } from "../../hooks/useShipments";
import { formatShipmentFormData } from "../../shared/utils/shipmentHelpers";

interface ShipmentDetailProps {
  id: string;
}

const ShipmentDetail: React.FC<ShipmentDetailProps> = ({ id }) => {
  const { shipment } = useShipmentById(id);
  const { mutate: editShipment } = useEditShipment();

  const handleFormSubmit = (data: any) => {
    logger.log("Updating shipment:", data);
    const formattedData = formatShipmentFormData(data);
    editShipment({ id, data: formattedData });
  };

  if (!shipment) {
    return (
      <Box className="shipments-page__empty-state">
        <Typography
          variant="h6"
          color="text.secondary"
          className="shipments-page__empty-text"
        >
          Choose a shipment to view detail
        </Typography>
      </Box>
    );
  }

  return (
    <Box className="shipments-page__content">
      <Typography variant="h6" gutterBottom>
        Shipment Information
      </Typography>
      <ShipmentDetailForm
        onSubmit={handleFormSubmit}
        shipment={shipment}
        disabledFields={{
          warehouseId: true,
          arrivalDate: true,
          clientName: true,
          label: true,
        }}
      />
    </Box>
  );
};

export default ShipmentDetail;
