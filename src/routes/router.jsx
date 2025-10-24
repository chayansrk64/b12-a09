import { createBrowserRouter } from "react-router";
import Root from "../layouts/Root";
import Home from "../pages/Home/Home";
import SkillsDetails from "../pages/SkillsDetails/SkillsDetails";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import PrivateRoute from "./PrivateRoute";

const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: '/skills-details/:id',
                element: <PrivateRoute> <SkillsDetails></SkillsDetails> </PrivateRoute>,
                loader: () => fetch('/skills.json'),
                hydrateFallbackElement: <span className="loading loading-spinner text-warning"></span>
            },
            {
                path: '/login',
                element: <Login></Login>
            },
            {
                path: '/register',
                element: <Register></Register>
            }
        ]
    }
])

export default router;