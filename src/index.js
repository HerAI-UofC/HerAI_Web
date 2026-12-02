import React from "react";
import ReactDOM from "react-dom/client";
import { Amplify } from "aws-amplify";
import amplifyconfig from "./amplifyconfiguration.json";
import "./index.css";
import App from "./App";

Amplify.configure(amplifyconfig);

// Keep links shared before the move from hash routing working.
if (window.location.pathname === "/" && window.location.hash.startsWith("#/")) {
    const route = new URL(window.location.hash.slice(1), window.location.origin);
    if (route.origin === window.location.origin) {
        window.history.replaceState(window.history.state, "", route.href);
    }
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
    <React.StrictMode>
        <App />
    </React.StrictMode>
);