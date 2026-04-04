import { Button, Divider, Drawer , List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, useTheme } from '@mui/material';
import React from 'react';
import InboxIcon from '@mui/icons-material/Inbox';
import HomeIcon from '@mui/icons-material/Home';
import CreateIcon from '@mui/icons-material/Create';
import Person3Icon from '@mui/icons-material/Person3';
import DisplaySettingsIcon from '@mui/icons-material/DisplaySettings';
import LogoutIcon from '@mui/icons-material/Logout';
import {  useNavigate } from 'react-router-dom';
export default function Drawerr ({drawerWidth , setmyMode}) {
  let navigate = useNavigate();
  const theme = useTheme();
    return (
         <Drawer

        sx={{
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
        <Button  onClick={() => {
          setmyMode(theme.palette.mode === "light"?"dark":"light")
        }}
         variant='contained' color='warning'>dark</Button>
        {/* <Toolbar /> */}
        <Divider />
       
         <ListItem disablePadding>
            <ListItemButton  onClick={() => {
              navigate("/")
            }}>
              <ListItemIcon>
                <HomeIcon />
              </ListItemIcon>
              <ListItemText primary="Home" />
            </ListItemButton>
          </ListItem>
        
        <List>
          
           <ListItem disablePadding>
            <ListItemButton onClick={() => {
              navigate("/create")
            }}>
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


