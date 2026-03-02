import React, { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemButton,
  Chip,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
} from "@mui/material";
import { useAssignments } from "../../../hooks/useAssignments";
import type { Assignment } from "../../../services/types/assignment.types";
import "./AssignmentsSidebar.scss";
import { useStatuses } from "../../../hooks/useShipments";
import { ShipmentStatus } from "../../../services";

const AssignmentsSidebar: React.FC = () => {
  const navigate = useNavigate();
  const { assignments } = useAssignments();
  const { statuses } = useStatuses();

  const filterShipmentsByStatus = (status: ShipmentStatus): Assignment[] => {
      return assignments?.filter((shipment) => shipment.status === status);
    };

  const assignmentsByStatus = {
     OPEN: filterShipmentsByStatus(ShipmentStatus.OPEN),
     IN_TRANSIT: filterShipmentsByStatus(ShipmentStatus.IN_TRANSIT),
     DELIVERED: filterShipmentsByStatus(ShipmentStatus.DELIVERED),
   };

  const handleAssignmentClick = (assignmentId: string) => {
    navigate(`/assignment/${assignmentId}`);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "DELIVERED":
      case "COMPLETED":
        return "success";
      case "IN_PROGRESS":
        return "primary";
      case "OPEN":
      case "PENDING":
        return "warning";
      default:
        return "default";
    }
  };

  return (
    <Box className="assignments-sidebar__container">
      {statuses?.map((status) => (
        <Accordion key={status.id} defaultExpanded disableGutters elevation={0}>
          <AccordionSummary className="assignments-sidebar__accordion">
            <Box className="assignments-sidebar__status-header">
              <Typography variant="subtitle1" fontWeight="medium">
                {status.id}
              </Typography>
              <Chip
                label={assignmentsByStatus[status.id as ShipmentStatus]?.length}
                color={getStatusColor(status.id)}
                size="small"
              />
            </Box>
          </AccordionSummary>
          <AccordionDetails className="assignments-sidebar__accordion-details">
            <List className="assignments-sidebar__list">
              {assignmentsByStatus[status.id as ShipmentStatus]?.map((assignment, index) => (
                <React.Fragment key={assignment.id}>
                  <ListItem disablePadding>
                    <ListItemButton
                      onClick={() =>
                        assignment.id && handleAssignmentClick(assignment.id)
                      }
                      className="assignments-sidebar__list-item-button"
                    >
                      <Box
                        component="span"
                        className="assignments-sidebar__secondary-container"
                      >
                        <Typography
                          variant="body2"
                          className="assignments-sidebar__client-text"
                        >
                          {assignment.label}
                        </Typography>
                      </Box>
                    </ListItemButton>
                  </ListItem>
                  {index < assignmentsByStatus[status.id as ShipmentStatus]?.length - 1 && (
                    <Divider
                      variant="inset"
                      component="li"
                      className="assignments-sidebar__divider"
                    />
                  )}
                </React.Fragment>
              ))}
            </List>
          </AccordionDetails>
        </Accordion>
      ))}
    </Box>
  );
};

export default AssignmentsSidebar;
