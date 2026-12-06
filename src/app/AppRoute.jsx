import React from "react";
import HomePage from "../pages/HomePage";
import { createBrowserRouter,RouterProvider } from "react-router";
import MainLayout from "../Layout/MainLayout";
import AboutPage from "../pages/AboutPage";
const AppRoute = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          path: "/",
          element: <HomePage />,
        },
        // {
        //   path: "tools",
        //   element: <ToolsPage />,
        // },
        {
          path: "about",
          element: <AboutPage />,
        },
        // {
        //   path: "features",
        //   element: <FeaturesPage />,
        // },
      ],
    },
  ]);
  return <RouterProvider router={router}></RouterProvider>;
};

export default AppRoute;
