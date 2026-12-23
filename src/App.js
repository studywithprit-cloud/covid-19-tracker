import React from "react";
import StatsCards from "./components/StatsCards";
import CountrySelector from "./components/CountrySelector";
import Chart from "./components/Chart";
import Map from "./components/Map";
import Header from "./Header";
import "./index.css";

function App() {
  return (
    <div className="container">
      <Header />
      <StatsCards />
      <CountrySelector />
      <Chart />
      <Map />
      <footer>
        Covid-19 Tracker &copy; {new Date().getFullYear()}
      </footer>
    </div>
  );
}

export default App;