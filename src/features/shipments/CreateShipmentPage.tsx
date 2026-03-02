import React from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Button } from "@mui/material";
import { ShipmentsLayout } from "../../layouts";
import { ConfirmationModal, ShipmentDetailForm } from "../../shared/components";
import "./ShipmentsPage.scss";
import { useCreateShipment } from "../../hooks/useShipments";
import type { ShipmentDetailFormData } from "../../shared/components/ShipmentDetailForm/ShipmentDetailForm.types";
import type { Shipment, ShipmentStatus } from "../../services";

const CreateShipmentPage: React.FC = () => {
  const navigate = useNavigate();
  const [isErrorModalOpen, setIsErrorModalOpen] = React.useState(false);
  const { mutate: createShipment } = useCreateShipment();

  const handleFormSubmit = (data: ShipmentDetailFormData) => {
    const formattedData = formatFormData(data);
    createShipment(formattedData, {
      onSuccess: (created) => {
        navigate(`/shipment/${created.id}`);
      },
      onError: (error) => {
        setIsErrorModalOpen(true);
      },
    });
  };

  const formatFormData = (data: ShipmentDetailFormData): Shipment => {
    return {
      label: data.label,
      lat: data.lat,
      lng: data.lng,
      assignment_id: data.assignmentId,
      client_name: data.clientName,
      arrival_date: data.arrivalDate
        ? data.arrivalDate.toISOString()
        : new Date().toISOString(),
      delivery_by_date: data.deliveryByDate
        ? data.deliveryByDate.toISOString()
        : new Date().toISOString(),
      warehouse_id: data.warehouseId,
      eta: new Date().toISOString(),
      status: data.status as ShipmentStatus,
    };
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
      <ConfirmationModal
        open={isErrorModalOpen}
        title="Error"
        content="There are something wrong. Please try later."
        confirmText="OK"
        confirmColor="primary"
        onClose={() => setIsErrorModalOpen(false)}
        onCancel={() => setIsErrorModalOpen(false)}
        onConfirm={() => setIsErrorModalOpen(false)}
      />
    </ShipmentsLayout>
  );
};

export default CreateShipmentPage;
