import {useState} from "react";
import Header from "./Header";
import Chart from "./components/Chart";
import RegionComparison from "./components/Map";
import RegionSelector from "./components/CountrySelector";
import StatsCards from "./components/StatsCards";
import {weekly} from "./utils/api";

export default function App(){
  const [region,setRegion]=useState("All");
  const values=weekly(region);
  return <main><Header/><RegionSelector region={region} onSelect={setRegion}/>
    <StatsCards values={values}/><Chart values={values} region={region}/><RegionComparison/></main>;
}
