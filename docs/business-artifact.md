# Business artifact — Alex

The buyer, the user, and the person whose evening muntry is trying to give back.

---

## Who he is

**Alex Morgan** (he/him) — owner-operator of **Little Juniper Catering**, Subiaco, Perth WA.
Signature line: *"Alex · Little Juniper — Made for good gatherings."*

Modelled throughout the app: the profile row in the sidebar, the greeting on the board
("Good morning, Alex."), and the voice the AI drafts in
([anthropic.ts](../artifacts/api-server/src/routes/anthropic.ts)).

He is not a software buyer. He cooks, drives, plates, invoices and answers DMs — often the same
day. Admin happens at 10pm or not at all.

---

## The job to be done

> *"When an enquiry comes in while I'm on a job, I want it captured, answered and priced without me
> sitting down at a laptop, so I stop losing bookings to whoever replied first."*

Three sub-jobs, which are exactly the product's three features:

1. **Don't lose the lead.** Enquiries arrive on Instagram, WhatsApp, Facebook, email and the
   website form. Five inboxes, several tied to personal logins. Messages go unread for days.
2. **Turn it into a number.** Pricing is per-head, plus travel, plus add-ons, plus GST, minus a
   deposit — recalculated by hand in a spreadsheet for every enquiry.
3. **Get the money in.** Bank details pasted into a DM, no payment confirmation, manual chasing,
   manual reconciliation.

## The cost of the status quo

The admin isn't the business — it's the tax paid to run it. That tax shows up as:

- **Lost bookings** to whoever replied first
- **Unbilled hours** spent retyping the same quote
- **Late payments** because nobody enjoys chasing friends-of-friends for money
- **Compliance risk** from invoices that don't meet ATO tax-invoice requirements

> These are qualitative and drawn from the product's own framing — **not measured**. Quantifying
> them (enquiries per week, reply latency, win rate, average job value, days-to-payment) is the
> highest-value research still outstanding. See [Open questions](#open-questions).

---

## Why one page wins

The market has good single-purpose tools: a social inbox, an invoicing product, a payment gateway.
Alex would need three subscriptions, three logins, and manual copying between them — and the
copying is where the leads die.

muntry's wedge is **the seam, not the pieces**. The enquiry, the quote and the payment are one
object moving through one pipeline:

`New` → `Contacted` → `Quote sent` → `Paid` → `Done`

Secondary differentiators, both real in the product today:

- **Australian by default.** AUD, GST, ABN, PayID and ATO-compliant tax invoices — not bolted onto
  a US template.
- **Sounds like him.** Drafts are constrained to his tone and his menu, and he approves every send.

---

## Who it's for

| | |
|---|---|
| **Beachhead** | Boutique caterers and grazing-table businesses, 1–5 people, in Australian capital cities, taking most enquiries via Instagram |
| **Adjacent** | Any small service business that quotes per job — photographers, mobile beauty, trades, event hire |
| **Not for** | Businesses with fixed-price online checkout (no quoting step), or anyone large enough to employ an admin |

The catering focus is a starting wedge, not a ceiling — the capture → quote → pay flow is
industry-agnostic, but the templates and language are catering-specific on purpose. Being sharply
right for one trade beats being vaguely useful to all of them.

---

## How it makes money

**No free tier. No free trial.** Pricing is quoted per business over email — **huda@muntry.au**.

Rationale for the contact-first model at this stage:

- Every conversation is customer research the product cannot yet buy
- Setup involves connecting real accounts and loading a real menu — a human should be in the loop
- It avoids anchoring on a price before the value is proven
- It filters for businesses serious enough to have the conversation

The trade-off is honest: **it will not scale, and it costs conversions.** A visitor ready to buy at
11pm cannot. That is an acceptable price for learning, and should be revisited once the pricing
question is settled.

The landing page reflects this — the primary call to action is **Register now**, and pricing is a
contact card rather than a tier table.

> **Not yet decided:** the pricing model itself. Per-seat, per-invoice, percentage-of-payment and
> flat-monthly all have different incentives. Percentage-of-payment aligns muntry with Alex getting
> paid; flat-monthly is easier to explain to a business that dislikes surprises. Unresolved.

---

## What's built vs. what's claimed

The landing page markets the full three-feature flow. Current reality:

| Capability | Status |
|---|---|
| Kanban pipeline, conversation panel, settings | Built — demo at `/app` |
| AI reply drafting in Alex's voice | Built — `POST /api/draft-reply`, Anthropic |
| Menu, per-head pricing, add-ons, deposit settings | Built as UI |
| Unified multi-platform inbox | **Not built** — no live Instagram/WhatsApp/email integration |
| Invoice generation and delivery | **Not built** — shown as a designed panel only |
| Payment collection, deposits, reminders | **Not built** |
| Accounts, signup, billing | **Not built** — "Register now" is a `mailto:` |
| Persistence | Partial — `conversations` / `messages` tables exist; board uses hardcoded data |

This gap is the main risk to manage. The landing page describes the intended product, and the
demo shows one slice of it. **Any live launch needs the marketing claims trimmed to what ships**,
or early customers will arrive expecting invoicing and payments that don't exist yet.

---

## Open questions

1. **Pricing model** — per-seat, per-invoice, percentage of payment, or flat monthly?
2. **Baseline metrics** — enquiries per week, current reply latency, win rate, average job value.
   Nothing here is measured yet.
3. **Platform access** — Instagram and WhatsApp Business API access is the hardest technical and
   commercial dependency in the whole product. It gates feature #1.
4. **Payments** — who holds the merchant relationship, how deposits split from balances, and what
   happens on refunds and cancellations.
5. **Is "one page" the pitch, or is "reply first" the pitch?** They imply different products: the
   first is a consolidation play, the second is a speed play.
