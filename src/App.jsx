import React, { useEffect, useMemo, useState, useRef } from 'react';
import {
  Heart, Menu, X, MapPin, CalendarDays, Clock3, Music2, VolumeX,
  Camera, Users, CheckCircle2, ArrowUpRight, Sparkles, Gift, Flower2,
  ChevronDown, Instagram, MessageCircle, LockKeyhole, Download
} from 'lucide-react';

const wedding = {
  bride: 'Priya', groom: 'Rahul',
  date: '2027-02-14T10:00:00+05:30',
  dateLabel: '14 February 2027',
  venue: 'The Grand Palace, Prayagraj',
  address: 'Civil Lines, Prayagraj, Uttar Pradesh',
  map: 'https://maps.google.com/?q=The+Grand+Palace+Prayagraj',
};

const events = [
  { name: 'Mehndi', date: '12 February 2027', time: '4:00 PM onwards', place: 'Garden Courtyard', icon: '🌿', note: 'An afternoon of colour, music and mehndi.' },
  { name: 'Haldi', date: '13 February 2027', time: '10:00 AM onwards', place: 'Family Residence', icon: '🌼', note: 'Join us for sunshine, laughter and haldi.' },
  { name: 'Sangeet', date: '13 February 2027', time: '7:00 PM onwards', place: 'The Grand Palace', icon: '✨', note: 'A night filled with music, dance and celebration.' },
  { name: 'Wedding', date: '14 February 2027', time: '10:00 AM onwards', place: 'The Grand Palace', icon: '💍', note: 'Together with our families, we begin forever.' },
];

const photos = [
  'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1507504031003-b417219a0sound?auto=format&fit=crop&w=900&q=85'
];

