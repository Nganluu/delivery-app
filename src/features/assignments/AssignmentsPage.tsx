import { Box, CircularProgress, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { MainLayout, SidebarLayout } from "../../layouts";
import { useAssignmentById } from "../../hooks/useAssignments";
import { useShipmentsByAssignmentId } from "../../hooks/useShipments";
import type { Shipment } from "../../services";
import { AssignmentShipmentsMap, AssignmentsSidebar } from "../../shared/components";
import AssignmentDetail from "./AssignmentDetailPage";
import ShipmentInformation from "./ShipmentInformation";

const AssignmentsPage = () => {
  const { id } = useParams<{ id: string }>();
  const { assignment, isLoading: isAssignmentLoading } = useAssignmentById(id);
  const { shipments, isLoading: isShipmentsLoading } =
    useShipmentsByAssignmentId(id ?? "");
  const [activeShipment, setActiveShipment] = useState<Shipment | null>(null);

  const isLoading = isAssignmentLoading || isShipmentsLoading;

  useEffect(() => {
    if (shipments.length > 0) {
      setActiveShipment(shipments[0]);
    }
  }, [shipments]);

  return (
    <MainLayout
      sidebar={
        <SidebarLayout title="Assignments" subtitle="Assignments list">
          <AssignmentsSidebar />
        </SidebarLayout>
      }
    >
      {isLoading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <CircularProgress size={24} />
        </Box>
      ) : id && assignment ? (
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
            <AssignmentDetail
              assignment={assignment}
              shipments={shipments}
              setActiveShipment={setActiveShipment}
              activeShipment={activeShipment}
            />
          </Box>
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
        </Box>
      ) : (
        <Box sx={{ p: 4 }}>
          <Typography variant="h6" gutterBottom>
            Assignments List
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Choose an assignment from the sidebar to view detail
          </Typography>
        </Box>
      )}
    </MainLayout>
  );
};
export default AssignmentsPage;
