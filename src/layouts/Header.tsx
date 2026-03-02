import React from "react";
import { Link } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";

const Header: React.FC = () => {
  return (
    <AppBar
      position="static"
      elevation={1}
      sx={{
        backgroundColor: "#f8f9fa",
        color: "#343a40",
        borderBottom: "1px solid #dee2e6",
      }}
    >
      <Toolbar sx={{ px: 2, justifyContent: "space-between" }}>
        <Typography
          variant="h5"
          component="h1"
          sx={{
            fontWeight: "bold",
            color: "#343a40",
          }}
        >
          Delivery App
        </Typography>

        <Box>
          <Button
            component={Link}
            to="/shipment"
            sx={{
              color: "#007bff",
              textDecoration: "none",
              fontWeight: 500,
              fontSize: "16px",
              textTransform: "none",
            }}
          >
            Shipments
          </Button>
          <Button
            component={Link}
            to="/assignment"
            sx={{
              color: "#007bff",
              textDecoration: "none",
              fontWeight: 500,
              fontSize: "16px",
              textTransform: "none",
            }}
          >
            Assignments
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
