import { Box, Button, CircularProgress, Typography } from "@mui/material";
import React, { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import { ShipmentsLayout } from "../../layouts";
import { ConfirmationModal } from "../../shared/components";
import "./ShipmentsPage.scss";
import {
  useDeleteShipmentById,
  useShipmentById,
} from "../../hooks/useShipments";
import ShipmentDetail from "./ShipmentDetail";

const ShipmentsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isErrorModalOpen, setIsErrorModalOpen] = useState(false);

  const { shipment, isLoading } = useShipmentById(id);

  const { mutate: deleteShipment, isPending: isDeleting } =
    useDeleteShipmentById();

  const handleCreateShipment = () => {
    navigate("/shipment/create");
  };

  const handleDeleteShipment = () => {
    setIsDeleteModalOpen(true);
  };

  const handleCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
  };

  const handleConfirmDelete = () => {
    if (!id) return;

    deleteShipment(id, {
      onSettled: () => {
        setIsDeleteModalOpen(false);
      },
      onSuccess: () => {
        navigate("/shipment");
      },
      onError: () => {
        setIsErrorModalOpen(true);
      },
    });
  };

  if (isLoading)
    return (
      <CircularProgress size={20} className="shipments-page__loading-icon" />
    );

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
      <ConfirmationModal
        open={isDeleteModalOpen}
        title="Delete Shipment"
        content="Are you sure you want to delete this shipment?"
        confirmText="Delete"
        confirmColor="error"
        onClose={handleCloseDeleteModal}
        onCancel={handleCloseDeleteModal}
        onConfirm={handleConfirmDelete}
        loading={isDeleting}
      />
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
      {id ? (
        <ShipmentDetail id={id} />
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
