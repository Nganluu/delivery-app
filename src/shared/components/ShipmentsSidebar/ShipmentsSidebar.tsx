import React, { useState, useEffect } from "react";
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
import type { Shipment } from "../../../services/types/shipment.types";
import { ShipmentStatus } from "../../../services";
import { ShipmentHelpers } from "../../utils";
import ShipmentSearch from "../ShipmentSearch";
import "./ShipmentsSidebar.scss";

interface ShipmentsSidebarProps {
  shipments: Shipment[];
}

const ShipmentsSidebar: React.FC<ShipmentsSidebarProps> = ({ shipments }) => {
  const navigate = useNavigate();
  const [filteredShipments, setFilteredShipments] = useState<Shipment[]>(shipments);

  const handleSearchResults = (searchResults: Shipment[]) => {
    setFilteredShipments(searchResults);
  };

  useEffect(() => {
    setFilteredShipments(shipments);
  }, [shipments]);

  const shipmentsByStatus = {
    OPEN: filteredShipments.filter((s) => s.status === ShipmentStatus.OPEN),
    IN_TRANSIT: filteredShipments.filter((s) => s.status === ShipmentStatus.IN_TRANSIT),
    DELIVERED: filteredShipments.filter((s) => s.status === ShipmentStatus.DELIVERED),
  };

  const handleShipmentClick = (shipmentId: string) => {
    navigate(`/shipment/${shipmentId}`);
  };

  const getStatusColor = (status: Shipment["status"]) => {
    switch (status) {
      case ShipmentStatus.DELIVERED:
        return "success";
      case ShipmentStatus.IN_TRANSIT:
        return "primary";
      case ShipmentStatus.OPEN:
        return "warning";
      default:
        return "default";
    }
  };

  return (
    <Box className="shipments-sidebar__container">
      <Box className="shipments-sidebar__search-container">
        <ShipmentSearch
          shipments={shipments}
          onSearchResults={handleSearchResults}
          placeholder="Search shipments..."
        />
      </Box>
      {Object.entries(shipmentsByStatus).map(([status, statusShipments]) => (
        <Accordion key={status} defaultExpanded disableGutters elevation={0}>
          <AccordionSummary className="shipments-sidebar__accordion">
            <Box className="shipments-sidebar__status-header">
              <Typography variant="subtitle1" fontWeight="medium">
                {ShipmentHelpers.getStatusLabel(status as Shipment["status"])}
              </Typography>
              <Chip
                label={statusShipments.length}
                color={getStatusColor(status as Shipment["status"])}
                size="small"
              />
            </Box>
          </AccordionSummary>
          <AccordionDetails className="shipments-sidebar__accordion-details">
            <List className="shipments-sidebar__list">
              {statusShipments.map((shipment, index) => (
                <React.Fragment key={shipment.id}>
                  <ListItem disablePadding>
                    <ListItemButton
                      onClick={() => handleShipmentClick(shipment.id)}
                      className="shipments-sidebar__list-item-button"
                    >
                      <Box
                            component="span"
                            className="shipments-sidebar__secondary-container"
                          >
                            <Typography
                              variant="body2"
                              className="shipments-sidebar__client-text"
                            >
                              {shipment.label}
                            </Typography>
                            <Typography
                              variant="body2"
                              className="shipments-sidebar__client-text"
                            >
                              {shipment.client_name}
                            </Typography>
                            <Typography
                              variant="caption"
                              className="shipments-sidebar__eta-text"
                            >
                              ETA: {ShipmentHelpers.formatDate(shipment.eta)}
                            </Typography>
                          </Box>
                    </ListItemButton>
                  </ListItem>
                  {index < statusShipments.length - 1 && (
                    <Divider
                      variant="inset"
                      component="li"
                      className="shipments-sidebar__divider"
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

export default ShipmentsSidebar;
