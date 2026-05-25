import LeadForm from '../components/LeadForm';
export default function NewLead({ form, setForm, onCreateLead }) { return <main className="page"><LeadForm form={form} setForm={setForm} onSubmit={onCreateLead} /></main>; }
