import React from "react";
import "./App.css";
import Header from "./components/true/Header";
import AnnouncementBar from "./components/true/AnnouncementBar";
import HeroSlider from "./components/true/HeroSlider";
import ConceptSolutions, { StatsBar } from "./components/true/ConceptSolutions";
import { CustomizeSpace, Warranty } from "./components/true/FeatureSections";
import { PartsStore, CustomerSupport } from "./components/true/PartsSupport";
import Footer from "./components/true/Footer";

function App() {
  return (
    <div className="App bg-white min-h-screen">
      <Header />
      <AnnouncementBar />
      <main>
        <HeroSlider />
        <StatsBar />
        <ConceptSolutions />
        <CustomizeSpace />
        <Warranty />
        <PartsStore />
        <CustomerSupport />
      </main>
      <Footer />
    </div>
  );
}

export default App;
