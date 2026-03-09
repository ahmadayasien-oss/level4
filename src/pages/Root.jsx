import { Typography } from "@mui/material";
import React from "react";
import { Outlet } from "react-router-dom";

const Root = () => {
  return (
    <div>
      <Typography
        border="4px solid red  "
        // sx={{ marginTop: "40px" }}
        // sx = {{mt:"40px"}}
        // mt="40px"
        // 1 = 8px
        mt={5} // =40px 
        className="title"
        variant="h4"
      >
        Hi
      </Typography>
      <Outlet />
    </div>
  );
};

export default Root;
