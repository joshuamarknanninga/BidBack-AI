const statuses = ['New','Contacted','Waiting','Quoted','Won','Lost'];
export default function PipelineBoard({ leads }) {
  return <section className="card"><h3>Pipeline</h3><div className="pipeline">{statuses.map((s)=><div key={s}><h4>{s}</h4><p>{leads.filter(l=>l.status===s).length} leads</p></div>)}</div></section>;
}
