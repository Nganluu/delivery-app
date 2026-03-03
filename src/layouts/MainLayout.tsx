import { Box } from "@mui/material";
import React from "react";

interface MainLayoutProps {
  sidebar: React.ReactNode;
  children: React.ReactNode;
  sidebarWidth?: number;
}

const MainLayout: React.FC<MainLayoutProps> = ({
  sidebar,
  children,
  sidebarWidth = 280,
}) => {
  return (
    <Box sx={{ display: "flex", height: "100%", width: "100%" }}>
      {/* Sidebar */}
      <Box
        sx={{
          width: sidebarWidth,
          flexShrink: 0,
          borderRight: "1px solid",
          borderColor: "divider",
          backgroundColor: "background.paper",
        }}
      >
        {sidebar}
      </Box>

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          overflow: "auto",
          backgroundColor: "background.default",
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default MainLayout;
