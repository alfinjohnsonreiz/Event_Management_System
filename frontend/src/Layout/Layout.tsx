import { Box } from "@mui/material";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <>
      <Box
      sx={{
        height: "100vh", // Full viewport height
        display: "flex",
        flexDirection: "column",
        // backgroundImage:
        //   'url("https://thumbs.dreamstime.com/b/abstract-green-wave-design-bright-bokeh-background-website-banner-abstract-green-wave-design-bright-bokeh-background-website-366428060.jpg")',
        // backgroundSize: "cover",
        // backgroundRepeat: "no-repeat",
        // backgroundPosition: "center",
      }}
    >
      {/* Navbar (fixed height) */}
      <Box sx={{ height: "84px" }}>
         <Navbar />
      </Box>

      {/* Page Content fills remaining space */}
      <Box sx={{ flex: 1, display: "flex",
         }}>
        <Outlet />
      </Box>
    </Box>
    </>
  );
};

export default Layout;
