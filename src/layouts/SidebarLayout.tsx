import React from "react";
import { Box, Typography, Divider } from "@mui/material";

interface SidebarLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
}

const SidebarLayout: React.FC<SidebarLayoutProps> = ({
  children,
  title,
  subtitle,
}) => {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Sidebar Header */}
      {(title || subtitle) && (
        <>
          <Box sx={{ p: 2 }}>
            {title && (
              <Typography
                variant="h5"
                component="h1"
                fontWeight="bold"
                gutterBottom
              >
                {title}
              </Typography>
            )}
            {subtitle && (
              <Typography variant="body2" color="text.secondary">
                {subtitle}
              </Typography>
            )}
          </Box>
          <Divider />
        </>
      )}

      {/* Sidebar Content */}
      <Box sx={{ overflow: "auto", flexGrow: 1 }}>{children}</Box>
    </Box>
  );
};

export default SidebarLayout;
