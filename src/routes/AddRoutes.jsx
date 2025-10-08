import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "../pages/Home";
import About from "../pages/About";
import Landing from "../pages/Landing";
import Contact from "../pages/Contact";
import NotFound from "../pages/NotFound";
import PixelPenPage from "../pages/PixelPenPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <PixelPenPage />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Landing /> },
      // { path: "/about", element: <About /> },
      // { path: "/contact", element: <Contact /> },
      // { path: "/pixelpen", element: <PixelPenPage /> },
    ],
  },
]);
const AddRoutes = () => {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
};

export default AddRoutes;
