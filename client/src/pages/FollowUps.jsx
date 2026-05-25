import { followUpTypes } from '../services/followUpFormatter';
import FollowUpPreview from '../components/FollowUpPreview';

export default function FollowUps({ selectedLeadId, setSelectedLeadId, leads, type, setType, followUp, onCopySms, onCopyEmail, onSaveTemplate }) {
  return <main className="page"><section className="card"><h3>Generate Follow-Up</h3><label>Lead<select value={selectedLeadId} onChange={(e)=>setSelectedLeadId(e.target.value)}>{leads.map(l=><option key={l.id} value={l.id}>{l.customerName} - {l.serviceType}</option>)}</select></label><label>Follow-up Type<select value={type} onChange={(e)=>setType(e.target.value)}>{followUpTypes.map(t=><option key={t}>{t}</option>)}</select></label></section><FollowUpPreview {...followUp} onCopySms={onCopySms} onCopyEmail={onCopyEmail} onSaveTemplate={onSaveTemplate}/></main>;
}
