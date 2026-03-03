import {
  Box,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";
import React from "react";

import type { Assignment } from "../../services/types/assignment.types";
import type { Shipment } from "../../services/types/shipment.types";

interface AssignmentDetailProps {
  assignment: Assignment;
  shipments: Shipment[];
  activeShipment: Shipment | null;
  setActiveShipment: (shipment: Shipment | null) => void;
}

const AssignmentDetail: React.FC<AssignmentDetailProps> = ({
  assignment,
  shipments,
  activeShipment,
  setActiveShipment,
}) => {
  return (
    <Box sx={{ p: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h5" gutterBottom>
          Assignment Detail
        </Typography>
        <Typography variant="subtitle1" gutterBottom>
          {assignment.label}
        </Typography>
        <Chip label={assignment.status} color="primary" size="small" />
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Clients: {assignment.clients.join(", ") || "N/A"}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Shipment count: {assignment.shipment_count}
        </Typography>
      </Box>

      <Box>
        <Typography variant="h6" gutterBottom>
          Shipments in this assignment
        </Typography>
        {shipments.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            No shipments found for this assignment.
          </Typography>
        ) : (
          <List>
            {shipments.map((shipment, index) => {
              const isActive =
                activeShipment && activeShipment.id === shipment.id;

              return (
                <React.Fragment key={shipment.id}>
                  <ListItem
                    alignItems="flex-start"
                    onClick={() => setActiveShipment(shipment)}
                    sx={{
                      cursor: "pointer",
                      bgcolor: isActive ? "rgba(0, 128, 0, 0.08)" : "inherit",
                      borderRadius: 1,
                    }}
                  >
                    <ListItemText
                      primary={shipment.label}
                      secondary={
                        <>
                          <Typography
                            component="span"
                            variant="body2"
                            color="text.primary"
                          >
                            {shipment.client_name}
                          </Typography>
                          {" — "}
                          <Typography
                            component="span"
                            variant="body2"
                            color="text.secondary"
                          >
                            Status: {shipment.status}
                          </Typography>
                        </>
                      }
                    />
                  </ListItem>
                  {index < shipments.length - 1 && <Divider component="li" />}
                </React.Fragment>
              );
            })}
          </List>
        )}
      </Box>
    </Box>
  );
};

export default AssignmentDetail;
