// @ts-nocheck
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import { Typography, Link, Avatar, Drawer, Divider } from "@mui/material";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import React, { useState } from "react";

import { Outlet } from "react-router-dom";
import Appbar from "MUI.componants/Appbar";
import Drawerr from "MUI.componants/Drawerr";
import { teal , cyan ,deepPurple} from "@mui/material/colors";
// import Button from "@mui/material/Button";
// import IconButton from "@mui/material/IconButton";
// import MenuIcon from "@mui/icons-material/Menu";
const drawerWidth = 240;

export default function Root () {
   const [mode, setmyMode] = useState(
    localStorage.getItem("currentMode") === null
? "light"
: localStorage.getItem("currentMode") === "light"
? "light"
: "dark"
);
   const darkTheme = createTheme({
    palette: {
      mode,
      ...(mode === "light"
        ? {
            // palette values for Light mode
            malak: {
              main: "#647488",
            },
            favColor:{
             main:deepPurple[700]
            },
          }
        : {
            // palette values for dark mode
            malak: {
              main: teal[500],
            },
             favColor:{
             main:cyan[700]
            },
          }),
    },
  });

  
  return (
     <ThemeProvider theme={darkTheme}>
            <CssBaseline />
      
    <div>
      {/* <Box sx={{ flexGrow: 1 }}> */}
      <Appbar drawerWidth={drawerWidth}/>
    <Drawerr drawerWidth={drawerWidth} setmyMode={setmyMode}/>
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
    </ThemeProvider>
  );
};


