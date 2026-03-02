import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "../App";
import { ShipmentsPage, CreateShipmentPage } from "../features/shipments";
import { AssignmentsPage } from "../features/assignments";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Navigate to="/shipment" replace />,
      },
      {
        path: "shipment",
        element: <ShipmentsPage />,
      },
      {
        path: "shipment/create",
        element: <CreateShipmentPage />,
      },
      {
        path: "shipment/:id",
        element: <ShipmentsPage />,
      },
      {
        path: "assignment",
        element: <AssignmentsPage />,
      },
    ],
  },
]);

export default router;
