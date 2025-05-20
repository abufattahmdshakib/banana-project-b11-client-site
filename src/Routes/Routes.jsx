import React from 'react';

import {
  createBrowserRouter,
} from "react-router";
import Root from '../pages/Root';
import Home from '../components/Header/Home';

 export const router = createBrowserRouter([
  {
    path: "/",
   Component:Root,
   children:[
    {
        index:true,
        path:"/",
        Component:Home
        
    }
   ]
  },
]);