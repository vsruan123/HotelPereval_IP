import { createBrowserRouter, RouterProvider } from "react-router-dom";

import { MainLayout } from "../layout/MainLayout";
import { MainPage } from "../pages/MainPage";
import { CatalogPage } from "../pages/CatalogPage";
import { HotelEditPage } from "../pages/HotelEditPage";
import { NotFoundPage } from "../pages/NotFoundPage";

const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            { index: true, element: <MainPage /> },
            { path: "catalog", element: <CatalogPage /> },
            { path: "catalog/edit/:hotelId?", element: <HotelEditPage /> },
            { path: "*", element: <NotFoundPage /> },
        ],
    },
]);

export const App = () => {
    return <RouterProvider router={router} />;
};