import { type CSSProperties, type ReactNode, useMemo, useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/error-boundary';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import Landing from '@/pages/landing';
import NotFound from '@/pages/not-found';
import {
  ArrowLeft,
  Bell,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  DollarSign,
  Filter,
  Inbox,
  Instagram,
  Link2,
  Loader2,
  MapPin,
  Menu,
  MessageCircle,
  MoreHorizontal,
  MoveRight,
  PanelLeftClose,
  PanelLeftOpen,
  Plus,
  Receipt,
  Search,
  Send,
  Settings2,
  Sparkles,
  StickyNote,
  Trash2,
  UtensilsCrossed,
  UserRound,
  Users,
  Wand2,
  X,
  Zap,
} from 'lucide-react';
import {
  Link,
  Route,
  Switch,
  useLocation,
  Router as WouterRouter,
} from 'wouter';

const queryClient = new QueryClient();

type Stage = 'new' | 'contacted' | 'quote' | 'paid' | 'done';

type MenuItem = { id: string; name: string; description: string; pricePerHead: number };
type PricingSettings = { minGuests: number; minSpend: number; depositPercent: number; travelFee: number };
type AddOnService = { id: string; name: string; unit: 'per person' | 'per event' | 'per hour'; price: number };

type Enquiry = {
  id: string;
  name: string;
  initials: string;
  handle: string;
  channel: 'Instagram' | 'Email';
  stage: Stage;
  eventDate: string;
  dateLabel: string;
  guests: number;
  menu: string;
  location: string;
  value: number;
  urgency: 'Urgent' | 'This week' | 'On track';
  lastMessage: string;
  time: string;
  messages: { from: 'customer' | 'muntry'; text: string; time: string }[];
  note?: string;
};

const stageMeta: { id: Stage; label: string; detail: string; tone: string }[] = [
  { id: 'new', label: 'New', detail: 'Needs a reply', tone: 'coral' },
  { id: 'contacted', label: 'Contacted', detail: 'In conversation', tone: 'blue' },
  { id: 'quote', label: 'Quote sent', detail: 'Awaiting decision', tone: 'amber' },
  { id: 'paid', label: 'Paid', detail: 'Locked in', tone: 'green' },
  { id: 'done', label: 'Done', detail: 'Past events', tone: 'violet' },
];

const starterEnquiries: Enquiry[] = [
  {
    id: 'maya-01',
    name: 'Maya Thompson',
    initials: 'MT',
    handle: '@mayathompson',
    channel: 'Instagram',
    stage: 'new',
    eventDate: '2024-11-16',
    dateLabel: 'Sat 16 Nov',
    guests: 42,
    menu: 'Long lunch · seasonal sharing',
    location: 'Subiaco, WA',
    value: 2860,
    urgency: 'Urgent',
    lastMessage: 'Would love to know if you can do a long lunch for 42?',
    time: '8m ago',
    messages: [
      { from: 'customer', text: 'Hi! I found you through the gorgeous pasta reel. Would love to know if you can do a long lunch for 42 people on Saturday 16 November?', time: '10:14 am' },
      { from: 'customer', text: 'We are thinking seasonal sharing plates, nothing too formal. It is for my mum’s 60th in Subiaco.', time: '10:15 am' },
    ],
  },
  {
    id: 'oliver-02',
    name: 'Oliver Chen',
    initials: 'OC',
    handle: '@oliverchen',
    channel: 'Instagram',
    stage: 'new',
    eventDate: '2024-11-30',
    dateLabel: 'Sat 30 Nov',
    guests: 18,
    menu: 'Canapés · rooftop drinks',
    location: 'Cottesloe, WA',
    value: 1540,
    urgency: 'This week',
    lastMessage: 'Do you have availability for a rooftop birthday?',
    time: '34m ago',
    messages: [
      { from: 'customer', text: 'Hello! Do you have availability for a rooftop birthday in Cottesloe on the 30th? Around 18 people, mostly canapés and drinks.', time: '9:48 am' },
    ],
  },
  {
    id: 'priya-03',
    name: 'Priya Nair',
    initials: 'PN',
    handle: '@priyanair.studio',
    channel: 'Email',
    stage: 'contacted',
    eventDate: '2024-12-07',
    dateLabel: 'Sat 7 Dec',
    guests: 75,
    menu: 'South Indian feast · vegan',
    location: 'Leederville, WA',
    value: 4980,
    urgency: 'On track',
    lastMessage: 'Thank you, this sounds exactly like the feeling we want.',
    time: '2h ago',
    messages: [
      { from: 'customer', text: 'We are planning a studio opening in Leederville for 75 guests. Could you share a menu with a strong South Indian and vegan point of view?', time: 'Yesterday' },
      { from: 'muntry', text: 'Absolutely, Priya. I have pencilled in 7 December and will send over a first menu this afternoon. The jackfruit biryani is a favourite for this kind of gathering.', time: 'Yesterday' },
      { from: 'customer', text: 'Thank you, this sounds exactly like the feeling we want.', time: '2h ago' },
    ],
  },
  {
    id: 'tom-04',
    name: 'Tom Alvarez',
    initials: 'TA',
    handle: '@tom.alvarez',
    channel: 'Instagram',
    stage: 'quote',
    eventDate: '2024-11-23',
    dateLabel: 'Sat 23 Nov',
    guests: 55,
    menu: 'Wood-fired dinner · dessert',
    location: 'Fremantle, WA',
    value: 3675,
    urgency: 'This week',
    lastMessage: 'The quote looks great — can we add one more dessert?',
    time: 'Yesterday',
    messages: [
      { from: 'customer', text: 'It is a 55-person engagement dinner in Fremantle on 23 November. We love the wood-fired menu on your site.', time: 'Mon' },
      { from: 'muntry', text: 'Hi Tom, your tailored quote is ready. I have included family-style starters, wood-fired mains and the olive oil cake you mentioned.', time: 'Mon' },
      { from: 'customer', text: 'The quote looks great — can we add one more dessert? Maybe the chocolate tart as well?', time: 'Yesterday' },
    ],
  },
  {
    id: 'sienna-05',
    name: 'Sienna Walsh',
    initials: 'SW',
    handle: '@siennawalsh',
    channel: 'Email',
    stage: 'paid',
    eventDate: '2024-11-09',
    dateLabel: 'Sat 9 Nov',
    guests: 32,
    menu: 'Garden lunch · grazing table',
    location: 'Claremont, WA',
    value: 2240,
    urgency: 'On track',
    lastMessage: 'Deposit is through. We cannot wait.',
    time: '2d ago',
    messages: [
      { from: 'customer', text: 'The garden lunch menu for 32 sounds perfect for our Claremont garden.', time: 'Tue' },
      { from: 'muntry', text: 'Wonderful. I have sent the booking details and a simple run sheet for the day.', time: 'Tue' },
      { from: 'customer', text: 'Deposit is through. We cannot wait.', time: '2d ago' },
    ],
  },
  {
    id: 'ethan-06',
    name: 'Ethan Brooks',
    initials: 'EB',
    handle: '@ethanbrooks',
    channel: 'Instagram',
    stage: 'done',
    eventDate: '2024-10-26',
    dateLabel: 'Sat 26 Oct',
    guests: 64,
    menu: 'Wedding feast · late night snack',
    location: 'The Flour Factory, Perth',
    value: 6120,
    urgency: 'On track',
    lastMessage: 'You made the whole night feel effortless. Thank you.',
    time: '12d ago',
    messages: [
      { from: 'customer', text: 'You made the whole night feel effortless. Thank you.', time: '12d ago' },
      { from: 'muntry', text: 'It was a pleasure, Ethan. Hope there are still a few slices of pavlova left for tomorrow.', time: '12d ago' },
    ],
  },
];

const formatCurrency = (value: number) => `$${value.toLocaleString('en-AU')}`;

function Logo() {
  return (
    // Links home so the demo isn't a dead end from the landing page.
    <Link className="brand-lockup" href="/" data-testid="brand-muntry">
      <div className="brand-mark" aria-hidden="true"><span /></div>
      <div>
        <div className="brand-name">muntry<span>.au</span></div>
        <div className="brand-caption">catering inbox</div>
      </div>
    </Link>
  );
}

function Avatar({ enquiry, small = false }: { enquiry: Enquiry; small?: boolean }) {
  return (
    <div className={`avatar ${small ? 'avatar-small' : ''}`} style={{ '--avatar-hue': `${enquiry.name.length * 17}deg` } as CSSProperties} data-testid={`avatar-${enquiry.id}`}>
      {enquiry.initials}
    </div>
  );
}

function StagePill({ stage }: { stage: Stage }) {
  const meta = stageMeta.find((item) => item.id === stage) ?? stageMeta[0];
  return <span className={`stage-pill stage-${meta.tone}`} data-testid={`status-${stage}`}>{meta.label}</span>;
}

function EnquiryCard({ enquiry, onOpen, onMove }: { enquiry: Enquiry; onOpen: () => void; onMove: (stage: Stage) => void }) {
  const currentIndex = stageMeta.findIndex((item) => item.id === enquiry.stage);
  const nextStage = stageMeta[currentIndex + 1];
  return (
    <article className="enquiry-card" onClick={onOpen} data-testid={`card-enquiry-${enquiry.id}`}>
      <div className="card-topline">
        <div className="person">
          <Avatar enquiry={enquiry} small />
          <div>
            <div className="person-name">{enquiry.name}</div>
            <div className="person-handle">{enquiry.handle}</div>
          </div>
        </div>
        <button className="icon-button subtle" aria-label={`More actions for ${enquiry.name}`} onClick={(event) => event.stopPropagation()} data-testid={`button-more-${enquiry.id}`}><MoreHorizontal size={16} /></button>
      </div>
      <p className="card-message">{enquiry.lastMessage}</p>
      <div className="card-tags">
        <span className="data-chip"><CalendarDays size={13} />{enquiry.dateLabel}</span>
        <span className="data-chip"><Users size={13} />{enquiry.guests}</span>
        {enquiry.urgency === 'Urgent' && <span className="urgency-chip"><Zap size={12} />Urgent</span>}
      </div>
      <div className="card-bottom">
        <div className="value-line"><DollarSign size={14} />{formatCurrency(enquiry.value)} <span>est.</span></div>
        <span className="card-time">{enquiry.time}</span>
      </div>
      {nextStage && (
        <button className="advance-button" onClick={(event) => { event.stopPropagation(); onMove(nextStage.id); }} data-testid={`button-advance-${enquiry.id}`}>
          Move to {nextStage.label}<MoveRight size={14} />
        </button>
      )}
    </article>
  );
}

function MiniCalendar({ enquiries }: { enquiries: Enquiry[] }) {
  const [viewDate, setViewDate] = useState(new Date(2024, 10, 1)); // Nov 2024

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const eventMap = useMemo(() => {
    const map = new Map<string, Stage>();
    enquiries.forEach((e) => map.set(e.eventDate, e.stage));
    return map;
  }, [enquiries]);

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let i = 1; i <= daysInMonth; i++) cells.push(i);

  const pad = (n: number) => String(n).padStart(2, '0');
  const dateKey = (day: number) => `${year}-${pad(month + 1)}-${pad(day)}`;
  const monthLabel = viewDate.toLocaleDateString('en-AU', { month: 'short', year: 'numeric' });

  return (
    <div className="mini-calendar" data-testid="mini-calendar">
      <div className="mini-cal-header">
        <button className="icon-button mini-cal-nav" onClick={() => setViewDate(new Date(year, month - 1, 1))} aria-label="Previous month"><ChevronLeft size={13} /></button>
        <span className="mini-cal-title">{monthLabel}</span>
        <button className="icon-button mini-cal-nav" onClick={() => setViewDate(new Date(year, month + 1, 1))} aria-label="Next month"><ChevronRight size={13} /></button>
      </div>
      <div className="mini-cal-grid">
        {['S','M','T','W','T','F','S'].map((d, i) => (
          <span className="mini-cal-dow" key={i}>{d}</span>
        ))}
        {cells.map((day, i) => {
          const stage = day ? eventMap.get(dateKey(day)) : undefined;
          return (
            <span
              key={i}
              className={`mini-cal-day${!day ? ' empty' : ''}${stage ? ` event-day stage-dot-${stage}` : ''}`}
            >
              {day ?? ''}
              {stage && <span className="cal-event-dot" />}
            </span>
          );
        })}
      </div>
      {[...eventMap.entries()]
        .filter(([k]) => k.startsWith(`${year}-${pad(month + 1)}`))
        .slice(0, 3)
        .map(([dateStr, stage]) => {
          const enq = enquiries.find((e) => e.eventDate === dateStr);
          if (!enq) return null;
          const day = parseInt(dateStr.split('-')[2], 10);
          return (
            <div className={`cal-event-row cal-row-${stage}`} key={dateStr}>
              <span className="cal-row-dot" /><span className="cal-row-day">{day}</span><span className="cal-row-name">{enq.name.split(' ')[0]}</span><span className="cal-row-guests">{enq.guests}p</span>
            </div>
          );
        })}
    </div>
  );
}

