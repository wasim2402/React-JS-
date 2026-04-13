import { useState } from "react";
import { createBrowserRouter } from "react-router-dom";
import Home from "./components/Home";
import Dashboard from "./components/dashboard";
import About from "./components/About";

import "./App.css";

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Home />,
    },
    {
      path: "about",
      element: <About />,
    },
    {
      path: "dashboard",
      element: <Dashboard />,
    },
  ]);
  return (
    <div>
      <RouterPRovider router={router} />
    </div>
  );
}

export default App;
