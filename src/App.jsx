import React from "react";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "./Context/ThemeContext";
import QRStockScanner from "./pages/QRStockScanner";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <QRStockScanner />
      </BrowserRouter>
    </ThemeProvider>
  );
}