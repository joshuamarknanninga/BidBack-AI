export function exportLeadsToCSV(leads) {
  const headers = ['customerName', 'phone', 'email', 'serviceType', 'urgency', 'budget', 'source', 'notes', 'status', 'nextFollowUpDate'];
  const rows = leads.map((lead) => headers.map((h) => `"${(lead[h] || '').toString().replaceAll('"', '""')}"`).join(','));
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `bidback-leads-${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
