import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/authContext/AuthContext.jsx";
import { ShipmentProvider } from "./context/shipmentContext/ShipmentContext.jsx";

import "./styles/global.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <ShipmentProvider>
          <App />
        </ShipmentProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