function Sidebar({ activeView, setActiveView, collapsed, setCollapsed, onConnect, enquiries }: { activeView: string; setActiveView: (view: string) => void; collapsed: boolean; setCollapsed: (value: boolean) => void; onConnect: () => void; enquiries: Enquiry[] }) {
  return (
    <aside className={`sidebar ${collapsed ? 'sidebar-collapsed' : ''}`} data-testid="sidebar">
      <div className="sidebar-head"><Logo /><button className="icon-button sidebar-collapse" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? 'Expand navigation' : 'Collapse navigation'} data-testid="button-toggle-sidebar">{collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}</button></div>
      <div className="workspace-switcher"><div className="workspace-avatar">L</div><div className="workspace-copy"><strong>Little Juniper</strong><span>Subiaco · Perth</span></div><ChevronDown size={15} /></div>
      <nav className="primary-nav">
        <div className="nav-label">Workspace</div>
        <button className={`nav-item ${activeView === 'inbox' ? 'active' : ''}`} onClick={() => setActiveView('inbox')} data-testid="button-nav-inbox"><Inbox size={18} /><span>Inbox & board</span><b>6</b></button>
        <button className={`nav-item ${activeView === 'settings' ? 'active' : ''}`} onClick={() => setActiveView('settings')} data-testid="button-nav-settings"><Settings2 size={18} /><span>Business settings</span></button>
      </nav>
      <MiniCalendar enquiries={enquiries} />
      <div className="sidebar-bottom">
        <div className="connection-mini"><span className="connection-dot" /><div><strong>Instagram</strong><span>Prototype mode</span></div><Link2 size={15} /></div>
        <button className="connect-link" onClick={onConnect} data-testid="button-connect-sidebar"><Instagram size={16} /> Connect Instagram</button>
        <div className="profile-row"><div className="profile-avatar">AM</div><div><strong>Alex Morgan</strong><span>Owner</span></div><MoreHorizontal size={16} /></div>
      </div>
    </aside>
  );
}

