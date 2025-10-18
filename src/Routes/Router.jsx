import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";
import Home from "../Pages/Home";

import Category from "../Pages/Category";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomeLayout></HomeLayout>,
    children: [
      { path: "/", Component: Home },
      { path: "/category/:id", Component: Category },
    ],
  },
  { path: "/auth", element: <h2>Auth Layout</h2> },
  { path: "/news", element: <h2>News layout</h2> },
  { path: "/*", element: <h2>Eroor 404</h2> },
]);

export default router;
