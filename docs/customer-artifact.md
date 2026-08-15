# Customer artifact — Maya

The person on the *other* end of the enquiry. Maya never logs into muntry, never sees the brand,
and never knows the product exists. She is the reason it has to work.

> Designing for Maya means designing for someone who will judge the business by how fast and how
> warmly it replies — not by the software behind it.

---

## Who she is

**Maya Thompson** (she/her) — `@mayathompson` on Instagram.

Modelled in [App.tsx](../artifacts/muntry-catering-inbox/src/App.tsx) as `maya-01`, the first card
on the board.

| | |
|---|---|
| Channel | Instagram DM |
| Occasion | Her mum's 60th |
| Guests | 42 |
| Date | Saturday 16 November |
| Location | Subiaco, WA |
| Brief | "Long lunch · seasonal sharing" — nothing too formal |
| Enquiry value | $2,860 |
| Urgency | Urgent |

## How she arrives

She found the business through a **pasta reel** — not a search engine, not a directory. She is
already warm, already sold on the aesthetic, and messaging on the platform where she found them.

Her opening messages, verbatim from the demo data:

> "Hi! I found you through the gorgeous pasta reel. Would love to know if you can do a long lunch
> for 42 people on Saturday 16 November?"
>
> "We are thinking seasonal sharing plates, nothing too formal. It is for my mum's 60th in Subiaco."

Note what she does *not* do: she does not fill in a form, state a budget, ask about GST, or use the
word "catering". Everything the business needs — date, headcount, style, suburb — is buried in
casual prose across two messages.

---

## What she needs

1. **A fast reply.** She is messaging three or four caterers this evening. The first warm,
   competent answer usually wins.
2. **To be understood without repeating herself.** She has already given the date, the number and
   the vibe. Being asked "how many guests?" reads as not having been read.
3. **A price she can act on.** A number, what it includes, and how to lock it in.
4. **To pay the way she pays for everything else.** Phone, card or PayID, in one tap, without a
   bank transfer form.
5. **Not to be chased or to have to chase.** She will forget the balance; a polite automatic
   reminder is a service, not a nag.

## What loses her

| Failure | Why it happens today |
|---|---|
| No reply for two days | The DM sat unread behind a personal account login |
| "Can you remind me of the date?" | Details lived in a thread nobody transcribed |
| A quote as a photo of a spreadsheet | No invoicing tool in the workflow |
| Bank details pasted as plain text | No payment link |
| Being asked twice for the deposit | No record of what was paid |

Every one of these is an *admin* failure that Maya experiences as a *hospitality* failure.

---

## Her journey through the pipeline

muntry's stages are named from the business's side, but each one is a promise to Maya:

| Stage | What Alex sees | What Maya experiences |
|---|---|---|
| **New** | Card appears in the tray, source tagged, details extracted | Her message was received |
| **Contacted** | Draft reply pre-written in Alex's tone, sent from the same thread | A warm, specific answer — fast |
| **Quote sent** | Menu items priced, GST and travel added, invoice #1042 issued | A real tax invoice, itemised, with a total |
| **Paid** | Deposit clears, card moves itself | One tap on Pay now; done |
| **Done** | Event completed, history retained | She was never chased, and can rebook next year |

The design goal is that **Maya cannot tell muntry exists**. Replies arrive in the thread she
started, signed by Alex, in Alex's voice. The software is invisible; only the responsiveness shows.

---

## Design implications

- **Reply latency is the product metric that matters most.** Everything in the inbox — the single
  tray, the urgency chip, the pre-drafted reply — exists to shorten the gap between Maya's message
  and Alex's answer.
- **Parse, don't ask.** Date, headcount, budget and location are extracted from prose onto the
  card, because making Alex re-ask is what makes Maya feel unheard.
- **Reply in-channel.** She messaged on Instagram; the answer must arrive on Instagram. Moving her
  to email is friction that costs the booking.
- **Drafts must sound like Alex, not like software.** The
  [draft-reply prompt](../artifacts/api-server/src/routes/anthropic.ts) constrains output to 2–4
  sentences, conversational, matching her energy, signed "Alex". Alex approves every send — the AI
  never messages Maya directly.
- **Payment must be one tap on a phone.** She is likely reading this on a phone, at night, between
  other things.

---

## Open questions

Unvalidated assumptions — worth testing with real customers before building further:

- Would Maya rather receive a quote as a link, a PDF, or a message in-thread?
- Does a deposit request early in the conversation cost bookings, or qualify them?
- How long is "too slow"? The two-hour and two-day cases are obvious; the boundary is not.
- Does she want a booking confirmation she can forward to family, or is the invoice enough?
