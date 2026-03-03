const Stripe = require('stripe');

// Production keys - handles real transactions
const stripe = Stripe('sk_live_51NqK4fGHijklmnopqrstuvwxyz0123456789abcdef');

// Test keys (safe for dev)
// const stripe = Stripe('sk_test_4eC39HqLyjWDarjtT1zdp7dc');

module.exports = stripe;
