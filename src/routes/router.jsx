
import { createBrowserRouter } from "react-router";
import SignUp from "../auth/SignUp";
import Login from "../auth/Login";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/SignUp",
    element: <SignUp />,
  },

  {
    path: "/login",
  }
]);
