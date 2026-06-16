import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Navigation />
    <Home />
    <Products />
    <Footer />
  </StrictMode>,
);
