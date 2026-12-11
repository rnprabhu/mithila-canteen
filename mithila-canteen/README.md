# Mithila Canteen Ordering Website

## Run locally
Open `index.html` in a browser, or run a local server from this folder:
- `python -m http.server 5500`
- Visit `http://localhost:5500`

## Before publishing
1. Open `app.js` and replace `91XXXXXXXXXX` in `OWNER_WHATSAPP` with the restaurant owner's WhatsApp number (country code + number, digits only).
2. The merchant UPI ID is configured as `rnprabhu999@ptyes` in `app.js`. Confirm this is the exact receiving UPI ID before publishing.
3. The payment screen now offers generic UPI, Google Pay, PhonePe and Paytm deep links. The generic UPI option is the recommended first choice; app-specific links are convenience shortcuts.
4. Keep `assets/phonepe-payment-qr.webp` as a scan-to-pay fallback and confirm it is the correct merchant QR.
5. Deploy the complete folder to a static host such as Netlify, Vercel, or GitHub Pages.
6. Create one QR code per table pointing to your deployed URL, for example:
   - `https://YOUR-SITE.example/?table=01`
   - `https://YOUR-SITE.example/?table=02`
   - `https://YOUR-SITE.example/?table=03`

## Payment limitation
This is a frontend ordering prototype. UPI deep links open a payment app with the merchant UPI ID, order amount and order reference pre-filled. The website cannot independently verify a successful UPI transaction or securely notify the owner of payment success. A customer ticking the confirmation box is not proof of payment. The owner must verify the incoming payment in PhonePe before preparing the order. For automatic payment verification, integrate a payment gateway with server-side webhooks. UPI app launching varies by device/browser; app-specific schemes are primarily intended for Android, while the generic UPI link is the broadest option.

## Menu
Prices and items are transcribed from the menu image supplied in the conversation. Please proofread before going live.
