# ShipStation integration (Veracue Labs)

Paid orders are pushed to ShipStation (one shared account with other sites), into **this site's own store**. Staff buy the
label in ShipStation; ShipStation tells the site, which marks the order shipped, stores carrier + tracking and sends the
customer the site's own "has shipped" email. International orders are never pushed; they are held for manual shipping.
Code: `src/lib/shipstation/`. Per-site settings (brand, order-key prefix `vcl`, staff email, package weights) are in
`src/lib/shipstation/config.ts`. Ported from the 99 Purity Peptides implementation, where it has run on real orders.

## Flow

1. **Checkout** stamps every new order `shipstationSyncStatus = pending`.
2. **Paid** (Stripe, VeracuePay, a free order, or an admin marking Zelle/Amex/etc. paid) runs `finalizeOrder`, whose last
   step is `pushOrderToShipStation` (idempotent: `orderKey = vcl-<order id>`).
3. **Label bought in ShipStation** fires `SHIP_NOTIFY` to `/api/webhooks/shipstation?token=...` (token derived from
   `SHIPSTATION_API_SECRET`). Only orders whose key starts with `vcl-` are touched; other sites' orders are ignored.
4. **Cron** `/api/cron/shipstation-sync` (every 30 min) retries failed pushes and records shipments the webhook missed.
5. **Refund / cancel before shipping** cancels the ShipStation order (or emails staff if a label already exists).

## Order sidebar

The ShipStation fields (status, id, error, attempts, carrier, tracking number, ship date) and **Finalized** are
system-written and read-only on purpose: the admin form re-submits every field it loaded, so a stale page would
otherwise overwrite them. To retry an order (e.g. after fixing an address), tick **Send to ShipStation again** and Save.

Statuses: empty = order from before the integration (never sent); Waiting to send; Sent to ShipStation; Failed (will
retry, up to 6 times, then staff are emailed); Ship manually (international / bad address: ship by hand, staff are
emailed); Not sent (refunded, or already shipped by hand); Cancelled in ShipStation.

## Setup / deploy checklist

1. In ShipStation create this site's manual store (Selling Channels > Store Setup > Connect a Store or Marketplace) and
   note its id (`GET /stores`).
2. Vercel (Production only): `SHIPSTATION_API_KEY`, `SHIPSTATION_API_SECRET` (same V1 pair as the other sites),
   `SHIPSTATION_STORE_ID` (this site's store id), and `CRON_SECRET` (the cron refuses to run without it).
3. Add the new columns to the database BEFORE deploying the code (migration `20261126_120000_add_order_shipstation_fields`).
   **Do NOT run `payload migrate` on this project.** Its `payload_migrations` table holds only the `dev` marker: the schema was
   built by dev-mode auto-push, so migrate would try to run all 31 historical migrations (including
   `convert_cents_to_dollars`) against tables that already exist. Apply ONLY the ShipStation migration, in one transaction
   with a dry run first (see the session notes / ask for the helper script), and record it in `payload_migrations`.
4. Deploy, then register the webhook for this site's store:
   `pnpm shipstation-webhook --base-url https://veracuelabs.com --store-id <store id>` (dry run), then add `--apply`.
   The script only ever touches webhooks that belong to this site's address.
5. Verify with one real paid order, then void the label for the postage.

## Tests

- `tests/int/shipstation.int.spec.ts` and `tests/int/shipstation.hooks.int.spec.ts`: no network, no database (always safe).
  (This project's test setup sets `DISABLE_OUTBOUND_EMAIL=true`; the unit spec switches it off inside the spec only because its
  mailer is a recording stub, so no real mail can leave.)
- `SS_LIVE_TEST=yes-write-to-live-shipstation npx vitest run tests/int/shipstation.live.int.spec.ts`: this code against
  the real ShipStation account (needs the three SHIPSTATION_ variables in `.env.local`). It creates and deletes
  clearly-labelled `ZZ-TEST-SS` orders; it does not touch the database.
