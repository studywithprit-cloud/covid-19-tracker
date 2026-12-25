import {regions,summary,weekly} from "../utils/api";
export default function RegionComparison(){
  return <details><summary>Compare all regions</summary>
    <table><thead><tr><th>Region</th><th>Week 8</th><th>Total</th></tr></thead>
    <tbody>{regions.map(region=>{
      const [last,,total]=summary(weekly(region));
      return <tr key={region}><th>{region}</th><td>{last}</td><td>{total}</td></tr>;
    })}</tbody></table></details>;
}
