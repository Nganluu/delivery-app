import { Box, Button, CircularProgress, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { MainLayout, SidebarLayout } from "../../layouts";
import {
  useAssignmentById,
  useDeleteAssignment,
} from "../../hooks/useAssignments";
import { useShipmentsByAssignmentId } from "../../hooks/useShipments";
import type { Shipment } from "../../services";
import {
  AssignmentShipmentsMap,
  AssignmentsSidebar,
  ConfirmationModal,
} from "../../shared/components";
import AssignmentDetail from "./AssignmentDetailPage";
import ShipmentInformation from "./ShipmentInformation";
import { logger } from "../../shared/utils";

const AssignmentsPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { assignment, isLoading: isAssignmentLoading } = useAssignmentById(id);
  const { shipments, isLoading: isShipmentsLoading } =
    useShipmentsByAssignmentId(id ?? "");
  const [activeShipment, setActiveShipment] = useState<Shipment | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const { mutateAsync: deleteAssignment, isPending: isDeleting } =
    useDeleteAssignment();

  const isLoading = isAssignmentLoading || isShipmentsLoading;

  useEffect(() => {
    if (shipments.length > 0) {
      setActiveShipment(shipments[0]);
    }
  }, [shipments]);

  const handleConfirmDelete = async () => {
    if (!id) return;
    try {
      await deleteAssignment(id);
      setIsDeleteModalOpen(false);
      navigate("/assignment");
    } catch (e) {
      logger.error("Failed to delete assignment", e);
    }
  };

  const mainContent = () => {
    if (isLoading) {
      return (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <CircularProgress size={24} />
        </Box>
      );
    }

    if (id && assignment) {
      return (
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            gap: 2,
            p: 2,
            height: "100%",
          }}
        >
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
                gap: 1,
                mb: 2,
              }}
            >
              <Button
                variant="outlined"
                size="small"
                onClick={() => navigate("/assignment/create")}
              >
                Create Assignment
              </Button>
              {shipments.length === 0 && (
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  onClick={() => setIsDeleteModalOpen(true)}
                >
                  Delete Assignment
                </Button>
              )}
            </Box>

            <AssignmentDetail
              assignment={assignment}
              shipments={shipments}
              setActiveShipment={setActiveShipment}
              activeShipment={activeShipment}
            />
          </Box>

          {shipments.length > 0 && (
            <Box
              sx={{
                flex: 1,
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                gap: 2,
              }}
            >
              <ShipmentInformation shipment={activeShipment} />
              <AssignmentShipmentsMap
                shipments={shipments}
                activeShipment={activeShipment}
              />
            </Box>
          )}
        </Box>
      );
    }

    if (!id || !assignment) {
      return (
        <Box sx={{ p: 4 }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 1,
              mb: 2,
            }}
          >
            <Button
              variant="outlined"
              size="small"
              onClick={() => navigate("/assignment/create")}
            >
              Create Assignment
            </Button>
          </Box>
          <Typography variant="h6" gutterBottom>
            Assignments List
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Choose an assignment from the sidebar to view detail
          </Typography>
        </Box>
      );
    }
  };

  return (
    <MainLayout
      sidebar={
        <SidebarLayout title="Assignments" subtitle="Assignments list">
          <AssignmentsSidebar />
        </SidebarLayout>
      }
    >
      {mainContent()}

      <ConfirmationModal
        open={isDeleteModalOpen}
        title="Delete assignment"
        content="Are you sure you want to delete this assignment? This action cannot be undone."
        confirmText="Delete"
        confirmColor="error"
        loading={isDeleting}
        onClose={() => setIsDeleteModalOpen(false)}
        onCancel={() => setIsDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
      />
    </MainLayout>
  );
};
export default AssignmentsPage;
