import { AppBar, Avatar, Link, Toolbar, Typography } from '@mui/material';
import React from 'react';

// @ts-ignore
const Appbar = ({drawerWidth}) => {
    return (
       <AppBar
        sx={{ width: `calc(100% - ${drawerWidth}px)`, ml: `${drawerWidth}px` }}
        position="static"
      >
        <Toolbar>
          <Link
            href="/"
            underline="none"
            color="inherit"
            sx={{
              flexGrow: 1,
              textDecoration: "none",
              "&:hover": { fontSize: "17px" },
            }}
          >
            My EXPENCES
          </Link>
          {/* <Button color="inherit">Ahmad</Button> */}
          <Typography mr={2} variant="body1" color="inherit">
            Ahmad
          </Typography>
          <Avatar
            alt="Remy Sharp"
            // src="https://mui.com/static/images/avatar/1.jpg"
            src=".\images\linkedin_profile.png"
          />
        </Toolbar>
      </AppBar>
    );
}

export default Appbar;
