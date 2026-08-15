import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ChevronDown,
  CreditCard,
  FileText,
  Globe,
  Inbox,
  Instagram,
  Mail,
  Menu,
  MessageCircle,
  MessagesSquare,
  Receipt,
  Send,
  ShieldCheck,
  Sparkles,
  Wallet,
  X,
  Zap,
} from 'lucide-react';

import '../landing.css';

// No signup flow exists in this app yet, so registration runs through email —
// swap this one constant for a route (e.g. '/register') once that page exists.
const REGISTER_HREF = 'mailto:huda@muntry.au?subject=Register%20for%20muntry';
const CONTACT_HREF = 'mailto:huda@muntry.au';

const CHANNELS = [
  { icon: Instagram, label: 'Instagram DMs' },
  { icon: MessageCircle, label: 'WhatsApp' },
  { icon: Mail, label: 'Email' },
  { icon: Globe, label: 'Website form' },
  { icon: MessagesSquare, label: 'Facebook' },
];

const NAV_LINKS = [
  { href: '#how', label: 'How it works' },
  { href: '#features', label: 'Features' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
];

const FAQS = [
  {
    q: 'Which platforms does muntry connect to?',
    a: 'Instagram and Facebook messages, WhatsApp Business, your email inbox, and the enquiry form on your own website. Every message lands in the same place, tagged with where it came from, so you stop swapping between five apps to answer one customer.',
  },
  {
    q: 'Do I need to change how I already work?',
    a: 'No. muntry sits on top of the accounts you already have — you keep your handles, your number and your email address. Customers message you exactly as they do today; you just answer from one page instead of five.',
  },
  {
    q: 'Are the invoices GST compliant?',
    a: 'Yes. Invoices include your ABN, sequential invoice numbers, the GST breakdown and the words "Tax Invoice", which is what the ATO requires. You can set your own deposit percentage, payment terms and travel or add-on fees.',
  },
  {
    q: 'How do customers pay?',
    a: 'Every invoice carries a Pay now button that accepts card, Apple Pay, Google Pay and PayID. The money settles into your own bank account, and the job moves itself to Paid the moment it clears — no reconciling by hand.',
  },
  {
    q: 'Is muntry only for caterers?',
    a: 'Catering is where we started, so the templates speak that language. The underlying flow — capture the lead, quote it, get paid — fits any small service business that quotes per job: photographers, mobile beauty, trades, event hire.',
  },
  {
    q: 'What happens to my data if I leave?',
    a: 'It stays yours. Export your contacts, conversations and invoices to CSV or PDF at any time, and close the account from Settings. No exit fees, no lock-in contract.',
  },
];

function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The app shell paints a cream body; the dark landing needs the document
  // behind it dark too, or overscroll flashes cream at the edges.
  useEffect(() => {
    document.body.classList.add('landing-dark');
    return () => document.body.classList.remove('landing-dark');
  }, []);

  return (
    <div className="landing">
      {/* ── Nav ─────────────────────────────────────────── */}
      <header className={stuck ? 'nav stuck' : 'nav'}>
        <div className="shell">
          <div className="nav-inner">
            <a className="logo" href="#top" data-testid="link-brand">
              <span className="logo-mark" />
              <span className="logo-word">
                muntry<span>.au</span>
              </span>
            </a>

            <nav className="nav-links">
              {NAV_LINKS.map((link) => (
                <a key={link.href} href={link.href} data-testid={`link-nav-${link.href.slice(1)}`}>
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="nav-actions">
              <a className="nav-signin" href="#top" data-testid="link-signin">
                Sign in
              </a>
              <a
                className="cta cta-primary cta-small"
                href={REGISTER_HREF}
                data-testid="button-nav-register"
              >
                Register now
              </a>
              <button
                className="nav-toggle"
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                data-testid="button-menu"
              >
                {menuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>

          <div className={menuOpen ? 'mobile-menu open' : 'mobile-menu'}>
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <Link className="cta cta-ghost" href="/app" onClick={() => setMenuOpen(false)}>
              See the demo
            </Link>
            <a className="cta cta-primary" href={REGISTER_HREF} data-testid="button-menu-register">
              Register now <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* ── Hero ──────────────────────────────────────── */}
        <section className="hero">
          <div className="shell hero-grid">
            <div>
              <span className="eyebrow-tag">
                <Sparkles size={11} /> One page. Every platform.
              </span>
              <h1>
                Every enquiry, quote and payment — on <em>one page</em>.
              </h1>
              <p className="hero-sub">
                Small businesses lose jobs in the gap between an Instagram DM and a paid invoice.
                muntry closes it: capture the lead, send the quote, get the money — without leaving
                the tab.
              </p>

              <div className="hero-ctas">
                <a
                  className="cta cta-primary"
                  href={REGISTER_HREF}
                  data-testid="button-hero-primary"
                >
                  Register now <ArrowRight size={16} />
                </a>
                <Link className="cta cta-ghost" href="/app" data-testid="button-hero-secondary">
                  See the demo
                </Link>
              </div>

              <div className="hero-note">
                <span>
                  <Check size={13} /> Works with the accounts you have
                </span>
                <span>
                  <Check size={13} /> Set up in 10 minutes
                </span>
                <span>
                  <Check size={13} /> Built for Australian businesses
                </span>
              </div>
            </div>

            {/* The "one page" mock */}
            <div style={{ position: 'relative' }}>
              <div className="mock">
                <div className="mock-bar">
                  <span className="mock-dot" />
                  <span className="mock-dot" />
                  <span className="mock-dot" />
                  <span className="mock-url">muntry.au/inbox</span>
                </div>

                <div className="mock-head">
                  <strong>Today's pipeline</strong>
                  <span>3 ACTIVE</span>
                </div>

                <div className="mock-steps">
                  <div className="mock-step">
                    <span className="mock-icon tint-pink">
                      <Inbox size={17} />
                    </span>
                    <span className="mock-body">
                      <strong>Priya — 60th birthday, 45 pax</strong>
                      <span>Came in from Instagram · 4 min ago</span>
                    </span>
                    <span className="mock-chip chip-pink">NEW LEAD</span>
                  </div>

                  <div className="mock-step">
                    <span className="mock-icon tint-amber">
                      <Receipt size={17} />
                    </span>
                    <span className="mock-body">
                      <strong>Northside Co — office lunch</strong>
                      <span>Invoice #1042 · $1,925.00 inc. GST</span>
                    </span>
                    <span className="mock-chip chip-amber">QUOTE SENT</span>
                  </div>

                  <div className="mock-step">
                    <span className="mock-icon tint-green">
                      <Wallet size={17} />
                    </span>
                    <span className="mock-body">
                      <strong>Hannah — engagement grazing table</strong>
                      <span>Deposit cleared · settles tomorrow</span>
                    </span>
                    <span className="mock-chip chip-green">PAID</span>
                  </div>
                </div>

                <div className="mock-flow">
                  LEAD <ArrowRight size={11} /> INVOICE <ArrowRight size={11} /> PAID
                </div>
              </div>

              <div className="float-card float-lead">
                <span className="float-badge tint-pink">
                  <Instagram size={15} />
                </span>
                <span className="float-copy">
                  <strong>New DM captured</strong>
                  <span>NO REPLY MISSED</span>
                </span>
              </div>

              <div className="float-card float-paid">
                <span className="float-badge tint-green">
                  <BadgeCheck size={15} />
                </span>
                <span className="float-copy">
                  <strong>$1,925.00 paid</strong>
                  <span>CARD · 2 MIN AGO</span>
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── Channels ──────────────────────────────────── */}
        <section className="channels">
          <div className="shell">
            <p className="channels-label">Everything your customers already use</p>
            <div className="channels-row">
              {CHANNELS.map(({ icon: Icon, label }) => (
                <span className="channel-pill" key={label}>
                  <Icon size={15} /> {label}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── How it works: the three features ──────────── */}
        <section className="section" id="how">
          <div className="shell">
            <div className="section-head">
              <span className="eyebrow-tag teal-tone">Three steps, one page</span>
              <h2>From "hey, are you free?" to money in the bank</h2>
              <p>
                Most tools do one piece and hand you back to the spreadsheet. muntry runs the whole
                job end to end, so nothing falls through the cracks between apps.
              </p>
            </div>

            <div className="features">
              {/* 1 — Lead capture */}
              <article className="feature">
                <div className="feature-copy">
                  <span className="feature-step step-1">
                    <b>1</b> Lead capture
                  </span>
                  <h3>Every enquiry lands in one inbox</h3>
                  <p>
                    Instagram, WhatsApp, Facebook, email and your website form all pour into a single
                    tray — tagged by source, sorted by urgency, and never sitting unread because you
                    were logged into the wrong account.
                  </p>
                  <ul className="feature-list">
                    <li>
                      <Check size={15} /> One tray for every platform, with the source kept on the
                      card
                    </li>
                    <li>
                      <Check size={15} /> Event date, headcount and budget pulled out of the message
                      automatically
                    </li>
                    <li>
                      <Check size={15} /> A colour-coded board so you can see what needs a reply at a
                      glance
                    </li>
                    <li>
                      <Check size={15} /> Draft replies in your own tone, ready to send in a tap
                    </li>
                  </ul>
                </div>

                <div className="panel">
                  <div className="panel-head">
                    <span>Unified inbox</span>
                    <span className="panel-live">
                      <i /> LIVE
                    </span>
                  </div>
                  <div className="lead-row">
                    <span className="lead-avatar alt">PR</span>
                    <span className="lead-copy">
                      <strong>Priya Raman</strong>
                      <span>"Do you cater 60th birthdays? Around 45 people…"</span>
                    </span>
                    <span className="lead-src">
                      <Instagram size={13} />
                    </span>
                  </div>
                  <div className="lead-row">
                    <span className="lead-avatar">NC</span>
                    <span className="lead-copy">
                      <strong>Northside Co</strong>
                      <span>"Monthly office lunch — can you quote 30 pax?"</span>
                    </span>
                    <span className="lead-src tint-green">
                      <Mail size={13} />
                    </span>
                  </div>
                  <div className="lead-row">
                    <span className="lead-avatar alt2">HW</span>
                    <span className="lead-copy">
                      <strong>Hannah W.</strong>
                      <span>"Grazing table for an engagement, 14 Sept?"</span>
                    </span>
                    <span className="lead-src tint-amber">
                      <MessageCircle size={13} />
                    </span>
                  </div>
                </div>
              </article>

              {/* 2 — Generate invoice */}
              <article className="feature">
                <div className="feature-copy">
                  <span className="feature-step step-2">
                    <b>2</b> Generate invoice
                  </span>
                  <h3>Turn the conversation into a quote</h3>
                  <p>
                    Your menu, per-head pricing, minimum spend and travel fee are already saved.
                    Pick the items, and muntry does the maths, adds GST and your ABN, and produces a
                    tax invoice you'd be happy to put your name on.
                  </p>
                  <ul className="feature-list">
                    <li>
                      <Check size={15} /> Prices pulled from your saved menu — no retyping per
                      enquiry
                    </li>
                    <li>
                      <Check size={15} /> GST, ABN and sequential numbering handled for you
                    </li>
                    <li>
                      <Check size={15} /> Deposits and payment terms set once, applied every time
                    </li>
                    <li>
                      <Check size={15} /> Send it back down the same thread the enquiry arrived on
                    </li>
                  </ul>
                </div>

                <div className="panel">
                  <div className="panel-head">
                    <span>Tax invoice</span>
                    <span>#1042</span>
                  </div>
                  <div className="inv-title">
                    <strong>Northside Co</strong>
                    <span>DUE 14 SEPT</span>
                  </div>
                  <div className="inv-line">
                    <span>
                      Grazing table — 30 pax
                      <small>$40.00 per head</small>
                    </span>
                    <b>$1,200.00</b>
                  </div>
                  <div className="inv-line">
                    <span>
                      Dessert platter
                      <small>Per event</small>
                    </span>
                    <b>$380.00</b>
                  </div>
                  <div className="inv-line">
                    <span>
                      Delivery &amp; setup
                      <small>Inner north</small>
                    </span>
                    <b>$170.00</b>
                  </div>
                  <div className="inv-line">
                    <span>GST 10%</span>
                    <b>$175.00</b>
                  </div>
                  <div className="inv-total">
                    <span>Total inc. GST</span>
                    <b>$1,925.00</b>
                  </div>
                  <div className="inv-actions">
                    <span className="inv-btn quiet">
                      <FileText size={13} /> Preview
                    </span>
                    <span className="inv-btn solid">
                      <Send size={13} /> Send invoice
                    </span>
                  </div>
                </div>
              </article>

              {/* 3 — Get paid */}
              <article className="feature">
                <div className="feature-copy">
                  <span className="feature-step step-3">
                    <b>3</b> Get paid
                  </span>
                  <h3>Money in, chasing out</h3>
                  <p>
                    Every invoice carries a Pay now button — card, Apple Pay, Google Pay or PayID.
                    Payment lands in your own account, the job moves itself to Paid, and the polite
                    reminders you never get around to sending go out on their own.
                  </p>
                  <ul className="feature-list">
                    <li>
                      <Check size={15} /> Pay now on every invoice, on any device
                    </li>
                    <li>
                      <Check size={15} /> Deposit up front, balance on the day — automatically split
                    </li>
                    <li>
                      <Check size={15} /> Overdue reminders send themselves, so you don't have to ask
                      twice
                    </li>
                    <li>
                      <Check size={15} /> Paid, pending and overdue totals visible on the same page
                    </li>
                  </ul>
                </div>

                <div className="panel">
                  <div className="panel-head">
                    <span>Payment received</span>
                    <span className="panel-live">
                      <i /> CLEARED
                    </span>
                  </div>
                  <div className="paid-hero">
                    <span className="paid-badge">
                      <BadgeCheck size={26} />
                    </span>
                    <strong>$1,925.00</strong>
                    <span className="paid-sub">Northside Co · Invoice #1042 · Paid in full</span>
                  </div>
                  <div className="paid-methods">
                    <span>VISA</span>
                    <span>MASTERCARD</span>
                    <span>AMEX</span>
                    <span>APPLE PAY</span>
                    <span>GOOGLE PAY</span>
                    <span>PAYID</span>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ── Bento features ────────────────────────────── */}
        <section className="section" id="features">
          <div className="shell">
            <div className="section-head">
              <span className="eyebrow-tag">Why one page wins</span>
              <h2>Fewer tabs. Fewer dropped jobs.</h2>
              <p>
                The admin isn't the business — it's the tax you pay to run it. muntry keeps that tax
                small.
              </p>
            </div>

            <div className="bento">
              <article className="bento-card wide">
                <div>
                  <span className="bento-icon">
                    <Zap size={19} />
                  </span>
                  <h3>Reply in minutes, not days</h3>
                  <p>
                    The first business to answer usually wins the booking. muntry puts every new
                    enquiry in front of you the moment it arrives, with a draft reply already
                    written — so a lead never goes cold while you're on a job.
                  </p>
                </div>
              </article>

              <article className="bento-card">
                <span className="bento-icon">
                  <ShieldCheck size={19} />
                </span>
                <h3>Australian by default</h3>
                <p>
                  AUD, GST, ABN and PayID handled properly — not bolted onto a US template as an
                  afterthought.
                </p>
              </article>

              <article className="bento-card">
                <span className="bento-icon">
                  <Inbox size={19} />
                </span>
                <h3>Nothing gets lost</h3>
                <p>
                  Message history, event details, quotes and payments all live on the one customer
                  card.
                </p>
              </article>

              <article className="bento-card">
                <span className="bento-icon">
                  <CreditCard size={19} />
                </span>
                <h3>Your bank, your money</h3>
                <p>
                  Payouts settle straight into your own account. No holding balance, no waiting on a
                  weekly cycle.
                </p>
              </article>

              <article className="bento-card">
                <span className="bento-icon">
                  <Sparkles size={19} />
                </span>
                <h3>Sounds like you</h3>
                <p>
                  Drafts learn your tone and your menu, so replies read like you wrote them — because
                  you approve every one.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* ── Pricing ───────────────────────────────────── */}
        <section className="section" id="pricing">
          <div className="shell">
            <div className="section-head">
              <span className="eyebrow-tag teal-tone">Pricing</span>
              <h2>Let's work out what suits your business</h2>
              <p>
                Every business runs differently — different platforms, different volumes, different
                menus. Tell me what you need and I'll put together a plan that fits.
              </p>
            </div>

            <div className="price-contact">
              <span className="price-contact-icon">
                <Mail size={22} />
              </span>
              <h3>Email me for pricing</h3>
              <p>
                Tell me a bit about your business and I'll come back with a quote — plus answers to
                anything you want to know about getting set up.
              </p>
              <a
                className="cta cta-primary"
                href={CONTACT_HREF}
                data-testid="link-pricing-email"
              >
                huda@muntry.au <ArrowRight size={16} />
              </a>
              <p className="price-contact-note">BASED IN AUSTRALIA · PRICES IN AUD</p>
            </div>
          </div>
        </section>

        {/* ── FAQ ───────────────────────────────────────── */}
        <section className="section" id="faq">
          <div className="shell">
            <div className="section-head">
              <span className="eyebrow-tag">Questions</span>
              <h2>The things people ask first</h2>
            </div>

            <div className="faq">
              {FAQS.map((item) => (
                <details key={item.q} data-testid={`faq-${item.q.slice(0, 14)}`}>
                  <summary>
                    {item.q}
                    <ChevronDown size={17} />
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ── Closing CTA ───────────────────────────────── */}
        <section className="closer">
          <div className="shell">
            <div className="closer-card">
              <span className="eyebrow-tag on-dark">Get started</span>
              <h2>Put your whole business on one page</h2>
              <p>
                Connect your platforms, load your menu, and take the next enquiry from message to
                money without opening another app.
              </p>
              <div className="closer-ctas">
                <a
                  className="cta cta-primary"
                  href={REGISTER_HREF}
                  data-testid="button-closer-primary"
                >
                  Register now <ArrowRight size={16} />
                </a>
                <Link className="cta cta-ghost" href="/app" data-testid="button-closer-secondary">
                  See the demo
                </Link>
              </div>
              <p className="closer-note">PRICING BY EMAIL · HUDA@MUNTRY.AU</p>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ──────────────────────────────────────── */}
      <footer className="footer">
        <div className="shell">
          <div className="footer-grid">
            <div className="footer-brand">
              <span className="logo">
                <span className="logo-mark" />
                <span className="logo-word">
                  muntry<span>.au</span>
                </span>
              </span>
              <p>
                One page for small Australian businesses to capture leads, send invoices and get
                paid.
              </p>
            </div>

            <div className="footer-col">
              <h4>Product</h4>
              <ul>
                <li>
                  <a href="#how">How it works</a>
                </li>
                <li>
                  <a href="#features">Features</a>
                </li>
                <li>
                  <a href="#pricing">Pricing</a>
                </li>
                <li>
                  <Link href="/app">Live demo</Link>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Company</h4>
              <ul>
                <li>
                  <a href="#top">About</a>
                </li>
                <li>
                  <a href="#faq">FAQ</a>
                </li>
                <li>
                  <a href={CONTACT_HREF}>huda@muntry.au</a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <h4>Legal</h4>
              <ul>
                <li>
                  <a href="#top">Privacy</a>
                </li>
                <li>
                  <a href="#top">Terms</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-base">
            <span>© {new Date().getFullYear()} muntry.au — Made in Australia.</span>
            <span>All prices in AUD and include GST.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Landing;
