import React from "react";
import ReactDOM from "react-dom/client";
import Modal from "react-modal";
import { SnackbarProvider } from "notistack";
import App from "./App";
import "./App.css";

Modal.setAppElement("#root");

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <SnackbarProvider
    maxSnack={3}
    autoHideDuration={3000}
    anchorOrigin={{ vertical: "top", horizontal: "right" }}
  >
    <App />
  </SnackbarProvider>
);
