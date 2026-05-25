export default function PlanCard({ plan, onSubscribe, loading }) {
  return <article className="card plan"><h3>{plan.name}</h3><p className="price">{plan.price}</p><ul>{plan.features.map(f=><li key={f}>{f}</li>)}</ul><button className="btn primary" disabled={loading} onClick={()=>onSubscribe(plan.key)}>Subscribe</button></article>;
}
