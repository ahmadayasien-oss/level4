import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import { Typography, Link, Avatar } from "@mui/material";
import { Outlet } from "react-router-dom";
// import Button from "@mui/material/Button";
// import IconButton from "@mui/material/IconButton";
// import MenuIcon from "@mui/icons-material/Menu";
const Root = () => {
  return (
    <div>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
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
            <Typography mr={2}  variant="body1" color="inherit">Ahmad</Typography>
            <Avatar
              alt="Remy Sharp"
              // src="https://mui.com/static/images/avatar/1.jpg"
                            src=".\images\linkedin_profile.png"

            />
          </Toolbar>
        </AppBar>
      </Box>
      <Outlet/>
    </div>
  );
};

export default Root;
