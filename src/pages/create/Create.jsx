import { Box, Button, InputAdornment, styled, TextField } from "@mui/material";
// @ts-ignore
import "./create.css";
import { purple } from "@mui/material/colors";
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import { Scale } from "@mui/icons-material";
const ColorButton = styled(Button)(({ theme }) => ({
  [theme.breakpoints.down('md')]: {
      backgroundColor: theme.palette.secondary.main,
    },
  color: theme.palette.getContrastText(purple[500]),
  // @ts-ignore
  backgroundColor: theme.palette.malak.main,
  '&:hover': {
    // @ts-ignore
    backgroundColor: theme.palette.malak.main,
    scale: "0.9"
  },
}));
const Create = () => {
  return (
    <Box sx={{width:"360px"}}
     >
      <TextField fullWidth={true}
        label="Transaction Title"
        sx={{ mt: "22px", display: "block" }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">👉</InputAdornment>
            ),
          },
        }}
        variant="filled"
      />

      <br />
      <TextField fullWidth={true}
        label="Transaction Title"
        sx={{ mt: "22px",display: "block" }}
        slotProps={{
          input: {
            startAdornment: (
              <InputAdornment position="start">ff</InputAdornment>
            ),
          },
        }}
        variant="filled"
      />
            <ColorButton sx={{mt:"20px"}}
             variant="contained">Submit<ArrowForwardIosIcon/></ColorButton>

    </Box>
  );
};

export default Create;
