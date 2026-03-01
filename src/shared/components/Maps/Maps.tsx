import React, { useState, useCallback, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { Box } from "@mui/material";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

interface MapsProps {
  lat: number;
  lng: number;
  zoom?: number;
  height?: string | number;
  width?: string | number;
  markerTitle?: string;
  popupContent?: string;
  draggable?: boolean;
  onDragEnd?: (lat: number, lng: number) => void;
}

const MapUpdater: React.FC<{ center: [number, number] }> = ({ center }) => {
  const map = useMap();

  useEffect(() => {
    map.setView(center);
  }, [map, center]);

  return null;
};

const Maps: React.FC<MapsProps> = ({
  lat,
  lng,
  zoom = 13,
  height = 400,
  width = "100%",
  markerTitle,
  popupContent,
  draggable = false,
  onDragEnd,
}) => {
  const [position, setPosition] = useState<[number, number]>([lat, lng]);

  const handleDragEnd = useCallback(
    (e: L.DragEndEvent) => {
      const { lat, lng } = e.target.getLatLng();
      setPosition([lat, lng]);
      if (onDragEnd) {
        onDragEnd(lat, lng);
      }
    },
    [onDragEnd],
  );

  useEffect(() => {
    setPosition([lat, lng]);
  }, [lat, lng]);

  return (
    <Box
      sx={{
        height,
        width,
        "& .leaflet-container": {
          height: "100%",
          width: "100%",
          borderRadius: 2,
        },
      }}
    >
      <MapContainer
        center={position}
        zoom={zoom}
        style={{ height: "100%", width: "100%" }}
      >
        <MapUpdater center={position} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker
          position={position}
          title={markerTitle}
          draggable={draggable}
          eventHandlers={{
            dragend: handleDragEnd,
          }}
        >
          {popupContent && <Popup>{popupContent}</Popup>}
        </Marker>
      </MapContainer>
    </Box>
  );
};

export default Maps;