function getCountdown() {
  const diff = new Date(wedding.date).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function App() {
  const [countdown, setCountdown] = useState(getCountdown());
  const [menuOpen, setMenuOpen] = useState(false);
  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const audioRef = useRef(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', attending: 'yes', guests: '1', message: '' });
  const [responses, setResponses] = useState(() => JSON.parse(localStorage.getItem('wedcraft-rsvps') || '[]'));

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (musicOn) {
      audio.pause();
      setMusicOn(false);
    } else {
      try {
        await audio.play();
        setMusicOn(true);
      } catch (error) {
        console.error("Music playback failed:", error);
        alert("Music play nahi ho paya. Please dobara try karein.");
      }
    }
  };

  useEffect(() => {
    const timer = setInterval(() => setCountdown(getCountdown()), 1000);
    return () => clearInterval(timer);
  }, []);

  const totals = useMemo(() => ({
    responses: responses.length,
    attending: responses.filter(r => r.attending === 'yes').length,
    notAttending: responses.filter(r => r.attending === 'no').length,
    guests: responses.filter(r => r.attending === 'yes').reduce((sum, r) => sum + Number(r.guests || 1), 0)
  }), [responses]);

  const submitRSVP = (e) => {
    e.preventDefault();
    const updated = [{ ...form, id: Date.now(), createdAt: new Date().toLocaleString() }, ...responses];
    setResponses(updated);
    localStorage.setItem('wedcraft-rsvps', JSON.stringify(updated));
    setSubmitted(true);
  };

  const closeRSVP = () => {
    setRsvpOpen(false); setSubmitted(false);
    setForm({ name: '', phone: '', attending: 'yes', guests: '1', message: '' });
  };

  const exportCSV = () => {
    const rows = [['Name', 'Phone', 'Attendance', 'Guests', 'Message', 'Submitted'], ...responses.map(r => [r.name, r.phone, r.attending, r.guests, r.message, r.createdAt])];
    const csv = rows.map(row => row.map(v => `"${String(v ?? '').replaceAll('"', '""')}"`).join(',')).join('\n');
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    link.download = 'wedcraft-rsvp-responses.csv'; link.click(); URL.revokeObjectURL(link.href);
  };

  const nav = [['Our Story', '#story'], ['The Celebration', '#events'], ['Gallery', '#gallery'], ['Venue', '#venue']];
  return (
    <div className="site-shell">
      <audio
        ref={audioRef}
        src="/music/wedding-music.mp3"
        loop
        preload="none"
      />
      <div className="topline"><span>WITH THE BLESSINGS OF OUR FAMILIES</span><Heart size={13} fill="currentColor" /><span>WE INVITE YOU TO CELEBRATE</span></div>
      <header className="navbar">
        <a className="brand" href="#home"><span className="brand-mark">R<span>&</span>P</span><span className="brand-caption">A CELEBRATION OF LOVE</span></a>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <button className="nav-rsvp" onClick={() => { setRsvpOpen(true); setMenuOpen(false) }}>RSVP <ArrowUpRight size={15} /></button>
        </nav>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-image" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <span className="eyebrow"><Sparkles size={14} /> TWO HEARTS, ONE BEAUTIFUL JOURNEY <Sparkles size={14} /></span>
            <p className="script hero-intro">Together with our families</p>
            <h1>{wedding.bride}<span className="amp">&</span>{wedding.groom}</h1>
            <p className="hero-subtitle">ARE TYING THE KNOT</p>
            <div className="hero-divider"><span /><Heart size={17} fill="currentColor" /><span /></div>
            <p className="hero-date">{wedding.dateLabel} <i>•</i> Prayagraj</p>
            <button className="primary-btn" onClick={() => setRsvpOpen(true)}>Kindly respond <ArrowUpRight size={17} /></button>
          </div>
          <div className="hero-bottom-note">SAVE THE DATE <span>14 · 02 · 2027</span></div>
          <button
            className="music-toggle"
            onClick={toggleMusic}
            title="Toggle background music"
          >
            {musicOn ? <Music2 /> : <VolumeX />}
            <span>{musicOn ? 'Music on' : 'Music off'}</span>
          </button>
        </section>

        <section className="intro section-pad" id="story">
          <div className="section-kicker">A LITTLE BIT ABOUT US</div>
          <p className="script intro-script">A story written in the stars</p>
          <h2>Two souls, one <em>destination.</em></h2>
          <div className="ornament"><span /><Flower2 size={20} /><span /></div>
          <p className="body-copy">Some stories are meant to be shared. Ours began with a hello, grew with a thousand little moments, and now leads us to a lifetime of togetherness. We would be delighted to have you by our side as we begin this beautiful new chapter.</p>
          <div className="signature-row"><div><span className="script">With love,</span><strong>Priya</strong></div><Heart className="signature-heart" fill="currentColor" /><div><span className="script">Forever yours,</span><strong>Rahul</strong></div></div>
        </section>

        <section className="countdown-section">
          <div className="countdown-bg" />
          <div className="countdown-inner">
            <div className="section-kicker light">THE BIG DAY IS APPROACHING</div>
            <p className="script">Counting every moment</p>
            <h2>Until forever begins</h2>
            <div className="timer-grid">{Object.entries(countdown).map(([label, value]) => <div className="timer-cell" key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label}</span></div>)}</div>
            <p className="countdown-date">14 FEBRUARY 2027 · PRAYAGRAJ</p>
          </div>
        </section>

        <section className="events section-pad" id="events">
          <div className="section-kicker">JOIN THE CELEBRATION</div>
          <p className="script">The festivities</p>
          <h2>Days filled with <em>love & laughter</em></h2>
          <div className="ornament"><span /><Flower2 size={20} /><span /></div>
          <div className="event-grid">{events.map((event, i) => <article className="event-card" key={event.name}><div className="event-number">0{i + 1}</div><div className="event-icon">{event.icon}</div><h3>{event.name}</h3><p>{event.note}</p><div className="event-meta"><span><CalendarDays size={15} />{event.date}</span><span><Clock3 size={15} />{event.time}</span><span><MapPin size={15} />{event.place}</span></div></article>)}</div>
        </section>

        <section className="gallery-section section-pad" id="gallery">
          <div className="section-kicker">MOMENTS TO CHERISH</div>
          <p className="script">A glimpse of our journey</p>
          <h2>Love, laughter & <em>little moments</em></h2>
          <div className="gallery-grid">{photos.slice(0, 5).map((src, i) => <div className={`gallery-photo photo-${i + 1}`} key={src}><img src={src} alt={`Wedding inspiration ${i + 1}`} loading="lazy" /><span>✦</span></div>)}</div>
          <p className="gallery-caption">A few memories today, a lifetime of memories tomorrow.</p>
        </section>

        <section className="venue-section section-pad" id="venue">
          <div className="venue-photo"><img src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=1200&q=85" alt="Elegant wedding venue" loading="lazy" /></div>
          <div className="venue-card">
            <div className="section-kicker">WHERE IT ALL HAPPENS</div>
            <p className="script">Meet us here</p><h2>The <em>Wedding</em> Venue</h2>
            <div className="venue-detail"><MapPin /><div><strong>{wedding.venue}</strong><span>{wedding.address}</span></div></div>
            <div className="venue-detail"><CalendarDays /><div><strong>{wedding.dateLabel}</strong><span>Wedding ceremony · 10:00 AM onwards</span></div></div>
            <a className="outline-btn" href={wedding.map} target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16} /></a>
          </div>
        </section>

        <section className="rsvp-banner">
          <div className="section-kicker light">YOUR PRESENCE IS OUR PRESENT</div>
          <p className="script">We saved you a seat</p><h2>Will you join our <em>happily ever after?</em></h2>
          <p>Please let us know by 01 February 2027.</p>
          <button className="cream-btn" onClick={() => setRsvpOpen(true)}>Confirm your attendance <Heart size={16} /></button>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-monogram">R <span>&</span> P</div><p className="script">Can't wait to celebrate with you</p>
        <div className="footer-line" />
        <p>{wedding.bride} & {wedding.groom} · {wedding.dateLabel}</p>
        <span className="footer-small">MADE WITH LOVE · WEDCRAFT STUDIO</span>
        <button className="admin-link" onClick={() => setAdminOpen(true)}><LockKeyhole size={12} /> Demo admin</button>
      </footer>

      {rsvpOpen && <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) closeRSVP() }}><div className="modal"><button className="modal-close" onClick={closeRSVP}><X /></button>{submitted ? <div className="success-state"><CheckCircle2 size={48} /><p className="script">Thank you!</p><h2>Your response is received.</h2><p>We look forward to celebrating with you.</p><button className="primary-btn" onClick={closeRSVP}>Close</button></div> : <><div className="section-kicker">KINDLY REPLY</div><p className="script">We hope to see you</p><h2>RSVP</h2><p className="modal-copy">Please share your response by 01 February 2027.</p><form onSubmit={submitRSVP}><label>Full name<input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="Your name" /></label><label>Mobile number<input required type="tel" pattern="[0-9+ -]{8,15}" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Your phone number" /></label><label>Will you attend?<select value={form.attending} onChange={e => setForm({ ...form, attending: e.target.value, guests: e.target.value === 'no' ? '0' : '1' })}><option value="yes">Joyfully accepts</option><option value="no">Regretfully declines</option></select></label>{form.attending === 'yes' && <label>Number of guests (including you)<select value={form.guests} onChange={e => setForm({ ...form, guests: e.target.value })}>{[1, 2, 3, 4, 5, 6, 7, 8].map(n => <option key={n} value={n}>{n}</option>)}</select></label>}<label>Message (optional)<textarea rows="3" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Leave a lovely note..." /></label><button className="primary-btn submit-btn" type="submit">Send my response <ArrowUpRight size={16} /></button></form></>}</div></div>}

      {adminOpen && <div className="modal-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) setAdminOpen(false) }}><div className="modal admin-modal"><button className="modal-close" onClick={() => setAdminOpen(false)}><X /></button><div className="section-kicker">LOCAL DEMO ONLY</div><p className="script">Guest book</p><h2>RSVP Dashboard</h2><div className="stats-grid"><div><strong>{totals.responses}</strong><span>Responses</span></div><div><strong>{totals.attending}</strong><span>Attending</span></div><div><strong>{totals.notAttending}</strong><span>Declined</span></div><div><strong>{totals.guests}</strong><span>Expected guests</span></div></div><button className="outline-btn export-btn" onClick={exportCSV}><Download size={15} /> Export CSV</button><div className="response-list">{responses.length === 0 ? <p className="empty-state">No responses yet. Submit a test RSVP to see it here.</p> : responses.map(r => <div className="response-row" key={r.id}><div><strong>{r.name}</strong><span>{r.phone} · {r.createdAt}</span>{r.message && <small>“{r.message}”</small>}</div><b className={r.attending === 'yes' ? 'status-yes' : 'status-no'}>{r.attending === 'yes' ? `Attending · ${r.guests}` : 'Declined'}</b></div>)}</div></div></div>}
    </div>
  );
}

export default App;