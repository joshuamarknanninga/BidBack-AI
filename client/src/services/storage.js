const LEADS_KEY = 'bidback_leads';
const TEMPLATES_KEY = 'bidback_templates';

export const getLeads = () => {
  try {
    return JSON.parse(localStorage.getItem(LEADS_KEY) || '[]');
  } catch {
    return [];
  }
};

export const saveLeads = (leads) => localStorage.setItem(LEADS_KEY, JSON.stringify(leads));

export const addLead = (lead) => {
  const leads = getLeads();
  const newLead = { ...lead, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
  saveLeads([newLead, ...leads]);
  return newLead;
};

export const updateLeadStatus = (id, status) => {
  const leads = getLeads().map((lead) => (lead.id === id ? { ...lead, status } : lead));
  saveLeads(leads);
  return leads;
};

export const getTemplates = () => {
  try {
    return JSON.parse(localStorage.getItem(TEMPLATES_KEY) || '[]');
  } catch {
    return [];
  }
};

export const saveTemplate = (template) => {
  const templates = getTemplates();
  const next = [{ ...template, id: crypto.randomUUID(), createdAt: new Date().toISOString() }, ...templates];
  localStorage.setItem(TEMPLATES_KEY, JSON.stringify(next));
  return next;
};
