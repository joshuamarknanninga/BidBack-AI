import TemplateCard from '../components/TemplateCard';
export default function Templates({ templates }) { return <main className="page"><h2>Saved Templates</h2><div className="list">{templates.map(t=><TemplateCard key={t.id} template={t}/> )}</div></main>; }
