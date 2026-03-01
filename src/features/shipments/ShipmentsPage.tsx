import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Box, Typography, Button } from "@mui/material";
import { ShipmentService } from "../../services";
import { SidebarLayout, MainLayout } from "../../layouts";
import { ShipmentsSidebar, ShipmentDetailForm } from "../../shared/components";
import "./ShipmentsPage.scss";

const ShipmentsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const shipments = ShipmentService.getAllShipments();
  const shipment = id ? ShipmentService.getShipmentById(id) : null;

  const handleFormSubmit = (data: any) => {
    console.log("Updating shipment:", data);
    // TODO: Implement update shipment logic
  };

  const handleCreateShipment = () => {
    navigate("/shipment/create");
  };

  const handleDeleteShipment = () => {
    
  };

  if (id && !shipment) {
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
      </MainLayout>
    );
  }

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
    </MainLayout>
  );
};

export default ShipmentsPage;
