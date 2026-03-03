import { createBrowserRouter, Navigate } from "react-router-dom";

import App from "../App";
import { AssignmentsPage } from "../features/assignments";
import CreateAssignmentPage from "../features/assignments/CreateAssignmentPage";
import { CreateShipmentPage, ShipmentsPage } from "../features/shipments";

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
      {
        path: "assignment/create",
        element: <CreateAssignmentPage />,
      },
      {
        path: "assignment/:id",
        element: <AssignmentsPage />,
      },
    ],
  },
]);

export default router;