function ConversationPanel({ enquiry, onClose, onSend, onNote, onMove }: { enquiry: Enquiry; onClose: () => void; onSend: (message: string) => void; onNote: (note: string) => void; onMove: (stage: Stage) => void }) {
  const [reply, setReply] = useState('');
  const [note, setNote] = useState(enquiry.note ?? '');
  const [drafting, setDrafting] = useState(false);
  const [draftError, setDraftError] = useState('');
  const currentIndex = stageMeta.findIndex((item) => item.id === enquiry.stage);
  const nextStage = stageMeta[currentIndex + 1];
  const submitReply = () => { if (!reply.trim()) return; onSend(reply.trim()); setReply(''); };

  const draftWithClaude = async () => {
    setDrafting(true);
    setDraftError('');
    try {
      const res = await fetch('/api/draft-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: enquiry.name,
          messages: enquiry.messages,
          menu: enquiry.menu,
          guests: enquiry.guests,
          location: enquiry.location,
          dateLabel: enquiry.dateLabel,
          stage: enquiry.stage,
        }),
      });
      if (!res.ok) throw new Error('API error');
      const data = await res.json() as { reply: string };
      setReply(data.reply);
    } catch {
      setDraftError('Could not reach Claude. Try again.');
    } finally {
      setDrafting(false);
    }
  };

  return (
    <section className="conversation-panel" data-testid={`conversation-${enquiry.id}`}>
      <div className="conversation-head">
        <button className="icon-button" onClick={onClose} aria-label="Close conversation" data-testid="button-close-conversation"><X size={19} /></button>
        <div className="conversation-title"><span>Conversation</span><span className="inbox-source"><Instagram size={13} /> Instagram enquiry</span></div>
        <button className="icon-button subtle" aria-label="Conversation options" data-testid="button-conversation-options"><MoreHorizontal size={18} /></button>
      </div>
      <div className="conversation-person">
        <Avatar enquiry={enquiry} />
        <div><h2>{enquiry.name}</h2><p>{enquiry.handle} <span>·</span> replied {enquiry.time}</p></div>
        <StagePill stage={enquiry.stage} />
      </div>
      <div className="conversation-meta">
        <div><CalendarDays size={15} /><span><b>{enquiry.dateLabel}</b><small>event date</small></span></div>
        <div><Users size={15} /><span><b>{enquiry.guests} guests</b><small>headcount</small></span></div>
        <div><MapPin size={15} /><span><b>{enquiry.location.split(',')[0]}</b><small>location</small></span></div>
      </div>
      <div className="conversation-body">
        <div className="event-context"><span className="eyebrow">Event brief</span><strong>{enquiry.menu}</strong><span>{formatCurrency(enquiry.value)} estimated value</span></div>
        <div className="message-list">
          {enquiry.messages.map((message, index) => (
            <div className={`message-row ${message.from === 'muntry' ? 'outgoing' : ''}`} key={`${enquiry.id}-message-${index}`} data-testid={`message-${enquiry.id}-${index}`}>
              <div className="message-bubble">{message.text}</div><span>{message.time}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="conversation-footer">
        {nextStage && <button className="move-stage-button" onClick={() => onMove(nextStage.id)} data-testid="button-move-conversation"><CheckCircle2 size={15} /> Mark {nextStage.label}</button>}
        <div className={`reply-box ${drafting ? 'reply-box-loading' : ''}`}>
          <textarea value={drafting ? '' : reply} onChange={(event) => setReply(event.target.value)} placeholder={drafting ? 'Claude is drafting…' : 'Write a warm reply…'} rows={2} data-testid="input-reply" disabled={drafting} onKeyDown={(event) => { if (event.key === 'Enter' && !event.shiftKey) { event.preventDefault(); submitReply(); } }} />
          <div className="reply-actions">
            <button className="draft-button" onClick={draftWithClaude} disabled={drafting} aria-label="Draft with Claude" data-testid="button-draft-claude" title="Draft with Claude">
              {drafting ? <Loader2 size={14} className="spin" /> : <Wand2 size={14} />}
              {drafting ? 'Drafting…' : 'Draft'}
            </button>
            <button className="send-button" onClick={submitReply} aria-label="Send reply" data-testid="button-send-reply" disabled={drafting}><Send size={16} /></button>
          </div>
        </div>
        {draftError && <p className="draft-error">{draftError}</p>}
        <div className="note-box"><StickyNote size={15} /><input value={note} onChange={(event) => setNote(event.target.value)} onBlur={() => onNote(note)} placeholder="Add a private note for your team…" data-testid="input-private-note" /></div>
      </div>
    </section>
  );
}

function ConnectPanel({ onClose }: { onClose: () => void }) {
  return (
    <div className="modal-backdrop" onClick={onClose} data-testid="connection-modal">
      <div className="connect-panel" onClick={(event) => event.stopPropagation()}>
        <button className="icon-button modal-close" onClick={onClose} aria-label="Close connection panel" data-testid="button-close-connection"><X size={18} /></button>
        <div className="connect-icon"><Instagram size={25} /></div>
        <span className="eyebrow">Channel connection</span>
        <h2>Bring the DMs<br />into one calm place.</h2>
        <p>muntry keeps the human part of your Instagram conversations intact, while putting every enquiry on a clear path to booked.</p>
        <div className="prototype-callout"><CircleDot size={17} /><div><strong>This is a prototype</strong><span>No Instagram account will be connected here. In the real product, this is where you would securely authorise your business account.</span></div></div>
        <button className="primary-button full-width" onClick={onClose} data-testid="button-understand-prototype">Got it — keep exploring <ArrowLeft size={16} className="flip-x" /></button>
      </div>
    </div>
  );
}

const starterMenuItems: MenuItem[] = [
  { id: 'm1', name: 'Long Lunch – Seasonal Sharing', description: 'Generous sharing plates, roasted veg, fresh breads & dips', pricePerHead: 68 },
  { id: 'm2', name: 'Canapés & Drinks', description: 'Bite-sized savouries & sweets, great for standing events', pricePerHead: 42 },
  { id: 'm3', name: 'Wood-Fired Dinner', description: 'Family-style mains, fire-roasted sides & olive oil cake', pricePerHead: 85 },
  { id: 'm4', name: 'Garden Grazing Table', description: 'Styled spread with charcuterie, cheese, fruits & florals', pricePerHead: 55 },
];

const starterAddOns: AddOnService[] = [
  { id: 'a1', name: 'Wait staff', unit: 'per person', price: 45 },
  { id: 'a2', name: 'Equipment hire', unit: 'per event', price: 350 },
  { id: 'a3', name: 'Floral styling', unit: 'per event', price: 280 },
  { id: 'a4', name: 'Late-night snack station', unit: 'per person', price: 18 },
];

function SettingsView({ onConnect }: { onConnect: () => void }) {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(starterMenuItems);
  const [pricing, setPricing] = useState<PricingSettings>({ minGuests: 20, minSpend: 1800, depositPercent: 30, travelFee: 60 });
  const [addOns, setAddOns] = useState<AddOnService[]>(starterAddOns);
  const [saved, setSaved] = useState(false);

  const updateMenuItem = (id: string, field: keyof MenuItem, value: string | number) =>
    setMenuItems((prev) => prev.map((item) => item.id === id ? { ...item, [field]: value } : item));
  const removeMenuItem = (id: string) => setMenuItems((prev) => prev.filter((item) => item.id !== id));
  const addMenuItem = () => setMenuItems((prev) => [...prev, { id: `m${Date.now()}`, name: '', description: '', pricePerHead: 0 }]);

  const updateAddOn = (id: string, field: keyof AddOnService, value: string | number) =>
    setAddOns((prev) => prev.map((item) => item.id === id ? { ...item, [field]: value } : item));
  const removeAddOn = (id: string) => setAddOns((prev) => prev.filter((item) => item.id !== id));
  const addAddOn = () => setAddOns((prev) => [...prev, { id: `a${Date.now()}`, name: '', unit: 'per event', price: 0 }]);

  const handleSave = () => { setSaved(true); window.setTimeout(() => setSaved(false), 2000); };

  return (
    <div className="settings-view" data-testid="settings-view">
      <div className="page-heading"><div><span className="eyebrow">Workspace settings</span><h1>Make muntry yours.</h1><p>Keep the details your customers feel in every reply.</p></div></div>
      <div className="settings-grid">

        {/* ── Identity ── */}
        <section className="settings-card identity-card">
          <div className="settings-card-head"><div className="settings-icon"><Sparkles size={17} /></div><div><h3>Business identity</h3><p>The details shown in your workspace.</p></div></div>
          <label>Business name<input defaultValue="Little Juniper Catering" data-testid="input-business-name" /></label>
          <label>Reply signature<textarea defaultValue={'Alex · Little Juniper\nMade for good gatherings.'} rows={3} data-testid="input-reply-signature" /></label>
          <button className="secondary-button" onClick={handleSave} data-testid="button-save-settings">{saved ? <><Check size={13} /> Saved</> : 'Save changes'}</button>
        </section>

        {/* ── Channels ── */}
        <section className="settings-card connection-card">
          <div className="settings-card-head"><div className="settings-icon instagram-tint"><Instagram size={17} /></div><div><h3>Connected channels</h3><p>Where new enquiries arrive.</p></div></div>
          <div className="channel-row"><div className="channel-logo"><Instagram size={18} /></div><div><strong>Instagram</strong><span>Prototype workspace · not connected</span></div><button className="secondary-button small" onClick={onConnect} data-testid="button-connect-settings">Connect</button></div>
          <div className="settings-footnote"><Bell size={15} /> When connected, new messages will appear in New automatically.</div>
        </section>

        {/* ── Pipeline ── */}
        <section className="settings-card workflow-card">
          <div className="settings-card-head"><div className="settings-icon"><MoveRight size={17} /></div><div><h3>Your pipeline</h3><p>A simple path from hello to booked.</p></div></div>
          <div className="workflow-list">{stageMeta.map((stage, index) => <div key={stage.id} className="workflow-item"><span className={`workflow-dot dot-${stage.tone}`}>{index + 1}</span><div><strong>{stage.label}</strong><span>{stage.detail}</span></div>{index < stageMeta.length - 1 && <ChevronRight size={15} />}</div>)}</div>
        </section>

        {/* ── Menu packages ── */}
        <section className="settings-card menu-card" data-testid="menu-card">
          <div className="settings-card-head"><div className="settings-icon menu-tint"><UtensilsCrossed size={17} /></div><div><h3>Menu packages</h3><p>Your signature offerings shown in quotes and replies.</p></div></div>
          <div className="editable-list">
            <div className="editable-list-head">
              <span>Package name</span><span>Short description</span><span>Per head</span><span />
            </div>
            {menuItems.map((item) => (
              <div className="editable-row" key={item.id}>
                <input
                  className="editable-input name-input"
                  value={item.name}
                  onChange={(e) => updateMenuItem(item.id, 'name', e.target.value)}
                  placeholder="e.g. Wood-Fired Dinner"
                  data-testid={`menu-name-${item.id}`}
                />
                <input
                  className="editable-input desc-input"
                  value={item.description}
                  onChange={(e) => updateMenuItem(item.id, 'description', e.target.value)}
                  placeholder="Brief description…"
                  data-testid={`menu-desc-${item.id}`}
                />
                <div className="price-input-wrap">
                  <span>$</span>
                  <input
                    type="number"
                    min={0}
                    value={item.pricePerHead || ''}
                    onChange={(e) => updateMenuItem(item.id, 'pricePerHead', parseFloat(e.target.value) || 0)}
                    placeholder="0"
                    data-testid={`menu-price-${item.id}`}
                  />
                </div>
                <button className="row-delete-button" onClick={() => removeMenuItem(item.id)} aria-label="Remove menu item" data-testid={`menu-remove-${item.id}`}><Trash2 size={13} /></button>
              </div>
            ))}
          </div>
          <button className="add-row-button" onClick={addMenuItem} data-testid="button-add-menu-item"><Plus size={13} /> Add package</button>
        </section>

        {/* ── Pricing ── */}
        <section className="settings-card pricing-card" data-testid="pricing-card">
          <div className="settings-card-head"><div className="settings-icon pricing-tint"><Receipt size={17} /></div><div><h3>Pricing rules</h3><p>Defaults applied to every new quote.</p></div></div>
          <div className="pricing-fields">
            <label className="pricing-field">
              Minimum guests
              <div className="price-input-wrap no-prefix">
                <input type="number" min={1} value={pricing.minGuests} onChange={(e) => setPricing((p) => ({ ...p, minGuests: parseInt(e.target.value) || 0 }))} data-testid="pricing-min-guests" />
              </div>
            </label>
            <label className="pricing-field">
              Minimum spend
              <div className="price-input-wrap">
                <span>$</span>
                <input type="number" min={0} value={pricing.minSpend} onChange={(e) => setPricing((p) => ({ ...p, minSpend: parseFloat(e.target.value) || 0 }))} data-testid="pricing-min-spend" />
              </div>
            </label>
            <label className="pricing-field">
              Deposit required
              <div className="price-input-wrap no-prefix suffix-input">
                <input type="number" min={0} max={100} value={pricing.depositPercent} onChange={(e) => setPricing((p) => ({ ...p, depositPercent: parseFloat(e.target.value) || 0 }))} data-testid="pricing-deposit" />
                <span className="input-suffix">%</span>
              </div>
            </label>
            <label className="pricing-field">
              Travel fee
              <div className="price-input-wrap">
                <span>$</span>
                <input type="number" min={0} value={pricing.travelFee} onChange={(e) => setPricing((p) => ({ ...p, travelFee: parseFloat(e.target.value) || 0 }))} data-testid="pricing-travel-fee" />
              </div>
            </label>
          </div>
          <p className="settings-footnote" style={{ marginTop: 18 }}><DollarSign size={13} /> These defaults pre-fill quotes but can be adjusted per enquiry.</p>
        </section>

        {/* ── Additional services ── */}
        <section className="settings-card addons-card" data-testid="addons-card">
          <div className="settings-card-head"><div className="settings-icon addons-tint"><Users size={17} /></div><div><h3>Additional services</h3><p>Optional extras you offer on top of catering.</p></div></div>
          <div className="editable-list">
            <div className="editable-list-head addons-head">
              <span>Service</span><span>Rate</span><span>Unit</span><span />
            </div>
            {addOns.map((addon) => (
              <div className="editable-row addon-row" key={addon.id}>
                <input
                  className="editable-input name-input"
                  value={addon.name}
                  onChange={(e) => updateAddOn(addon.id, 'name', e.target.value)}
                  placeholder="e.g. Wait staff"
                  data-testid={`addon-name-${addon.id}`}
                />
                <div className="price-input-wrap">
                  <span>$</span>
                  <input
                    type="number"
                    min={0}
                    value={addon.price || ''}
                    onChange={(e) => updateAddOn(addon.id, 'price', parseFloat(e.target.value) || 0)}
                    placeholder="0"
                    data-testid={`addon-price-${addon.id}`}
                  />
                </div>
                <select
                  className="unit-select"
                  value={addon.unit}
                  onChange={(e) => updateAddOn(addon.id, 'unit', e.target.value as AddOnService['unit'])}
                  data-testid={`addon-unit-${addon.id}`}
                >
                  <option value="per person">per person</option>
                  <option value="per event">per event</option>
                  <option value="per hour">per hour</option>
                </select>
                <button className="row-delete-button" onClick={() => removeAddOn(addon.id)} aria-label="Remove service" data-testid={`addon-remove-${addon.id}`}><Trash2 size={13} /></button>
              </div>
            ))}
          </div>
          <button className="add-row-button" onClick={addAddOn} data-testid="button-add-addon"><Plus size={13} /> Add service</button>
        </section>

      </div>
    </div>
  );
}

function Home() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>(starterEnquiries);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'urgent'>('all');
  const [activeView, setActiveView] = useState('inbox');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [connectOpen, setConnectOpen] = useState(false);
  const [notice, setNotice] = useState('');

  const selected = enquiries.find((item) => item.id === selectedId) ?? null;
  const filtered = useMemo(() => enquiries.filter((item) => {
    const search = query.trim().toLowerCase();
    const matchesSearch = !search || [item.name, item.handle, item.menu, item.location, item.lastMessage].some((value) => value.toLowerCase().includes(search));
    return matchesSearch && (filter === 'all' || item.urgency === 'Urgent');
  }), [enquiries, query, filter]);
  const totalValue = enquiries.filter((item) => item.stage !== 'done').reduce((sum, item) => sum + item.value, 0);

  const updateStage = (id: string, stage: Stage) => {
    setEnquiries((current) => current.map((item) => item.id === id ? { ...item, stage } : item));
    const label = stageMeta.find((item) => item.id === stage)?.label;
    setNotice(`Moved to ${label}`);
    window.setTimeout(() => setNotice(''), 2200);
  };
  const sendMessage = (id: string, message: string) => {
    setEnquiries((current) => current.map((item) => item.id === id ? { ...item, messages: [...item.messages, { from: 'muntry', text: message, time: 'Just now' }], lastMessage: message, time: 'Just now' } : item));
    setNotice('Reply added to the conversation');
    window.setTimeout(() => setNotice(''), 2200);
  };
  const saveNote = (id: string, note: string) => setEnquiries((current) => current.map((item) => item.id === id ? { ...item, note } : item));

  return (
    <div className="muntry-app">
      <div className="mobile-topbar"><button className="icon-button" onClick={() => setMobileNavOpen(true)} aria-label="Open navigation" data-testid="button-open-navigation"><Menu size={20} /></button><Logo /><div className="live-indicator"><span />Live</div></div>
      <Sidebar activeView={activeView} setActiveView={(view) => { setActiveView(view); setMobileNavOpen(false); }} collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} onConnect={() => setConnectOpen(true)} enquiries={enquiries} />
      {mobileNavOpen && <div className="mobile-nav-backdrop" onClick={() => setMobileNavOpen(false)}><div onClick={(event) => event.stopPropagation()}><Sidebar activeView={activeView} setActiveView={(view) => { setActiveView(view); setMobileNavOpen(false); }} collapsed={false} setCollapsed={() => undefined} onConnect={() => setConnectOpen(true)} enquiries={enquiries} /></div></div>}
      <main className="main-area">
        <header className="topbar"><div className="breadcrumb"><span>Little Juniper</span><ChevronRight size={14} /><strong>{activeView === 'settings' ? 'Business settings' : 'Inbox & board'}</strong></div><div className="topbar-actions"><div className="live-indicator"><span />Prototype workspace</div><button className="icon-button" aria-label="Notifications" data-testid="button-notifications"><Bell size={18} /></button></div></header>
        {activeView === 'settings' ? <SettingsView onConnect={() => setConnectOpen(true)} /> : (
          <div className="inbox-view">
            <div className="page-heading inbox-heading"><div><span className="eyebrow">Saturday, 9 November 2024</span><h1>Good morning, Alex.</h1><p>Your inbox is clear enough to think. <span className="heading-spark">A little lighter.</span></p></div><button className="primary-button" onClick={() => setConnectOpen(true)} data-testid="button-connect-instagram"><Instagram size={17} /> Connect Instagram</button></div>
            <div className="summary-row"><div className="summary-item"><span className="summary-number">{enquiries.filter((item) => item.stage === 'new').length}</span><span><b>new enquiries</b><small>2 need a reply today</small></span></div><div className="summary-divider" /><div className="summary-item"><span className="summary-number">{formatCurrency(totalValue)}</span><span><b>in the pipeline</b><small>across {enquiries.filter((item) => item.stage !== 'done').length} bookings</small></span></div><div className="summary-divider" /><div className="summary-item"><span className="summary-number">4.8h</span><span><b>average reply time</b><small className="positive">↓ 38 min this week</small></span></div></div>
            <div className="toolbar"><div className="search-wrap"><Search size={17} /><input type="search" placeholder="Search people, menus, locations…" value={query} onChange={(event) => setQuery(event.target.value)} data-testid="input-search-enquiries" />{query && <button className="clear-search" onClick={() => setQuery('')} aria-label="Clear search" data-testid="button-clear-search"><X size={14} /></button>}</div><div className="toolbar-actions"><button className={`filter-button ${filter === 'urgent' ? 'selected' : ''}`} onClick={() => setFilter(filter === 'all' ? 'urgent' : 'all')} data-testid="button-filter-urgent"><Filter size={15} />{filter === 'urgent' ? 'Urgent only' : 'All enquiries'}<ChevronDown size={14} /></button><span className="results-count">{filtered.length} of {enquiries.length}</span></div></div>
            <div className="board" data-testid="pipeline-board">
              {stageMeta.map((stage) => {
                const cards = filtered.filter((item) => item.stage === stage.id);
                return <section className={`stage-column stage-column-${stage.tone}`} key={stage.id} data-testid={`column-${stage.id}`}><div className="stage-header"><div><div className="stage-title"><span className="stage-marker" />{stage.label}<span className="stage-count">{cards.length}</span></div><span className="stage-detail">{stage.detail}</span></div><button className="icon-button subtle" aria-label={`More ${stage.label} actions`} data-testid={`button-stage-more-${stage.id}`}><MoreHorizontal size={16} /></button></div><div className="stage-cards">{cards.map((enquiry) => <EnquiryCard key={enquiry.id} enquiry={enquiry} onOpen={() => setSelectedId(enquiry.id)} onMove={(next) => updateStage(enquiry.id, next)} />)}{cards.length === 0 && <div className="empty-column"><CircleDot size={18} /><span>{query || filter === 'urgent' ? 'No matches here' : 'Nothing here yet'}</span>{!query && filter === 'all' && stage.id === 'done' && <small>Completed bookings will land here.</small>}</div>}</div></section>;
              })}
            </div>
            <div className="board-footer"><span><MessageCircle size={15} /> Every enquiry has a next step.</span><span>Last synced just now · prototype data</span></div>
          </div>
        )}
      </main>
      {selected && <><div className="conversation-backdrop" onClick={() => setSelectedId(null)} /><ConversationPanel enquiry={selected} onClose={() => setSelectedId(null)} onSend={(message) => sendMessage(selected.id, message)} onNote={(note) => saveNote(selected.id, note)} onMove={(stage) => updateStage(selected.id, stage)} /></>}
      {connectOpen && <ConnectPanel onClose={() => setConnectOpen(false)} />}
      {notice && <div className="toast-notice" role="status" data-testid="status-action"><Check size={16} />{notice}</div>}
    </div>
  );
}

function Router() {
  return (
    // Keep a shared shell (sidebar, navbar) outside the boundary so it
    // survives a page crash.
    <RoutedErrorBoundary>
      <Switch>
        <Route path="/" component={Landing} />
        <Route path="/app" component={Home} />
        <Route component={NotFound} />
      </Switch>
    </RoutedErrorBoundary>
  );
}

function RoutedErrorBoundary({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  return <ErrorBoundary resetKey={location}>{children}</ErrorBoundary>;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
