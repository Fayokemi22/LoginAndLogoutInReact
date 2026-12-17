import Login from "./auth/Login";
import SignUp from "./auth/SignUp";
import "./App.css";
import {router} from "./routes/router";
import {RouterProvider} from "react-router-dom";

function App() {
  return (
    <>
      {/* <Login />
      <SignUp /> */}
      <RouterProvider router={router} />
    </>
  );
}

export default App;
