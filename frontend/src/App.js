import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Header from "./components/true/Header";
import AnnouncementBar from "./components/true/AnnouncementBar";
import Footer from "./components/true/Footer";
import MarketingHome from "./pages/MarketingHome";
import Shop from "./pages/shop/Shop";
import ProductDetailShop from "./pages/shop/ProductDetailShop";
import Cart from "./pages/shop/Cart";
import Checkout from "./pages/shop/Checkout";
import OrderConfirmation from "./pages/shop/OrderConfirmation";

function App() {
  return (
    <div className="App bg-white min-h-screen">
      <BrowserRouter>
        <CartProvider>
          <Header />
          <AnnouncementBar />
          <main>
            <Routes>
              <Route path="/" element={<MarketingHome />} />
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
