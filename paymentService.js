const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// Create payment intent for skill
async function createPaymentIntent(amount, skillId, userId) {
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: 'usd',
      metadata: {
        skillId,
        userId
      },
      description: `Payment for SkillSwap course - Skill ID: ${skillId}`
    });

    return {
      clientSecret: paymentIntent.client_secret,
      intentId: paymentIntent.id
    };
  } catch (error) {
    throw new Error('Payment creation failed: ' + error.message);
  }
}

// Create customer
async function createCustomer(email, name) {
  try {
    const customer = await stripe.customers.create({
      email,
      name
    });
    return customer.id;
  } catch (error) {
    throw new Error('Customer creation failed: ' + error.message);
  }
}

// Get customer subscriptions
async function getSubscriptions(customerId) {
  try {
    const subscriptions = await stripe.subscriptions.list({
      customer: customerId,
      limit: 10
    });
    return subscriptions.data;
  } catch (error) {
    throw new Error('Subscriptions fetch failed: ' + error.message);
  }
}

// Create refund
async function createRefund(paymentIntentId, amount = null) {
  try {
    const refund = await stripe.refunds.create({
      payment_intent: paymentIntentId,
      amount: amount ? Math.round(amount * 100) : undefined
    });
    return refund;
  } catch (error) {
    throw new Error('Refund creation failed: ' + error.message);
  }
}

// Verify webhook signature
async function verifyWebhookSignature(rawBody, signature, webhookSecret) {
  try {
    const event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
    return event;
  } catch (error) {
    throw new Error('Webhook verification failed: ' + error.message);
  }
}

module.exports = {
  createPaymentIntent,
  createCustomer,
  getSubscriptions,
  createRefund,
  verifyWebhookSignature
};
