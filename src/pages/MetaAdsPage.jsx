import React, { useState, useEffect } from 'react';
import {
  Check,
  ArrowRight,
  ShieldCheck,
  Plus,
  Minus,
  TrendingUp,
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  Zap
} from 'lucide-react';
import SEO from '../components/SEO';
import { saveLeadToDatabase } from '../firebase';
import './MetaAdsPage.css';

const BUDGET_OPTIONS = [
  'Under ₹25,000 / month',
  '₹25,000 – ₹75,000 / month',
  '₹75,000 – ₹2,00,000 / month',
  '₹2,00,000+ / month'
];

const GOAL_OPTIONS = [
  'Generate Qualified Leads',
  'Book Strategy Appointments',
  'Scale E-Commerce Sales',
  'Meta Ads + AI Automation'
];

const ANNOUNCE_ITEMS = [
  'Free Meta Ads & Funnel Audit',
  '07 of 15 Onboarding Spots Left This Month',
  'Instant WhatsApp AI Closer Included',
  'No Long-Term Lock-In Contracts'
];

const TICKER_ITEMS = [
  'High-Intent Meta Ads',
  '4.8x Avg ROAS',
  '60-Second WhatsApp Follow-Up',
  'Calendar-Booked Buyers',
  'Zero Wasted Ad Spend'
];

const SHOWCASE_ITEMS = [
  {
    img: '/showcase/bakery.jpg',
    tag: 'Local Storefront',
    title: 'Eggless Bakery',
    sub: 'Local Storefront & Online Ordering',
    breakdown:
      'Designed to convert neighborhood Instagram & Meta ad traffic into instant WhatsApp & online cake orders with zero friction.'
  },
  {
    img: '/showcase/namiyo.jpg',
    tag: 'D2C Funnel',
    title: 'Namiyo Snacks',
    sub: 'D2C Brand & Pre-Order Funnel',
    breakdown:
      'High-contrast product storytelling and bundle-first checkout built to maximize average order value from Meta video ads.'
  },
  {
    img: '/showcase/castflow.jpg',
    tag: 'AI Platform',
    title: 'CastFlow AI',
    sub: 'Agency & AI Automation Platform',
    breakdown:
      'Conversion-focused SaaS & agency landing system pairing interactive product proof with automated lead qualification.'
  },
  {
    img: '/showcase/urgigo-web.jpg',
    tag: 'Healthcare Web',
    title: 'Urgigo Care',
    sub: 'Healthcare Editorial Web Experience',
    breakdown:
      'Trust-first editorial layout built for patient acquisition campaigns, guiding visitors straight to appointment booking.'
  },
  {
    img: '/showcase/urgigo-app.jpg',
    tag: 'Mobile App UI',
    title: 'Urgigo Patient App',
    sub: 'Mobile App UI & Launch Page',
    breakdown:
      'Mobile-first app showcase and install funnel engineered for Meta app-install and re-engagement campaigns.'
  }
];

const COMPARE_ROWS = [
  {
    feature: 'Lead Follow-Up Speed',
    us: 'Under 60 seconds via WhatsApp AI',
    agencies: '24–48 hours (manual)',
    freelancers: 'You chase leads yourself'
  },
  {
    feature: 'Creative Testing',
    us: 'Weekly hooks, angles & static/video variants',
    agencies: '1–2 generic ads per month',
    freelancers: 'Boosted posts & guesswork'
  },
  {
    feature: 'Conversion Funnel',
    us: 'Custom landing page + CRM booking sync',
    agencies: 'Basic Meta instant form only',
    freelancers: 'No funnel or tracking setup'
  },
  {
    feature: 'Contract Terms',
    us: 'Month-to-month performance focus',
    agencies: '6-month lock-in retainers',
    freelancers: 'Unpredictable availability'
  }
];

