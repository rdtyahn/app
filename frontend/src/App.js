import React from "react";
import "./App.css";
import Header from "./components/Header";
import AnnouncementBar, { CookieBanner } from "./components/AnnouncementBar";
import HeroSlider from "./components/HeroSlider";
import ConceptSolutions from "./components/ConceptSolutions";
import { CustomizeSpace, Warranty } from "./components/MidSections";
import { PartsStore, CustomerSupport } from "./components/PartsSupport";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="App bg-white min-h-screen">
      <Header />
      <AnnouncementBar />
      <main>
        <HeroSlider />
        <ConceptSolutions />
        <CustomizeSpace />
        <Warranty />
        <PartsStore />
        <CustomerSupport />
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
}

export default App;
