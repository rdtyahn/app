import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Header from "./components/true/Header";
import AnnouncementBar from "./components/true/AnnouncementBar";
import Footer from "./components/true/Footer";
import MarketingHome from "./pages/MarketingHome";
import Products from "./pages/Products";
import About from "./pages/About";
import ConceptSolutions from "./pages/ConceptSolutions";
import Spotlight from "./pages/Spotlight";
import Support from "./pages/Support";
import ResourceCenter from "./pages/ResourceCenter";
import Contact from "./pages/Contact";
import Shop from "./pages/shop/Shop";
import ProductDetailShop from "./pages/shop/ProductDetailShop";
import Cart from "./pages/shop/Cart";
import Checkout from "./pages/shop/Checkout";
import OrderConfirmation from "./pages/shop/OrderConfirmation";
import ScrollToTop from "./components/true/ScrollToTop";

function App() {
  return (
    <div className="App bg-white min-h-screen">
      <BrowserRouter>
        <CartProvider>
          <ScrollToTop />
          <Header />
          <AnnouncementBar />
          <main>
            <Routes>
              <Route path="/" element={<MarketingHome />} />
              <Route path="/products" element={<Products />} />
              <Route path="/about" element={<About />} />
              <Route path="/concept-solutions" element={<ConceptSolutions />} />
              <Route path="/spotlight" element={<Spotlight />} />
              <Route path="/support" element={<Support />} />
              <Route path="/resource-center" element={<ResourceCenter />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/shop/:slug" element={<ProductDetailShop />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order/:orderNumber" element={<OrderConfirmation />} />
            </Routes>
          </main>
          <Footer />
        </CartProvider>
      </BrowserRouter>
    </div>
  );
}

export default App;
