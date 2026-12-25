import {summary} from "../utils/api";
export default function StatsCards({values}){
  const labels = ["Latest week","Weekly change","Eight-week total"];
  return <dl aria-live="polite">{summary(values).map((v,i)=>
    <div key={labels[i]}><dt>{labels[i]}</dt><dd>{i===1 && v>0 ? "+" : ""}{v}</dd></div>)}</dl>;
}
