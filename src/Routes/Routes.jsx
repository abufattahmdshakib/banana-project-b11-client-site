import React from 'react';

import {
    createBrowserRouter,
} from "react-router";
import Root from '../pages/Root';
import Home from '../components/Header/Home';
import NotF from '../pages/NotF/NotF';
import ExploreGardeners from '../pages/ExploreGardeners/ExploreGardeners';
import BrowseTips from '../pages/BrowseTips/BrowseTips';
import Login from '../pages/Login/Login';
import Register from '../pages/Register/Register';

export const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        children: [
            {
                index: true,
                path: "/",
                Component: Home

            },
            {
                path: "/ExploreGardeners",
                Component: ExploreGardeners
            },
            {
                path: "/BrowseTips",
                Component: BrowseTips
            },
        ]
    },
    {
        path: "/Login",
        Component: Login
    },
    {
        path: "/Register",
        Component: Register
    },
    {
        path: "*",
        element: <NotF></NotF>
    }
]);