// Server-only example (Vercel/Node). Never deploy secrets to the browser.
// Env: STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY
// Install server dependencies in your deployment: npm i stripe @supabase/supabase-js
const Stripe = require('stripe');
const { createClient } = require('@supabase/supabase-js');

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).send('Method not allowed');
  const signature = req.headers['stripe-signature'];
  let event;
  try {
    // req.body must be the raw body; disable body parsing in your framework config.
    event = stripe.webhooks.constructEvent(req.body, signature, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    return res.status(400).send(`Webhook signature verification failed: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const { error } = await supabase
      .from('orders')
      .update({ status: 'paid' })
      .eq('stripe_session_id', session.id);
    if (error) return res.status(500).send('Order update failed');
    // Issue the download token / signed storage URL only after this point,
    // and email it to session.customer_details.email through your mail provider.
  }
  return res.status(200).json({ received: true });
};
