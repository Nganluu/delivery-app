import { Box, Typography } from "@mui/material";
import type { Icon, Map as LeafletMap } from "leaflet";
import L from "leaflet";
import React, { useEffect, useMemo, useRef } from "react";
import {
  MapContainer,
  Marker,
  Polyline,
  Popup,
  TileLayer,
} from "react-leaflet";

import type { Shipment } from "../../../services/types/shipment.types";
import "leaflet/dist/leaflet.css";

interface AssignmentShipmentsMapProps {
  shipments: Shipment[];
  activeShipment: Shipment | null;
}

const AssignmentShipmentsMap: React.FC<AssignmentShipmentsMapProps> = ({
  shipments,
  activeShipment,
}) => {
  const mapRef = useRef<LeafletMap | null>(null);

  const positions = useMemo(
    () =>
      shipments
        .filter((s) => typeof s.lat === "number" && typeof s.lng === "number")
        .map((s) => [s.lat, s.lng] as [number, number]),
    [shipments],
  );

  if (positions.length === 0) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="body2" color="text.secondary">
          No location data available for shipments in this assignment.
        </Typography>
      </Box>
    );
  }

  const activeCenter: [number, number] | null =
    activeShipment &&
    typeof activeShipment.lat === "number" &&
    typeof activeShipment.lng === "number"
      ? [activeShipment.lat, activeShipment.lng]
      : null;

  const center = activeCenter ?? positions[0];

  const blueIcon: Icon = useMemo(
    () =>
      L.icon({
        iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
        iconRetinaUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
        shadowUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41],
      }),
    [],
  );

  const greyIcon: Icon = useMemo(
    () =>
      L.icon({
        iconUrl:
          "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-grey.png",
        iconRetinaUrl:
          "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-grey.png",
        shadowUrl:
          "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41],
      }),
    [],
  );

  useEffect(() => {
    if (!mapRef.current || !activeCenter) return;
    mapRef.current.setView(activeCenter, mapRef.current.getZoom());
  }, [activeCenter]);

  return (
    <Box
      sx={{
        height: 450,
        width: "100%",
        "& .leaflet-container": {
          height: "100%",
          width: "100%",
          borderRadius: 2,
        },
      }}
    >
      <MapContainer
        center={center}
        zoom={5}
        ref={mapRef as React.RefObject<LeafletMap>}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {positions.map((pos, index) => {
          const shipment = shipments[index];
          const isActive =
            activeShipment && shipment && activeShipment.id === shipment.id;
          return (
            <Marker
              key={index}
              position={pos}
              icon={isActive ? blueIcon : greyIcon}
            >
              <Popup>
                {shipment?.label} - {shipment?.client_name}
              </Popup>
            </Marker>
          );
        })}
        {positions.length > 1 && (
          <Polyline positions={positions} color="blue" />
        )}
      </MapContainer>
    </Box>
  );
};

export default AssignmentShipmentsMap;
