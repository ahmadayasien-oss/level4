import React from "react";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider
} from "react-router-dom";

import Root from "./pages/Root";
import Home from "./pages/home/Home.jsx";
import Create from "./pages/create/Create.jsx";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { red ,teal } from '@mui/material/colors';


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Root />}>
     <Route index element={<Home />}/>
     <Route path="create"  element={<Create />}/>
    </Route>
  )
);

const darkTheme = createTheme({
  palette: {
    mode: 'dark',
   // @ts-ignore
   ahmad :{
    main:'#ee3521'
   }
  },
});

function App() {
return (<ThemeProvider theme={darkTheme}>
        <CssBaseline />

<RouterProvider router={router} />
</ThemeProvider>

)
}

export default App;