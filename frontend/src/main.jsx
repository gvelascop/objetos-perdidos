import React from "react";

import ReactDOM from "react-dom/client";

import {
    BrowserRouter
} from "react-router-dom";

import App from "./App";

import {
    ObjectProvider
} from "./context/ObjectContext";

import "./index.css";


ReactDOM.createRoot(
    document.getElementById("root")
).render(

    <React.StrictMode>

        <BrowserRouter>

            <ObjectProvider>

                <App />

            </ObjectProvider>

        </BrowserRouter>

    </React.StrictMode>

);