import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Box, Typography, Button, CircularProgress } from "@mui/material";
import { ShipmentsLayout } from "../../layouts";
import { ShipmentDetailForm } from "../../shared/components";
import "./ShipmentsPage.scss";
import { logger } from "../../shared/utils";
import { useShipmentById } from "../../hooks/useShipments";

const ShipmentsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { shipment, isLoading } = useShipmentById(id);

  const handleFormSubmit = (data: any) => {
    logger.log("Updating shipment:", data);
  };

  const handleCreateShipment = () => {
    navigate("/shipment/create");
  };

  const handleDeleteShipment = () => {};

  if (isLoading) return <CircularProgress size={20} className="shipments-page__loading-icon" />;

  if (id && !shipment) {
    return (
      <ShipmentsLayout>
        <Box className="shipments-page__not-found">
          <Typography
            variant="h6"
            gutterBottom
            className="shipments-page__not-found-title"
          >
            Shipment Not Found
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            className="shipments-page__not-found-text"
          >
            The shipment with ID {id} was not found.
          </Typography>
          <Link to="/shipment" className="shipments-page__back-link">
            Back
          </Link>
        </Box>
      </ShipmentsLayout>
    );
  }

  return (
    <ShipmentsLayout>
      <Box className="shipments-page__button-bar">
        <Button variant="outlined" onClick={handleCreateShipment} size="small">
          Create New Shipment
        </Button>
        {shipment && (
          <Button
            variant="outlined"
            color="error"
            onClick={handleDeleteShipment}
            size="small"
          >
            Delete Shipment
          </Button>
        )}
      </Box>
      {shipment ? (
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
      ) : (
        <Box className="shipments-page__empty-state">
          <Typography
            variant="h6"
            color="text.secondary"
            className="shipments-page__empty-text"
          >
            Choose a shipment to view detail
          </Typography>
        </Box>
      )}
    </ShipmentsLayout>
  );
};

export default ShipmentsPage;
