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
import AuthLayout from '../pages/AuthLayout/AuthLayout';
import EventsPage from '../pages/BannerSlider/EventsPage';
import TipsPage from '../pages/BannerSlider/TipsPage ';
import CompostingPage from '../pages/BannerSlider/CompostingPage ';
import ShareGardenTip from '../components/ShareGarden/ShareGardenTip ';
import UpdateGardenTip from '../pages/BrowseTips/UpdateGardenTip';
import MyTips from '../pages/MyTips/MyTips';
import ActiveGardeners from '../pages/ActiveGardeners/ActiveGardeners';
import ViewDetails from '../pages/BrowseTips/ViewDetails';
import PrivateRoute from '../components/PrivateRoute';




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
                loader: () => fetch('http://localhost:5000/users'),
                Component: ExploreGardeners
            },
            {
                path: "/ActiveGardeners",
                // loader: () => fetch('http://localhost:5000/users'),
                Component: ActiveGardeners
            },
            {
                path: "/BrowseTips",
                loader: () => fetch('http://localhost:5000/GardenTip'),
                Component: BrowseTips,
            },
            {
                path: "/MyTips",
                Component: MyTips,
            },
            {
                path: "/events",
                Component: EventsPage
            },
            {
                path: "/tips",
                Component: TipsPage
            },
            {
                path: "/composting",
                Component: CompostingPage
            },
            {
                path: "/ShareGarden",
                Component: ShareGardenTip
            },
            {
                path: "/BrowseTips/:id",
                loader: ({ params }) => fetch(`http://localhost:5000/GardenTip/${params.id}`),
                element: (
                    <PrivateRoute>
                        <ViewDetails />
                    </PrivateRoute>
                ),
            },
            {
                path: "/UpdateGardenTip/:id",
                loader: ({ params }) => fetch(`http://localhost:5000/GardenTip/${params.id}`),
                Component: UpdateGardenTip
            }

        ]
    },
    {
        path: "/auth",
        element: <AuthLayout></AuthLayout>,
        children: [
            {
                path: "/auth/Login",
                element: <Login></Login>
            },
            {
                path: "/auth/Register",
                element: <Register></Register>
            },
        ]
    },

    {
        path: "*",
        element: <NotF></NotF>
    }
]);