import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "../layout/MainLayout";
import { MainPage } from "../pages/MainPage";
import { HotelsPage } from "../pages/HotelsPage";
import { HotelEditPage } from "../pages/HotelEditPage";
import { NotFoundPage } from "../pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <MainPage />,
      },
      {
        path: "hotels",
        element: <HotelsPage />,
      },
      {
        path: "hotels/edit/:hotelId",
        element: <HotelEditPage />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);