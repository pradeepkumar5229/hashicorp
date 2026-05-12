const Razorpay = require('razorpay');

let client;

function getClient() {
  if (client) return client;

  if (!process.env.RAZORPAY_KEY_ID || !process.env.RAZORPAY_KEY_SECRET) {
    return null;
  }

  client = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });

  return client;
}

async function createUpiTransfer({ amount, note }) {
  const razorpay = getClient();

  if (!razorpay) {
    return { status: 'mock_success', providerRef: `MOCK-${Date.now()}` };
  }

  const order = await razorpay.orders.create({
    amount: Math.round(amount * 100),
    currency: 'INR',
    receipt: `biopay-${Date.now()}`,
    notes: { note: note || '' },
  });

  return { status: 'success', providerRef: order.id };
}

module.exports = { createUpiTransfer };
