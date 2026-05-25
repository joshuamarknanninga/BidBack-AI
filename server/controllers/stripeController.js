import Stripe from 'stripe';

const priceMap = {
  starter: 'STRIPE_PRICE_STARTER',
  pro: 'STRIPE_PRICE_PRO',
  agency: 'STRIPE_PRICE_AGENCY'
};

function getStripe() {
  if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY === 'sk_test_replace_me') return null;
  return new Stripe(process.env.STRIPE_SECRET_KEY);
}

export async function createCheckoutSession(req, res) {
  try {
    const stripe = getStripe();
    if (!stripe) return res.status(400).json({ message: 'Stripe is not configured yet. Add server env values to enable checkout.' });
    const envKey = priceMap[req.body.priceKey];
    const price = process.env[envKey];
    if (!price || price.includes('replace_me')) return res.status(400).json({ message: 'Stripe price is missing for selected plan.' });
    const clientUrl = process.env.CLIENT_URL || 'http://localhost:5173';
    const session = await stripe.checkout.sessions.create({ mode: 'subscription', line_items: [{ price, quantity: 1 }], success_url: `${clientUrl}/settings?success=true`, cancel_url: `${clientUrl}/pricing?canceled=true` });
    return res.json({ url: session.url });
  } catch (error) {
    return res.status(500).json({ message: 'Unable to create Stripe checkout session.', details: error.message });
  }
}

export async function createPortalSession(req, res) {
  try {
    const stripe = getStripe();
    if (!stripe) return res.status(400).json({ message: 'Stripe is not configured yet. Add server env values to enable billing portal.' });
    const return_url = `${process.env.CLIENT_URL || 'http://localhost:5173'}/settings`;
    const session = await stripe.billingPortal.sessions.create({ customer: req.body.customerId || 'cus_placeholder', return_url });
    return res.json({ url: session.url });
  } catch (error) {
    return res.status(500).json({ message: 'Unable to create Stripe portal session. Provide a valid customer id after first live subscription.', details: error.message });
  }
}
