const statuses = ['New','Contacted','Waiting','Quoted','Won','Lost'];
export default function LeadCard({ lead, onStatus }) {
  return <article className="card lead-card"><h4>{lead.customerName}</h4><p>{lead.serviceType} • {lead.urgency} urgency</p><p>{lead.phone} • {lead.email}</p><p>{lead.notes}</p><div className="row"><select value={lead.status} onChange={(e)=>onStatus(lead.id,e.target.value)}>{statuses.map(s=><option key={s}>{s}</option>)}</select><span>{lead.nextFollowUpDate || 'No follow-up date'}</span></div></article>;
}
