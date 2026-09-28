# Storefront Architecture

## 1. What v1 Does

The v1 resource/store module adds a lightweight civilian-first resource section for Rucking
Revolution. It lists public guides, training plans, outdoor skills resources, digital tools, and
community resources. Visitors can open `/store`, browse visible resources, open a detail page at
`/store/:slug`, read what the resource is for, and follow an external checkout or download link
when one is available.

The module is static React/Vite code. It has no server runtime requirement.

## 2. What v1 Deliberately Does Not Do

V1 does not implement a backend, customer accounts, subscriptions, a cart, payment processing,
Stripe SDK calls, webhooks, download entitlement checks, gated PWA access, analytics, tracking, or
secrets. Checkout and fulfillment are handled outside this site.

This keeps the first version small enough to integrate into the existing website without turning
the storefront into the center of the organization.

## 3. Civilian-First and Education-First Direction

The store is framed as a resource hub, not a militarized equipment shop. The primary audience is ordinary
civilians, complete beginners, office workers, deconditioned adults, people seeking healthier
habits, preparedness-curious civilians, and community-oriented walkers.

The content hierarchy is:

1. Knowledge
2. Guides
3. Tools
4. Programs
5. Community
6. Optional purchases

The language should stay practical: guide, resource, training plan, field notes, learning path,
start here, build confidence, prepare, move better, carry weight safely, join others, and community.
Avoid militarized, roleplay, or generated ecommerce language, especially anything that makes
education sound like an equipment cache, command interface, or urgent product drop.

## 4. How Checkout Links Work

Each product in `src/data/storeProducts.ts` may define `checkoutUrl`.

- `available` products render an external link only when `checkoutUrl` exists.
- `coming-soon` products render a disabled state and do not expose an active checkout link.
- `hidden` products are filtered from listings and `getProductBySlug()` returns `undefined`.

Links can point to Stripe Payment Links, Gumroad, Lemon Squeezy, a direct free download, or another
external fulfillment system. V1 does not process cards or store customer data.

## 5. How to Add a New Product

Open `src/data/storeProducts.ts` and add a `StoreProduct` object to `STORE_PRODUCTS`.

Required fields:

- `id`
- `slug`
- `title`
- `price`
- `currency`
- `category`
- `status`

Recommended fields:

- `subtitle`
- `description`
- `shortDescription`
- `compareAtPrice`
- `coverImage`
- `tags`
- `format`
- `deliveryMethod`
- `checkoutUrl`
- `featured`
- `included`
- `outcomes`
- `faq`
- `updatedAt`

Example:

```ts
{
  id: "winter-rucking-notes",
  slug: "winter-rucking-notes",
  title: "Winter Rucking Field Notes",
  subtitle: "Practical notes for cold-weather walks.",
  shortDescription: "Layering, footing, visibility, and route planning for ordinary winter rucks.",
  description: "A concise guide for making winter walking with weight safer and less miserable.",
  price: 12,
  currency: "EUR",
  category: "Field Notes",
  tags: ["Winter", "Safety", "Outdoor skills"],
  format: "PDF guide",
  deliveryMethod: "External checkout and digital delivery",
  checkoutUrl: "https://checkout.example.com/winter-rucking-notes",
  featured: false,
  status: "available",
  included: ["Layering checklist", "Visibility notes", "Route planning prompts"],
  outcomes: ["Prepare for cold weather without overpacking"],
  faq: [],
  updatedAt: "2026-06-17"
}
```

## 6. Status Behavior

`available`: visible in the listing and detail pages. If `checkoutUrl` is present, the CTA opens the
external checkout or download link.

`coming-soon`: visible in the listing and detail pages. The CTA is disabled and no checkout link is
rendered.

`hidden`: not listed. Direct slug access resolves to the resource-not-found state.

## 7. Replacing External Links With Stripe Checkout Later

When the site is ready for server-side payments:

1. Add a backend route such as `/api/create-checkout-session`.
2. Store canonical product IDs and Stripe price IDs outside the client bundle.
3. Use the Stripe server SDK only in the backend route.
4. Validate the requested product slug against server-side product data.
5. Create a Checkout Session and return `session.url`.
6. Update `StoreCTA` to call the backend route for `available` products.
7. Add success and cancellation pages.
8. Add webhook handling before relying on purchases for fulfillment or entitlement.

Do not add the Stripe SDK, secret keys, or webhook code to the static v1 module.

## 8. Future Gated PWA Access

Gated PWA access should be based on entitlements, not on whether a user reached a URL. A later
version could:

1. Complete checkout externally or through Stripe Checkout.
2. Receive a verified payment webhook.
3. Create or update a customer record.
4. Grant an entitlement for the purchased app/resource.
5. Send a secure activation or login flow.
6. Let the PWA verify active entitlements through an authenticated backend.

This is not implemented in v1.

## 9. Recommended Future Backend Tables

If a backend is added, likely tables are:

- `products`
- `customers`
- `orders`
- `entitlements`
- `digital_assets`
- `downloads`
- `webhook_events`
- `subscriptions`

These tables should not be added until the site has a real checkout, account, fulfillment, or app
access requirement.

## 10. Known Limitations and Next Steps

- This folder is currently a standalone Vite prototype, not the full website repository.
- The current route handling is client-side and intentionally dependency-free.
- Product images are optional; fallback covers are simple document-style panels.
- Placeholder checkout URLs must be replaced before public launch.
- Product data is bundled into the client and should not contain private fulfillment details.
- A real production integration should move these components into the existing site layout and
  replace the local header/footer with the site-wide versions.
