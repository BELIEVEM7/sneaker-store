# PLUG-INGS · Sneaker Store

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Stripe](https://img.shields.io/badge/Stripe-Payment_Element-635BFF?logo=stripe&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

A mobile-first sneaker store built with React, TypeScript and Stripe. Browse the catalogue, pick a size, add to bag, pay with Stripe's Payment Element without leaving the app, and get a receipt-style order confirmation.

**🔗 Live demo: [sneaker-store-one-teal.vercel.app](https://sneaker-store-one-teal.vercel.app/)**

> **Best viewed on a phone.** The store is designed for mobile and tablet screens (320–768px wide). On a laptop, open the link and switch on your browser's device toolbar (Chrome/Edge: `F12`, then `Ctrl+Shift+M`; Safari: _Develop → Enter Responsive Design Mode_), or narrow the window below 768px. Wider screens see a short notice instead of the store.

## Demo

https://github.com/user-attachments/assets/56e54170-416b-49c5-be29-ca3d6f7f3cb4

Home → Shop → product → Added to bag → Bag → Stripe checkout → order receipt.

## Features

**Browsing**

- Home page with hero, scrolling info banner and trending pairs
- Shop with 10 pairs, category chips (Trainers, Running, Sliders, Sale), sorting (most popular, price low to high, price high to low, A to Z) and brand filters
- Header hides as you scroll down and returns the moment you scroll up

**Product and bag**

- Product page with image gallery, UK sizes 3–12, favourite toggle, info accordions and a "Complete the look" carousel
- "Added to bag" sheet with quick **View Bag** and **Checkout** actions
- Bag with quantity controls, remove, subtotal, delivery & handling and total

**Checkout and orders**

- In-app checkout with Stripe's **Payment Element** (deferred-intent mode, USD), with loading and error states
- Receipt-style **order confirmation**: order code, one picture per sneaker model (never duplicated, even across sizes), number of items, payment method chosen and total, plus **Continue shopping** and **Track my order**
- Receipts are saved in the browser, so refreshing the page keeps them
- Order tracking page (placeholder, see [Limitations](#limitations))

## Tech stack

| Area      | Tools                                                           |
| --------- | --------------------------------------------------------------- |
| Framework | React 19, TypeScript (strict mode), Vite                        |
| Styling   | Tailwind CSS 4, Base UI + shadcn-style components, Lucide icons |
| Routing   | React Router 7                                                  |
| Payments  | `@stripe/stripe-js`, `@stripe/react-stripe-js`                  |
| Hosting   | Vercel                                                          |

## Getting started

**Prerequisites:** Node.js 20.19+ (or 22.12+) and a free [Stripe](https://stripe.com) account for a test publishable key.

```bash
git clone https://github.com/BELIEVEM7/sneaker-store.git
cd sneaker-store
npm install
cp .env.example .env        # Windows CMD: copy .env.example .env
```

Open `.env` and add your **test publishable key** (Stripe Dashboard → Developers → API keys, in Test mode):

```env
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

> Use the publishable key (`pk_`) only. Never put a secret key (`sk_`) in a frontend project.

```bash
npm run dev
```

Then open the local URL Vite prints, in a window narrower than 768px.

| Script            | What it does                                   |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Start the dev server                           |
| `npm run build`   | Type-check (`tsc -b`) and build for production |
| `npm run preview` | Preview the production build locally           |
| `npm run lint`    | Run ESLint                                     |

### Trying the checkout

Add a pair to your bag, tap **Checkout**, and use Stripe's test card:

| Card number           | Expiry                         | CVC                       |
| --------------------- | ------------------------------ | ------------------------- |
| `4242 4242 4242 4242` | any future date (e.g. `12/34`) | any 3 digits (e.g. `123`) |

The payment methods you see depend on what is enabled in your Stripe Dashboard.

## How payments work

Checkout runs in **demo mode** (`IS_MOCK_PAYMENTS = true` in `src/lib/payments.ts`). Stripe's form validates the payment details, but there is no server to create a PaymentIntent, so **no real payment is made** and nobody is charged.

To take real payments:

1. Build an endpoint (e.g. a Vercel Function) at `/api/create-payment-intent` that creates a PaymentIntent with your **secret** key and returns its `clientSecret`.
2. Uncomment the `fetch` call in `src/lib/payments.ts` and set `IS_MOCK_PAYMENTS` to `false`.
3. Handle the `/success` return page for payment methods that redirect.

## Project structure

```
src/
├── components/      # Header, Hero, CartSheet, StripeCheckout, FloatingTabBar...
│   ├── product/     # Gallery, size selector, accordions, "complete the look"
│   └── ui/          # Base UI / shadcn-style primitives (button, sheet, accordion...)
├── context/         # CardContext.tsx: cart state (items, quantities, totals)
├── data/            # sneakers.ts: the product catalogue
├── hooks/           # useHeaderVisible: hide on scroll down, show on scroll up
├── lib/             # money, orders (receipts), payments (mock), stripe, products
├── pages/           # Home, Shop, Product, OrderConfirmation, TrackOrder
├── types/           # cart, orders, sneaker
└── App.tsx          # Routes and the 320-768px viewport notice
public/images/       # Product and banner images
vercel.json          # SPA rewrite so deep links (e.g. /shop/3) don't 404
```

## Deployment

Deployed on Vercel as a static Vite site.

1. Import the repo on [vercel.com](https://vercel.com) (the Vite preset is detected automatically).
2. Add the environment variable `VITE_STRIPE_PUBLISHABLE_KEY`.
3. Deploy. If you change the variable later, **redeploy**, because Vite bakes it in at build time.

`vercel.json` rewrites every path to `index.html` so refreshing or sharing a product link works.

## Limitations

This is a front-end demo. Things that are mocked or not built yet:

- **No payment backend**: payments are simulated (see above)
- **Confirmation email**: the receipt page says one was sent, but no email is actually sent
- **Order codes and receipts** are generated and stored in the browser (`localStorage`), so they exist on that device only
- **Track my order** is a placeholder: only "Order confirmed" is ticked
- **Search, Releases, Profile and Orders** tabs are not built yet (Orders opens the bag)
- **Prices** are placeholders and don't sync with any retailer

## Troubleshooting

- **Blank white page:** `VITE_STRIPE_PUBLISHABLE_KEY` is missing. Add it to `.env` and restart `npm run dev`.
- **"This store is made for mobile and tablet":** the window is wider than 768px. Narrow it or use the browser's device toolbar.
- **Stripe form doesn't load:** check the key starts with `pk_test_` and you're connected to the internet (Stripe.js loads from `js.stripe.com`).

## Disclaimer

Sneaker names, logos and images belong to their respective owners (Nike, Jordan, adidas, ASICS, Yeezy and others). This is a non-commercial portfolio project and is not affiliated with or endorsed by any of them.

## Author

Built by [@BELIEVEM7](https://github.com/BELIEVEM7).
