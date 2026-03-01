import React from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Button } from "@mui/material";
import { ShipmentService } from "../../services";
import { SidebarLayout, MainLayout } from "../../layouts";
import { ShipmentsSidebar, ShipmentDetailForm } from "../../shared/components";
import "./ShipmentsPage.scss";

const CreateShipmentPage: React.FC = () => {
  const navigate = useNavigate();
  const shipments = ShipmentService.getAllShipments();

  const handleFormSubmit = (data: any) => {
    console.log("Creating new shipment:", data);
    // navigate(`/shipment/${newShipmentId}`);
  };

  const handleCancel = () => {
    navigate("/shipment");
  };

  return (
    <MainLayout
      sidebarWidth={350}
      sidebar={
        <SidebarLayout
          title="Shipments"
          subtitle={`${shipments.length} total shipments`}
        >
          <ShipmentsSidebar shipments={shipments} />
        </SidebarLayout>
      }
    >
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
            lng: true
          }}
        />
      </Box>
    </MainLayout>
  );
};

export default CreateShipmentPage;
