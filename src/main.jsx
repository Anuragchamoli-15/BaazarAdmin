import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import router from "./routes/routes.jsx";

//local imports
import LogingProvider from "./context/LogingContext.jsx";
import DatacontextProvider from "./context/DataContext.jsx";

createRoot(document.getElementById("root")).render(
  <DatacontextProvider>
    <LogingProvider>
      <StrictMode>
        <RouterProvider router={router} />
      </StrictMode>
    </LogingProvider>
  </DatacontextProvider>,
);
