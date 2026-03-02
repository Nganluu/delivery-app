import React from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Button } from "@mui/material";
import { ShipmentsLayout } from "../../layouts";
import { ShipmentDetailForm } from "../../shared/components";
import "./ShipmentsPage.scss";

const CreateShipmentPage: React.FC = () => {
  const navigate = useNavigate();

  const handleFormSubmit = (data: any) => {
    console.log("Creating new shipment:", data);
    // navigate(`/shipment/${newShipmentId}`);
  };

  const handleCancel = () => {
    navigate("/shipment");
  };

  return (
    <ShipmentsLayout>
      <Box className="shipments-page__button-bar">
        <Button variant="outlined" onClick={handleCancel} size="small">
          Back to Shipments
        </Button>
      </Box>
      <Box className="shipments-page__content">
        <Typography variant="h6" gutterBottom>
          Create New Shipment
        </Typography>
        <ShipmentDetailForm
          onSubmit={handleFormSubmit}
          requiredFields={{
            clientName: true,
            label: true,
            status: true,
            warehouseId: true,
            arrivalDate: true,
            deliveryByDate: true,
            lat: true,
            lng: true,
          }}
        />
      </Box>
    </ShipmentsLayout>
  );
};

export default CreateShipmentPage;
