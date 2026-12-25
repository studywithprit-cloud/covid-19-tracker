export default function Chart({values,region}){
  return <section><h2>Weekly cases · {region}</h2>
    {values.map((count,i)=><div className="row" key={i}>
      <span>Week {i+1}</span><div aria-hidden="true" style={{width:count/200*100+"%"}}/>
      <b>{count}</b></div>)}</section>;
}
