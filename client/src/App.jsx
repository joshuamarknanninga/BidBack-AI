import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import NewLead from './pages/NewLead';
import Leads from './pages/Leads';
import FollowUps from './pages/FollowUps';
import Templates from './pages/Templates';
import Pricing from './pages/Pricing';
import Settings from './pages/Settings';
import { addLead, getLeads, getTemplates, saveTemplate, updateLeadStatus } from './services/storage';
import { exportLeadsToCSV } from './services/csvExport';
import { followUpTypes, generateFollowUp } from './services/followUpFormatter';
import { createCheckoutSession, createPortalSession } from './services/api';

const defaultForm = { customerName:'',phone:'',email:'',serviceType:'Roofing',urgency:'Medium',budget:'',source:'',notes:'',status:'New',nextFollowUpDate:'' };

function AppShell() {
  const [leads, setLeads] = useState(getLeads());
  const [templates, setTemplates] = useState(getTemplates());
  const [form, setForm] = useState(defaultForm);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedLeadId, setSelectedLeadId] = useState(leads[0]?.id || '');
  const [type, setType] = useState(followUpTypes[0]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const location = useLocation();

  const selectedLead = leads.find((l) => l.id === selectedLeadId) || leads[0] || { ...defaultForm, customerName: 'Your Customer' };
  const followUp = useMemo(() => generateFollowUp(selectedLead, type), [selectedLead, type]);

  const onCreateLead = (e) => { e.preventDefault(); const created = addLead(form); setLeads(getLeads()); setSelectedLeadId(created.id); setForm(defaultForm); };
  const onStatus = (id, status) => setLeads(updateLeadStatus(id, status));
  const copy = (text) => navigator.clipboard.writeText(text);
  const onSaveTemplate = () => setTemplates(saveTemplate({ name: `${type} - ${selectedLead.serviceType}`, ...followUp }));
  const onSubscribe = async (priceKey) => { try { setLoading(true); const data = await createCheckoutSession(priceKey); if (data.url) window.location.href = data.url; } catch (err) { setMessage(err.message); } finally { setLoading(false); } };
  const onPortal = async () => { try { setLoading(true); const data = await createPortalSession(); if (data.url) window.location.href = data.url; } catch (err) { setMessage(err.message); } finally { setLoading(false); } };
  const banner = new URLSearchParams(location.search).get('canceled') ? 'Checkout canceled. You can subscribe any time.' : '';
  const settingsMessage = new URLSearchParams(location.search).get('success') ? 'Subscription update success.' : message;

  return <><Navbar /><Routes><Route path="/" element={<Dashboard leads={leads} form={form} setForm={setForm} onCreateLead={onCreateLead} followUp={followUp} onCopySms={()=>copy(followUp.sms)} onCopyEmail={()=>copy(followUp.email)} onSaveTemplate={onSaveTemplate} onStatus={onStatus} />} /><Route path="/new-lead" element={<NewLead form={form} setForm={setForm} onCreateLead={onCreateLead} />} /><Route path="/leads" element={<Leads leads={leads} query={query} setQuery={setQuery} statusFilter={statusFilter} setStatusFilter={setStatusFilter} onStatus={onStatus} onExport={()=>exportLeadsToCSV(leads)} />} /><Route path="/follow-ups" element={<FollowUps selectedLeadId={selectedLead.id} setSelectedLeadId={setSelectedLeadId} leads={leads.length?leads:[{id:'x',customerName:'Demo Customer',serviceType:'Roofing'}]} type={type} setType={setType} followUp={followUp} onCopySms={()=>copy(followUp.sms)} onCopyEmail={()=>copy(followUp.email)} onSaveTemplate={onSaveTemplate} />} /><Route path="/templates" element={<Templates templates={templates} />} /><Route path="/pricing" element={<Pricing onSubscribe={onSubscribe} loading={loading} banner={banner} />} /><Route path="/settings" element={<Settings onPortal={onPortal} loading={loading} message={settingsMessage} />} /></Routes></>;
}

export default function App() { return <BrowserRouter><AppShell /></BrowserRouter>; }