const FAQ_ITEMS = [
  {
    q: 'How fast can CastFlow launch our Meta Ads & AI lead system?',
    a: 'Your ad creatives, tracking pixel/CAPI, landing funnel, and automated WhatsApp follow-up go live within 5–7 business days.'
  },
  {
    q: 'What happens after a prospect submits their details?',
    a: 'Every lead enters your CRM and gets a personalized WhatsApp reply within 60 seconds to qualify budget and book on your calendar.'
  },
  {
    q: 'What monthly ad budget do I need to get started?',
    a: 'We work best with businesses investing ₹25,000+ per month in Meta ad spend so there is enough data to scale winning creatives.'
  },
  {
    q: 'Are there any long-term contracts?',
    a: 'No. Transparent monthly execution with full visibility into ad spend, cost per lead, and booked appointments.'
  }
];

const MetaAdsPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    whatsapp: '',
    email: '',
    company: '',
    budget: BUDGET_OPTIONS[1],
    goal: GOAL_OPTIONS[0]
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [openFaq, setOpenFaq] = useState(0);
  const [activeShotIdx, setActiveShotIdx] = useState(null);

  useEffect(() => {
    if (activeShotIdx === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveShotIdx(null);
      if (e.key === 'ArrowRight') {
        setActiveShotIdx((prev) => (prev + 1) % SHOWCASE_ITEMS.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveShotIdx((prev) => (prev - 1 + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeShotIdx]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg('');

    try {
      const payload = {
        ...formData,
        service_requested: 'Meta Ads Growth & Lead System',
        funnel: 'meta_ads_clean_landing'
      };
      const ok = await saveLeadToDatabase(payload, 'meta_ads_landing');
      if (ok) {
        setSubmitted(true);
      } else {
        setErrorMsg('Could not submit right now. Please try again or email support@castflow.in.');
      }
    } catch (err) {
      console.error('Meta Ads Lead submit error:', err);
      setErrorMsg('Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToLeadForm = () => {
    setActiveShotIdx(null);
    const el = document.getElementById('lead-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const activeShot = activeShotIdx !== null ? SHOWCASE_ITEMS[activeShotIdx] : null;

  return (
    <div className="clutch-page">
      <SEO
        title="Meta Ads & Lead Generation | CastFlow"
        description="Stop burning ad spend. Book real buyers with CastFlow's Meta Ads, high-converting funnels & AI WhatsApp closer."
        url="/meta-ads"
      />

      {/* Top Announcement Marquee */}
      <div className="clutch-announce" aria-label="Announcements">
        <div className="clutch-announce__track">
          {[...ANNOUNCE_ITEMS, ...ANNOUNCE_ITEMS].map((item, idx) => (
            <span key={idx} className="clutch-announce__item">
              <span className="clutch-announce__dot" aria-hidden="true" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Bold Red Header */}
      <header className="clutch-header">
        <div className="clutch-wrap clutch-header__in">
          <a href="/" className="clutch-brand">
            <img src="/logo.png" alt="CastFlow" />
            <span>CastFlow</span>
          </a>

          <nav className="clutch-nav" aria-label="Page sections">
            <a href="#showcase">Work</a>
            <a href="#results">Results</a>
            <a href="#system">System</a>
            <a href="#compare">Us vs Them</a>
            <a href="#faq">FAQ</a>
          </nav>

          <a href="#lead-form" className="clutch-header__cta">
            Get Free Audit
          </a>
        </div>
      </header>

      <main>
        {/* Hero with Lead Form Right at the Front */}
        <section className="clutch-hero">
          <div className="clutch-wrap clutch-hero__grid">
            <div>
              <span className="clutch-label">CastFlow Meta Ads Engine</span>
              <h1 className="clutch-display clutch-display--hero">
                Stop burning ad spend.{' '}
                <span className="clutch-scribble">Book real buyers.</span>
              </h1>
              <p className="clutch-hero__sub">
                Scroll-stopping Meta Ads, custom landing pages, and a 60-second WhatsApp AI closer—built as one growth machine.
              </p>

              <div className="clutch-pills">
                <span className="clutch-pill">
                  <Check size={15} strokeWidth={2.8} />
                  Custom Ad Creatives
                </span>
                <span className="clutch-pill">
                  <Check size={15} strokeWidth={2.8} />
                  60s WhatsApp AI Closer
                </span>
                <span className="clutch-pill">
                  <Check size={15} strokeWidth={2.8} />
                  High-Converting Funnels
                </span>
              </div>

              {/* Floating Psychological & ROAS Visuals */}
              <div className="clutch-float-row">
                <div className="clutch-float-card">
                  <svg width="42" height="24" viewBox="0 0 42 24" fill="none" aria-hidden="true">
                    <path
                      d="M2 20L12 14L21 16L31 7L40 3"
                      stroke="#c21a1d"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="40" cy="3" r="2.5" fill="#e9ac10" stroke="#311718" strokeWidth="1.5" />
                  </svg>
                  <div>
                    <div className="clutch-float-card__val">4.8x ROAS</div>
                    <div className="clutch-float-card__lbl">Avg Client Return</div>
                  </div>
                </div>

                <div className="clutch-float-card clutch-float-card--delay">
                  <Zap size={20} strokeWidth={2.5} color="#c21a1d" />
                  <div>
                    <div className="clutch-float-card__val">&lt;60 Sec</div>
                    <div className="clutch-float-card__lbl">AI Lead Response</div>
                  </div>
                </div>

                <span className="clutch-float-badge">
                  <TrendingUp size={15} strokeWidth={2.6} />
                  +3.4x Booked Calls
                </span>
              </div>

              <p className="clutch-hero__trust" style={{ marginTop: '20px' }}>
                <ShieldCheck size={17} strokeWidth={2.2} />
                <span>Transparent monthly execution for service brands &amp; D2C teams.</span>
              </p>
            </div>

            {/* Front-and-Center Lead Form */}
            <div id="lead-form" className="clutch-form-card">
              {submitted ? (
                <div className="clutch-form-success">
                  <div className="clutch-form-success__icon">
                    <Check size={28} strokeWidth={2.8} />
                  </div>
                  <h2 className="clutch-display clutch-display--md">Request Received!</h2>
                  <p>
                    Thank you, <strong>{formData.name}</strong>. Team CastFlow will review your ad goals and message you on <strong>{formData.whatsapp}</strong> within 24 hours.
                  </p>
                  <button
                    type="button"
                    className="clutch-btn"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '',
                        whatsapp: '',
                        email: '',
                        company: '',
                        budget: BUDGET_OPTIONS[1],
                        goal: GOAL_OPTIONS[0]
                      });
                    }}
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <>
                  <div className="clutch-form-card__head">
                    <h2>Get Your Free Ad Audit</h2>
                    <p>Drop your details below and get a custom Meta Ads &amp; funnel plan.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="clutch-form">
                    <div className="clutch-form__row">
                      <div className="clutch-field-group">
                        <label htmlFor="cf-name">Full Name *</label>
                        <input
                          id="cf-name"
                          name="name"
                          type="text"
                          required
                          placeholder="Your name"
                          value={formData.name}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="clutch-field-group">
                        <label htmlFor="cf-whatsapp">WhatsApp Number *</label>
                        <input
                          id="cf-whatsapp"
                          name="whatsapp"
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={formData.whatsapp}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="clutch-form__row">
                      <div className="clutch-field-group">
                        <label htmlFor="cf-email">Email *</label>
                        <input
                          id="cf-email"
                          name="email"
                          type="email"
                          required
                          placeholder="you@brand.com"
                          value={formData.email}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="clutch-field-group">
                        <label htmlFor="cf-company">Business / Brand Name *</label>
                        <input
                          id="cf-company"
                          name="company"
                          type="text"
                          required
                          placeholder="Your brand name"
                          value={formData.company}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="clutch-form__row">
                      <div className="clutch-field-group">
                        <label htmlFor="cf-budget">Monthly Ad Budget</label>
                        <select
                          id="cf-budget"
                          name="budget"
                          value={formData.budget}
                          onChange={handleChange}
                        >
                          {BUDGET_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="clutch-field-group">
                        <label htmlFor="cf-goal">Primary Goal</label>
                        <select
                          id="cf-goal"
                          name="goal"
                          value={formData.goal}
                          onChange={handleChange}
                        >
                          {GOAL_OPTIONS.map((g) => (
                            <option key={g} value={g}>
                              {g}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {errorMsg && <p className="clutch-form__error">{errorMsg}</p>}

                    <button type="submit" className="clutch-btn" disabled={submitting}>
                      {submitting ? (
                        'Submitting...'
                      ) : (
                        <>
                          Get Free Ad Audit <ArrowRight size={20} strokeWidth={2.5} />
                        </>
                      )}
                    </button>

                    <p className="clutch-form__note">
                      <ShieldCheck size={14} />
                      <span>100% confidential. No spam, ever.</span>
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Yellow Ticker Strip */}
        <div className="clutch-ticker" aria-hidden="true">
          <div className="clutch-ticker__track">
            {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
              <span key={idx}>★ {item}</span>
            ))}
          </div>
        </div>

        {/* Clickable Website Designs Showcase */}
        <section id="showcase" className="clutch-field clutch-field--sky clutch-seam">
          <div className="clutch-wrap">
            <div className="clutch-section-head">
              <span className="clutch-label">Live Work</span>
              <h2 className="clutch-display clutch-display--lg">
                Sites &amp; Funnels Built To Convert.
              </h2>
              <p>Click any project below to inspect the full design and conversion flow.</p>
            </div>

            <div className="clutch-showcase-grid">
              {SHOWCASE_ITEMS.map((shot, idx) => (
                <button
                  key={shot.title}
                  type="button"
                  className="clutch-shot-card"
                  onClick={() => setActiveShotIdx(idx)}
                >
                  <div className="clutch-shot-card__media">
                    <img
                      src={shot.img}
                      alt={shot.title}
                      className="clutch-shot-card__img"
                      loading="lazy"
                    />
                    <span className="clutch-shot-card__zoom">
                      <ZoomIn size={13} strokeWidth={2.5} />
                      Preview
                    </span>
                  </div>
                  <div className="clutch-shot-card__meta">
                    <span className="clutch-shot-card__tag">{shot.tag}</span>
                    <h3 className="clutch-shot-card__title">{shot.title}</h3>
                    <p className="clutch-shot-card__sub">{shot.sub}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Meta Ads Performance Visuals */}
        <section id="results" className="clutch-field clutch-field--cream clutch-seam">
          <div className="clutch-wrap">
            <div className="clutch-section-head">
              <span className="clutch-label">Ad Performance</span>
              <h2 className="clutch-display clutch-display--lg">
                Leads &amp; ROAS Going Up ↑
              </h2>
              <p>Real-time creative testing + instant AI follow-up turns cold scrolls into booked calls.</p>
            </div>

            <div className="clutch-perf-grid">
              {/* Upward Growth Graph + KPIs */}
              <div className="clutch-chart-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <span className="clutch-card__badge">90-Day Trajectory</span>
                  <span className="clutch-float-badge" style={{ animation: 'none' }}>
                    <TrendingUp size={14} strokeWidth={2.6} />
                    Pipeline Velocity
                  </span>
                </div>

                <svg
                  className="clutch-chart-svg"
                  viewBox="0 0 520 200"
                  fill="none"
                  role="img"
                  aria-label="Upward trending leads and ROAS graph"
                >
                  <defs>
                    <linearGradient id="clutchAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#e9ac10" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#e9ac10" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>
                  {/* Grid lines */}
                  <line x1="20" y1="40" x2="500" y2="40" stroke="rgba(49,23,24,0.12)" strokeDasharray="4 4" />
                  <line x1="20" y1="95" x2="500" y2="95" stroke="rgba(49,23,24,0.12)" strokeDasharray="4 4" />
                  <line x1="20" y1="150" x2="500" y2="150" stroke="rgba(49,23,24,0.18)" />
                  {/* Area under curve */}
                  <path
                    d="M24 146 C95 140, 145 122, 205 104 C265 86, 325 74, 390 48 C435 30, 468 22, 494 18 L494 150 L24 150 Z"
                    fill="url(#clutchAreaGrad)"
                  />
                  {/* Main upward line */}
                  <path
                    d="M24 146 C95 140, 145 122, 205 104 C265 86, 325 74, 390 48 C435 30, 468 22, 494 18"
                    stroke="#c21a1d"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  {/* Data points */}
                  <circle cx="24" cy="146" r="5" fill="#fffdf0" stroke="#311718" strokeWidth="2.5" />
                  <circle cx="205" cy="104" r="5" fill="#fffdf0" stroke="#311718" strokeWidth="2.5" />
                  <circle cx="390" cy="48" r="5" fill="#fffdf0" stroke="#311718" strokeWidth="2.5" />
                  <circle cx="494" cy="18" r="7" fill="#e9ac10" stroke="#311718" strokeWidth="2.5" />
                  {/* Labels */}
                  <text x="20" y="176" fill="#311718" fontSize="12" fontWeight="700">WK 1</text>
                  <text x="190" y="176" fill="#311718" fontSize="12" fontWeight="700">WK 4</text>
                  <text x="372" y="176" fill="#311718" fontSize="12" fontWeight="700">WK 8</text>
                  <text x="464" y="176" fill="#c21a1d" fontSize="12" fontWeight="800">WK 12 ↑</text>
                </svg>

                <div className="clutch-kpi-row">
                  <div className="clutch-kpi">
                    <div className="clutch-kpi__val">-64%</div>
                    <div className="clutch-kpi__lbl">Cost / Lead</div>
                  </div>
                  <div className="clutch-kpi">
                    <div className="clutch-kpi__val">+3.4x</div>
                    <div className="clutch-kpi__lbl">Booked Calls</div>
                  </div>
                  <div className="clutch-kpi">
                    <div className="clutch-kpi__val">4.8x</div>
                    <div className="clutch-kpi__lbl">ROAS</div>
                  </div>
                </div>
              </div>

              {/* Realistic Meta Sponsored Ad Mockup */}
              <div className="clutch-ad-mock">
                <div className="clutch-ad-mock__head">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span
                      style={{
                        width: '30px',
                        height: '30px',
                        borderRadius: '50%',
                        background: 'var(--red)',
                        color: 'var(--paper)',
                        display: 'grid',
                        placeItems: 'center',
                        fontFamily: "'Bebas Neue', sans-serif",
                        fontSize: '1.1rem',
                        border: '1.5px solid var(--ink)'
                      }}
                    >
                      CF
                    </span>
                    <div>
                      <div style={{ lineHeight: 1.1 }}>CastFlow Partner</div>
                      <div style={{ fontSize: '0.72rem', opacity: 0.65 }}>Sponsored • Meta Feed</div>
                    </div>
                  </div>
                  <span className="clutch-shot-card__tag">Live Ad</span>
                </div>

                <div className="clutch-ad-mock__media">
                  <span className="clutch-label" style={{ marginBottom: 0 }}>Thumb-Stop Hook</span>
                  <h3 className="clutch-display clutch-display--md">
                    &ldquo;Still chasing cold leads manually?&rdquo;
                  </h3>
                  <p style={{ margin: 0, fontSize: '0.92rem', lineHeight: 1.5 }}>
                    See how our AI WhatsApp closer qualifies buyers in under 60 seconds and fills your calendar on autopilot.
                  </p>
                </div>

                <div className="clutch-ad-mock__foot">
                  <span>castflow.in • Free Audit</span>
                  <a
                    href="#lead-form"
                    className="clutch-header__cta"
                    style={{ padding: '6px 14px', fontSize: '0.95rem' }}
                  >
                    Book Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* System Section */}
        <section id="system" className="clutch-field clutch-field--sky clutch-seam">
          <div className="clutch-wrap">
            <div className="clutch-section-head">
              <span className="clutch-label">The System</span>
              <h2 className="clutch-display clutch-display--lg">
                One ad engine. One AI closer.
              </h2>
              <p>
                Most campaigns fail after the click. We connect high-intent Meta Ads directly to automated WhatsApp qualification.
              </p>
            </div>

            <div className="clutch-cards-2">
              <article className="clutch-card">
                <span className="clutch-card__badge">01 / Acquisition</span>
                <h3 className="clutch-card__title">Meta Ads That Attract Buyers</h3>
                <p className="clutch-card__desc">
                  Sharp hooks and structured campaigns built for qualified pipeline—not vanity clicks.
                </p>
                <ul className="clutch-card__list">
                  <li>
                    <Check size={16} strokeWidth={2.6} />
                    <span>Weekly creative &amp; angle testing</span>
                  </li>
                  <li>
                    <Check size={16} strokeWidth={2.6} />
                    <span>Pixel &amp; Conversion API tracking</span>
                  </li>
                  <li>
                    <Check size={16} strokeWidth={2.6} />
                    <span>Dedicated high-converting lead funnel</span>
                  </li>
                </ul>
              </article>

              <article className="clutch-card">
                <span className="clutch-card__badge">02 / Conversion</span>
                <h3 className="clutch-card__title">Instant WhatsApp AI Closer</h3>
                <p className="clutch-card__desc">
                  Replies in under 60 seconds, qualifies prospects, and books calls directly on your calendar.
                </p>
                <ul className="clutch-card__list">
                  <li>
                    <Check size={16} strokeWidth={2.6} />
                    <span>Instant WhatsApp &amp; Email touchpoints</span>
                  </li>
                  <li>
                    <Check size={16} strokeWidth={2.6} />
                    <span>Budget &amp; intent pre-qualification</span>
                  </li>
                  <li>
                    <Check size={16} strokeWidth={2.6} />
                    <span>Live CRM pipeline from click to close</span>
                  </li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* Us vs Them Comparison */}
        <section id="compare" className="clutch-field clutch-field--cream clutch-seam">
          <div className="clutch-wrap">
            <div className="clutch-section-head">
              <span className="clutch-label">Comparison</span>
              <h2 className="clutch-display clutch-display--lg">Us vs Them.</h2>
              <p>Why growth teams switch from slow retainers to the CastFlow system.</p>
            </div>

            <div className="clutch-table-wrap">
              <table className="clutch-table">
                <thead>
                  <tr>
                    <th>What Matters</th>
                    <th className="clutch-table__us">CastFlow Agency</th>
                    <th>Regular Agencies</th>
                    <th>Freelancers</th>
                  </tr>
                </thead>
                <tbody>
                  {COMPARE_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <td>{row.feature}</td>
                      <td className="clutch-table__us">{row.us}</td>
                      <td>{row.agencies}</td>
                      <td>{row.freelancers}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Scarcity Ticket & Agency Note */}
        <section className="clutch-field clutch-field--night clutch-seam">
          <div className="clutch-wrap clutch-ticket-grid">
            <div className="clutch-ticket">
              <div>
                <span className="clutch-label">Limited Monthly Intake</span>
                <h2 className="clutch-ticket__num">07 of 15 spots left</h2>
              </div>
              <p>
                We cap onboarding at 15 brands per month so our media buyers and automation engineers give every account hands-on attention.
              </p>
              <a href="#lead-form" className="clutch-btn">
                Claim Your Free Audit <ArrowRight size={20} strokeWidth={2.5} />
              </a>
            </div>

            <div className="clutch-note">
              <div>
                <span className="clutch-label">Why We Built This</span>
                <p>
                  Too many businesses pay retainers for pretty reports while leads sit uncontacted in spreadsheets. CastFlow pairs sharp Meta creative with instant AI follow-up so you only talk to buyers ready to book.
                </p>
              </div>
              <p className="clutch-note__sig">— Team CastFlow</p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="clutch-field clutch-field--sky clutch-seam">
          <div className="clutch-wrap">
            <div className="clutch-section-head">
              <span className="clutch-label">FAQ</span>
              <h2 className="clutch-display clutch-display--lg">Quick answers.</h2>
            </div>

            <div className="clutch-qa">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="clutch-qa__item">
                    <button
                      type="button"
                      className="clutch-qa__btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <span className="clutch-qa__icon" aria-hidden="true">
                        {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                      </span>
                    </button>
                    {isOpen && <div className="clutch-qa__ans">{item.a}</div>}
                  </div>
                );
              })}
            </div>

            <div className="clutch-faq__cta">
              <a href="#lead-form" className="clutch-btn clutch-btn--inline">
                Get Your Free Ad Audit <ArrowRight size={20} strokeWidth={2.5} />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="clutch-footer">
        <div className="clutch-wrap clutch-footer__in">
          <span>© {new Date().getFullYear()} CastFlow Agency. All rights reserved.</span>
          <a href="mailto:support@castflow.in">support@castflow.in</a>
        </div>
      </footer>

      {/* Sticky Mobile CTA */}
      <div className="clutch-sticky">
        <span className="clutch-sticky__copy">Free Meta Ads Audit</span>
        <a href="#lead-form" className="clutch-btn">
          Get Audit →
        </a>
      </div>

      {/* Interactive Lightbox Preview Modal */}
      {activeShot && (
        <div
          className="clutch-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.title}
          onClick={() => setActiveShotIdx(null)}
        >
          <div className="clutch-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="clutch-modal__close"
              aria-label="Close preview"
              onClick={() => setActiveShotIdx(null)}
            >
              <X size={20} strokeWidth={2.5} />
            </button>

            <div className="clutch-modal__media">
              <img src={activeShot.img} alt={activeShot.title} />
            </div>

            <div className="clutch-modal__body">
              <div style={{ display: 'grid', gap: '10px' }}>
                <span className="clutch-shot-card__tag">{activeShot.tag}</span>
                <h3 className="clutch-display clutch-display--md">{activeShot.title}</h3>
                <p style={{ fontWeight: 700, color: 'var(--ink)' }}>{activeShot.sub}</p>
                <p>{activeShot.breakdown}</p>
              </div>

              <div style={{ display: 'grid', gap: '14px' }}>
                <button
                  type="button"
                  className="clutch-btn"
                  onClick={scrollToLeadForm}
                >
                  Build Something Like This →
                </button>

                <div className="clutch-modal__nav">
                  <button
                    type="button"
                    className="clutch-modal__nav-btn"
                    onClick={() =>
                      setActiveShotIdx((prev) => (prev - 1 + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length)
                    }
                  >
                    <ChevronLeft size={16} /> Prev
                  </button>
                  <span style={{ fontSize: '0.84rem', fontWeight: 800 }}>
                    {activeShotIdx + 1} / {SHOWCASE_ITEMS.length}
                  </span>
                  <button
                    type="button"
                    className="clutch-modal__nav-btn"
                    onClick={() => setActiveShotIdx((prev) => (prev + 1) % SHOWCASE_ITEMS.length)}
                  >
                    Next <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MetaAdsPage;
