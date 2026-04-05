import React from 'react';
import './home.css'
import { Box, IconButton, Paper, Typography, useTheme } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
const Home = () => {
 const themee = useTheme();

    return (
       <Box>
        <Paper sx={{
            position:"relative",
            width:"350px",
            display:"flex",
            justifyContent:"space-between",
            mt:"22px",
            pt:"28px",
            pb:"10px"
        }}
        >
            <Typography variant='h6' sx={{ml:"16px" , fontSize:"1.3em"}}>Gym</Typography>
             <Typography variant='h6' sx={{mr:"33px",fontWeight:500, fontSize:"1.4em",opacity:"0.8"}}>100$  </Typography>
             <IconButton sx={{position:"absolute", top:"0",right:"0"}}>
                <CloseIcon fontSize='20px'/>
             </IconButton>

        </Paper>
        <Typography color={themee.palette.
// @ts-ignore
        favColor.main} mt={15}>hani</Typography>
  
       </Box>
    );
}

export default Home;
