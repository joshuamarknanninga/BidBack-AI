const urgencyMap = {
  Low: 'when timing works for you',
  Medium: 'as soon as this week',
  High: 'today if possible'
};

export const followUpTypes = [
  'first response',
  'missed call',
  'quote reminder',
  'estimate sent',
  'price objection',
  'scheduling',
  'won job thank-you',
  'lost lead reactivation'
];

const openers = {
  'first response': 'Thanks for reaching out to BidBack Pro Services',
  'missed call': 'Sorry we missed your call earlier',
  'quote reminder': 'Quick reminder about your quote request',
  'estimate sent': 'Your estimate has been sent over',
  'price objection': 'I understand budget is a big factor',
  scheduling: 'Let\'s lock in your service date',
  'won job thank-you': 'Thanks for choosing us',
  'lost lead reactivation': 'Checking back in in case you still need help'
};

export function generateFollowUp(lead, type) {
  const urgency = urgencyMap[lead.urgency] || urgencyMap.Medium;
  const opener = openers[type] || openers['first response'];
  const sms = `${lead.customerName}, ${opener}. We can help with your ${lead.serviceType.toLowerCase()} project ${urgency}. Want me to send the next step details?`;
  const email = `Hi ${lead.customerName},\n\n${opener}. Based on your request for ${lead.serviceType.toLowerCase()}, we'd love to help you move forward ${urgency}. If you share a good time, we can confirm scope and schedule options.\n\nWe keep communication clear and practical so you can decide confidently.\n\nBest,\nBidBack AI Team`;
  return { sms, email };
}
