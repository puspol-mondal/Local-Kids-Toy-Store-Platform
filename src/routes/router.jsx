import { createBrowserRouter } from "react-router";
import HomeLayouts from "../layouts/HomeLayouts";
import Home from "../pages/Home/Home";
import Register from "../pages/Register";
import Login from "../pages/Login";
import AuthLayouts from "../layouts/AuthLayouts";
import ProductDetailsPage from "../components/ProductDetailsPage";
import PrivateRoute from "../provider/PrivateRoute";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayouts />,
    children: [
      {
        path: "/",
        loader: () => fetch("/kids.json"),
        element: <Home />,
      },
      {
        path: "/:userID",
        loader: () => fetch("/kids.json"),
        element: (
          <PrivateRoute>
            <ProductDetailsPage />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayouts />,
    children: [
      {
        path: "/auth/login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
    ],
  },
  {
    path: "*",
    element: (
      <h2 className="text-center mt-10 text-red-500 text-2xl">
        Error 404 - Page Not Found
      </h2>
    ),
  },
]);

export default router;
