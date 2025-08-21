import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Button,
  Menu,
  MenuItem,
  Box,
} from "@mui/material";

import HomeIcon from "@mui/icons-material/Home";
import AccountCircle from "@mui/icons-material/AccountCircle";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const navigate = useNavigate();
  const handleLogout = () => {
    handleMenuClose();
    localStorage.removeItem("authUser");
    navigate("/login");
  };

  return (
    <AppBar
      position="static"
      sx={{
        height:"100%",
        // border:"1px solid red",
        backgroundColor: "#7d7bd1", 
       transition: "background-color 0.3s ease",
        "&:hover": {
          backgroundColor:"#5b63b7",
          //  "hsl(180, 79.90%, 37.10%)", 
        },
        "&:active": {
          backgroundColor: "#23b1b9", // slightly darker
        },
        display:"flex",
         justifyContent:"center"
      }}
    >
      <Toolbar sx={{
        // border:"1px solid"
        }}>
        {/* Home icon button */}
        <IconButton
          size="large"
          edge="start"
          color="inherit"
          aria-label="home"
          sx={{ mr: 2 }}
          href="/dashboard"
        >
          <HomeIcon />
        </IconButton>

        {/* Title */}
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          EventEase
        </Typography>
        <Button onClick={() => navigate("/barchart")} color="inherit">
          Barchart
        </Button>

        {/* Profile dropdown */}
        <Box>
          <Button
            color="inherit"
            startIcon={<AccountCircle />}
            onClick={handleMenuOpen}
          >
            Profile
          </Button>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
          >
            <MenuItem onClick={handleMenuClose}>My Profile</MenuItem>
            <MenuItem onClick={handleLogout}>Logout</MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
