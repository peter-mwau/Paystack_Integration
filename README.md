# Paystack Integration Summary

## What is Paystack?

Paystack is a payment gateway for Africa that allows businesses to accept payments online and offline. It supports multiple currencies (NGN, KES, GHS, ZAR, USD for eligible merchants) and provides APIs and webhooks for payment processing and notifications.

## Key Features

- Accept card payments (Visa, Mastercard, Verve)
- Accept bank payments (Nigerian banks, for NGN)
- Accept mobile money (e.g., M-Pesa for KES, MTN Mobile Money for GHS)
- Accept USSD payments (for supported banks)
- Multi-currency support (NGN, KES, GHS, ZAR, USD for eligible merchants)
- USD account support (settle USD payments to a USD bank account, e.g., KCB USD account)
- Webhooks for payment notifications
- Dashboard for transaction management

## Limitations

- The `react-paystack` npm package only supports React 18 and below. It is not compatible with React 19+.
- Not all Paystack accounts are enabled for USD, KES, or other foreign currencies by default. You must apply and be approved for international payments.
- Some payment methods (e.g., M-Pesa, mobile money) are only available in certain countries and currencies.
- Paystack is custodial: funds are first received by Paystack, then settled to your bank account after a holding period.
- You cannot use your secret key on the frontend; it must always be kept on the backend.
- Settlement times and supported banks may vary by country and currency.

## How to Set Up Paystack

1. **Create a Paystack account** at https://dashboard.paystack.com/
2. **Get your API keys** (public and secret) from the dashboard under Settings > API Keys & Webhooks.
3. **Integrate Paystack in your frontend** using the public key (never expose your secret key on the frontend).
4. **For server-side actions** (e.g., verifying payments, creating charges), use the secret key in your backend.

## Setting Up Webhooks

Webhooks allow Paystack to notify your server about payment events (e.g., successful payment, failed payment).

1. In your Paystack dashboard, go to Settings > API Keys & Webhooks.
2. Enter your webhook URL (e.g., `https://yourdomain.com/api/paystack/webhook`).
3. Your backend should listen for POST requests at this endpoint and verify the event using the `x-paystack-signature` header.

**Sample Node.js/Express Webhook Handler:**

```js
app.post(
  "/api/paystack/webhook",
  express.json({ type: "application/json" }),
  (req, res) => {
    const hash = crypto
      .createHmac("sha512", process.env.PAYSTACK_SECRET_KEY)
      .update(JSON.stringify(req.body))
      .digest("hex");
    if (hash === req.headers["x-paystack-signature"]) {
      // Process event (e.g., req.body.event === 'charge.success')
    }
    res.sendStatus(200);
  }
);
```

## Common Paystack API Endpoints

**Initialize Transaction (to get payment link):**
POST `https://api.paystack.co/transaction/initialize`

```json
{
  "email": "customer@email.com",
  "amount": 500000, // in kobo, pesewas, cents, etc.
  "currency": "USD" // or "KES", "NGN", etc.
}
```

**Headers:**
`Authorization: Bearer YOUR_SECRET_KEY`

**Verify Transaction:**
GET `https://api.paystack.co/transaction/verify/:reference`

**Capture/Charge Authorization:**
POST `https://api.paystack.co/transaction/charge_authorization`

```json
{
  "email": "customer@email.com",
  "amount": 500000,
  "authorization_code": "AUTH_code_from_previous_charge"
}
```

**Full API Reference:**
https://paystack.com/docs/api/

## Notes

- Always use your secret key on the backend only.
- Use the public key for frontend integrations (e.g., react-paystack).
- For USD or KES support, your account must be enabled for international/multi-currency payments.
- Settlement is custodial: Paystack receives funds, then settles to your bank account after a period.

---
