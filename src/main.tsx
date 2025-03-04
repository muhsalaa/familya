import * as React from "react";
import { createRoot } from "react-dom/client";

import "./assets/styles/index.css";
import { App } from "./app/index";

const root = document.getElementById("root");
if (!root) throw new Error("No root element found");

createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
