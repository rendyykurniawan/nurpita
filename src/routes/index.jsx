import { createBrowserRouter, RouterProvider } from "react-router-dom"
import LandingPage from "../pages/landingPage"

const router = createBrowserRouter([
    {
        path: "/",
        element: <LandingPage />,
    },
    {
        path: "/about",
        element: <h1>About</h1>,
    },
])

export default function AppRouter() {
    return <RouterProvider router={router} />
}