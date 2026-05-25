export default function TemplateCard({ template }) {
  return <article className="card"><h4>{template.name}</h4><p>{template.sms}</p><pre>{template.email}</pre></article>;
}
