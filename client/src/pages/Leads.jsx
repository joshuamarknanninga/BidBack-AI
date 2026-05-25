import LeadCard from '../components/LeadCard';

export default function Leads({ leads, query, setQuery, statusFilter, setStatusFilter, onStatus, onExport }) {
  const filtered = leads.filter((lead) => (lead.customerName + lead.serviceType + lead.email).toLowerCase().includes(query.toLowerCase()) && (statusFilter === 'All' || lead.status === statusFilter));
  return <main className="page"><div className="toolbar"><input placeholder="Search leads" value={query} onChange={(e)=>setQuery(e.target.value)} /><select value={statusFilter} onChange={(e)=>setStatusFilter(e.target.value)}><option>All</option><option>New</option><option>Contacted</option><option>Waiting</option><option>Quoted</option><option>Won</option><option>Lost</option></select><button className="btn" onClick={onExport}>Export CSV</button></div><div className="list">{filtered.map((lead)=><LeadCard key={lead.id} lead={lead} onStatus={onStatus}/>)}</div></main>;
}
