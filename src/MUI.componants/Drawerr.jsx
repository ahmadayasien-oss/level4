import {
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  useTheme,
} from "@mui/material";
import React from "react";
import InboxIcon from "@mui/icons-material/Inbox";
import HomeIcon from "@mui/icons-material/Home";
import CreateIcon from "@mui/icons-material/Create";
import Person3Icon from "@mui/icons-material/Person3";
import DisplaySettingsIcon from "@mui/icons-material/DisplaySettings";
import LogoutIcon from "@mui/icons-material/Logout";
import Brightness6Icon from "@mui/icons-material/Brightness6";
import BedtimeIcon from "@mui/icons-material/Bedtime";
import { useLocation, useNavigate } from "react-router-dom";

// @ts-ignore
export default function Drawerr({ drawerWidth, setmyMode }) {
  const currentLocation = useLocation();
  let navigate = useNavigate();
  const theme = useTheme();

  return (
    <Drawer

      sx={{
        // display:{xs : " none" , sm:"block", md:"block"},
        [theme.breakpoints.down('md')]: {
      backgroundColor: theme.palette.secondary.main,
    },
        width: `${drawerWidth}px`,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: `${drawerWidth}px`,
          boxSizing: "border-box",
        },
      }}
      variant="permanent"
      anchor="left"
    >
      <List sx={{[theme.breakpoints.down('md')]: {
      backgroundColor: theme.palette.secondary.main,
    },}}>
        <ListItem
          sx={{ display: "flex", justifyContent: "center", mb: "13px" }}
          disablePadding
        >
          <IconButton
            onClick={() => {
              localStorage.setItem(
                "currentMode",
                theme.palette.mode === "light" ? "dark" : "light",
              );
              setmyMode(theme.palette.mode === "light" ? "dark" : "light");
            }}
            color="inherit"
          >
            {theme.palette.mode === "dark" ? (
              <Brightness6Icon sx={{ color: "orange" }} />
            ) : (
              <BedtimeIcon />
            )}
          </IconButton>
        </ListItem>

        <Divider />

        <ListItem sx={{bgcolor: 
// @ts-ignore
        currentLocation.pathname === "/" ? theme.palette.
// @ts-ignore
        favColor.main:null}} disablePadding>
          <ListItemButton onClick={() => navigate("/")}>
            <ListItemIcon>
              <HomeIcon />
            </ListItemIcon>
            <ListItemText primary="Home" />
          </ListItemButton>
        </ListItem>

        <ListItem  sx={{bgcolor: 
// @ts-ignore
        currentLocation.pathname === "/create" ? theme.palette.

        // @ts-ignore
        favColor.main:null}} disablePadding>
          <ListItemButton onClick={() => navigate("/create")}>
            <ListItemIcon>
              <CreateIcon />
            </ListItemIcon>
            <ListItemText primary="Create" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <Person3Icon />
            </ListItemIcon>
            <ListItemText primary="Profile" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <DisplaySettingsIcon />
            </ListItemIcon>
            <ListItemText primary="Settings" />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton>
            <ListItemIcon>
              <LogoutIcon />
            </ListItemIcon>
            <ListItemText primary="Logout" />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
}
