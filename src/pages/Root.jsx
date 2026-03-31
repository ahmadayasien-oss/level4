// @ts-nocheck
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import { Typography, Link, Avatar, Drawer, Divider } from "@mui/material";
import { Outlet } from "react-router-dom";
import Appbar from "MUI.componants/Appbar";
import Drawerr from "MUI.componants/Drawerr";

// import Button from "@mui/material/Button";
// import IconButton from "@mui/material/IconButton";
// import MenuIcon from "@mui/icons-material/Menu";
const drawerWidth = 240;

export default function Root () {
  return (
    <div>
      {/* <Box sx={{ flexGrow: 1 }}> */}
      <Appbar drawerWidth={drawerWidth}/>
    <Drawerr drawerWidth={drawerWidth}/>
      {/* </Box> */}
      <Box component="main"
       sx={{ml:`${drawerWidth}px`,
    display:"flex",
    justifyContent:"center",
  mt:"65px",
}} 
    >
      <Outlet />
      </Box>
    </div>
  );
};


