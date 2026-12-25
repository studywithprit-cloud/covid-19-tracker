import {regions} from "../utils/api";
export default function RegionSelector({region,onSelect}){
  return <label>Region <select value={region} onChange={e=>onSelect(e.target.value)}>
    {["All",...regions].map(r=><option key={r}>{r}</option>)}</select></label>;
}
