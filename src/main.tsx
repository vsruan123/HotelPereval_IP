import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./styles.css"; 

const container = document.querySelector("#root")!;

createRoot(container).render(
    <StrictMode>
        <App />
    </StrictMode>
);