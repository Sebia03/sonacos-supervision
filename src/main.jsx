import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

import "./index.css";

import { DeviceProvider } from "./context/DeviceContext";

ReactDOM.createRoot(document.getElementById("root")).render(
    <DeviceProvider>
      <App />
    </DeviceProvider>
);
