import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import {
    createBrowserRouter,
    RouterProvider,
} from "react-router-dom";
import Root from './Root';
import Error from './Error/Error';
import Home from './Routes/Home/Home';
import Events from './Routes/Events/Events';
import Shop from './Routes/Shop/Shop';
import Tasks from './Routes/Tasks/Tasks';
import SignUp from './Routes/Sign Up/SignUp';
import SignIn from './Routes/Sign In/SignIn';
import Profile from './Routes/Profile/Profile';
import UpdateProfile from './Routes/Update Profile/UpdateProfile';
import DashBoard from './Routes/Dash Board/DashBoard';
import AuthProvider from './Auth Provider/AuthProvider';
import Orders from './Routes/Orders/Orders';
import PrivateRoute from './Routes/Private Route/PrivateRoute';
import ProductDetails from './Routes/Product Details/ProductDetails';
import TaskDetails from './Routes/Tasks Details/TaskDetails';

const router = createBrowserRouter([
    {
        path: "/",
        element: <Root />,
        errorElement: <Error />,
        children: [
            {
                path: '/',
                element: <Home />,
            },
            {
                path: '/events',
                element: <Events />,
            },
            {
                path: '/shop',
                element: <Shop />,
            },
            {
                path: '/tasks',
                // Tasks page is private — must be logged in
                element: <PrivateRoute><Tasks /></PrivateRoute>,
            },
            {
                path: '/sign_up',
                element: <SignUp />,
            },
            {
                path: '/sign_in',
                element: <SignIn />,
            },
            {
                path: '/profile',
                element: <PrivateRoute><Profile /></PrivateRoute>,
            },
            {
                path: '/update_profile',
                element: <PrivateRoute><UpdateProfile /></PrivateRoute>,
            },
            {
                path: '/dash_board',
                element: <PrivateRoute><DashBoard /></PrivateRoute>,
                // BUG FIX: leading slash on loader fetch path
                loader: () => fetch('/tasks.json'),
            },
            {
                path: '/orders',
                element: <PrivateRoute><Orders /></PrivateRoute>,
                // BUG FIX: leading slash on loader fetch path
                loader: () => fetch('/shops.json'),
            },
            {
                path: '/shop/:id',
                element: <PrivateRoute><ProductDetails /></PrivateRoute>,
                // BUG FIX: was '../shops.json' — wrong path
                loader: () => fetch('/shops.json'),
            },
            {
                path: '/task/:id',
                element: <PrivateRoute><TaskDetails /></PrivateRoute>,
                // BUG FIX: was '../tasks.json' — wrong path
                loader: () => fetch('/tasks.json'),
            },
            {
                // Placeholder for leader_board route linked in nav/home
                path: '/leader_board',
                element: (
                    <div className="min-h-screen flex items-center justify-center">
                        <div className="text-center text-white">
                            <h1 className="text-5xl font-bold text-cyan-400 mb-4">Leader Board</h1>
                            <p className="text-xl">Coming Soon!</p>
                        </div>
                    </div>
                ),
            },
        ]
    },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <AuthProvider>
            <RouterProvider router={router} />
        </AuthProvider>
    </React.StrictMode>,
);
