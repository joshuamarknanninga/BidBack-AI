const serviceTypes = ['Roofing','HVAC','Plumbing','Landscaping','Cleaning','Junk Removal','Mobile Mechanic','Handyman','Painting','Pest Control','Pressure Washing','Other'];
const statuses = ['New','Contacted','Waiting','Quoted','Won','Lost'];

export default function LeadForm({ form, setForm, onSubmit, compact = false }) {
  const fields = [
    ['customerName', 'Customer Name'],['phone', 'Phone'],['email', 'Email'],['budget', 'Budget'],['source', 'Source']
  ];
  return (
    <form className={`card lead-form ${compact ? 'compact' : ''}`} onSubmit={onSubmit}>
      <h3>{compact ? 'New Lead Preview' : 'Create New Lead'}</h3>
      <div className="grid">
        {fields.map(([key, label]) => <label key={key}>{label}<input required={key==='customerName'} value={form[key]} onChange={(e)=>setForm({...form,[key]:e.target.value})}/></label>)}
        <label>Service Type<select value={form.serviceType} onChange={(e)=>setForm({...form,serviceType:e.target.value})}>{serviceTypes.map(s=><option key={s}>{s}</option>)}</select></label>
        <label>Urgency<select value={form.urgency} onChange={(e)=>setForm({...form,urgency:e.target.value})}><option>Low</option><option>Medium</option><option>High</option></select></label>
        <label>Status<select value={form.status} onChange={(e)=>setForm({...form,status:e.target.value})}>{statuses.map(s=><option key={s}>{s}</option>)}</select></label>
        <label>Next Follow-Up<input type="date" value={form.nextFollowUpDate} onChange={(e)=>setForm({...form,nextFollowUpDate:e.target.value})}/></label>
      </div>
      <label>Notes<textarea value={form.notes} onChange={(e)=>setForm({...form,notes:e.target.value})}/></label>
      <button type="submit" className="btn primary">Save Lead</button>
    </form>
  );
}
