import { useMemo } from 'react';
import StatCard from '../components/StatCard';
import LeadForm from '../components/LeadForm';
import PipelineBoard from '../components/PipelineBoard';
import FollowUpPreview from '../components/FollowUpPreview';
import LeadCard from '../components/LeadCard';

export default function Dashboard({ leads, form, setForm, onCreateLead, followUp, onCopySms, onCopyEmail, onSaveTemplate, onStatus }) {
  const stats = useMemo(() => ({ total: leads.length, new: leads.filter(l=>l.status==='New').length, won: leads.filter(l=>l.status==='Won').length, due: leads.filter(l=>l.nextFollowUpDate).length }), [leads]);
  return <main className="page"><header><h1>BidBack AI</h1><p>Never lose another quote lead</p></header><section className="stats"><StatCard label="Total Leads" value={stats.total}/><StatCard label="New" value={stats.new} accent="orange"/><StatCard label="Won Jobs" value={stats.won} accent="green"/><StatCard label="Follow-Ups Due" value={stats.due}/></section><LeadForm form={form} setForm={setForm} onSubmit={onCreateLead} compact/><PipelineBoard leads={leads}/><FollowUpPreview {...followUp} onCopySms={onCopySms} onCopyEmail={onCopyEmail} onSaveTemplate={onSaveTemplate}/><section><h3>Recent Leads</h3><div className="list">{leads.slice(0,4).map(l=><LeadCard key={l.id} lead={l} onStatus={onStatus}/> )}</div></section><section className="card cta"><h3>Upgrade to Pro</h3><p>Unlock unlimited leads and priority alerts.</p></section></main>;
}
