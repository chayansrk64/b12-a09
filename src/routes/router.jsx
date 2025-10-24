import { createBrowserRouter } from "react-router";
import Root from "../layouts/Root";
import Home from "../pages/Home/Home";
import SkillsDetails from "../pages/SkillsDetails/SkillsDetails";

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
                element: <SkillsDetails></SkillsDetails>,
                loader: () => fetch('/skills.json'),
                hydrateFallbackElement: <span className="loading loading-spinner text-warning"></span>
            }
        ]
    }
])

export default router;