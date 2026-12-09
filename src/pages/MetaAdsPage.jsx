import React, { useState } from 'react';
import { Check, ArrowRight, ShieldCheck, Plus, Minus } from 'lucide-react';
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
  '60-Second WhatsApp Follow-Up',
  'Calendar-Booked Buyers',
  'Live CRM Pipeline',
  'Zero Wasted Ad Spend'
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
    a: 'Your ad creatives, tracking pixel/CAPI, landing funnel, and automated WhatsApp follow-up go live within 5–7 business days after onboarding.'
  },
  {
    q: 'What happens after a prospect submits their details?',
    a: 'Every lead is captured in your CRM and messaged on WhatsApp within 60 seconds to qualify their budget and book a call directly on your calendar.'
  },
  {
    q: 'What monthly ad budget do I need to get started?',
    a: 'We work best with businesses investing ₹25,000+ per month in Meta ad spend so there is enough data to test creatives and scale winning campaigns.'
  },
  {
    q: 'Are there any long-term contracts?',
    a: 'No. We operate on transparent monthly terms with full visibility into ad spend, cost per qualified lead, and booked appointments.'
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

  return (
    <div className="clutch-page">
      <SEO
        title="Meta Ads & Lead Generation | CastFlow"
        description="Stop burning ad spend. Book real buyers with CastFlow's Meta Ads & AI WhatsApp closer system."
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
                We build high-converting Meta ad campaigns paired with instant WhatsApp AI follow-up so qualified prospects book straight onto your calendar.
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
                  Live CRM Tracking
                </span>
                <span className="clutch-pill">
                  <Check size={15} strokeWidth={2.8} />
                  No Lock-In
                </span>
              </div>

              <p className="clutch-hero__trust">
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

        {/* System Section */}
        <section id="system" className="clutch-field clutch-field--sky clutch-seam">
          <div className="clutch-wrap">
            <div className="clutch-section-head">
              <span className="clutch-label">The System</span>
              <h2 className="clutch-display clutch-display--lg">
                One ad engine. One AI closer.
              </h2>
              <p>
                Most campaigns fail after the click. We connect high-intent Meta Ads directly to automated WhatsApp qualification so every rupee works harder.
              </p>
            </div>

            <div className="clutch-cards-2">
              <article className="clutch-card">
                <span className="clutch-card__badge">01 / Acquisition</span>
                <h3 className="clutch-card__title">Meta Ads That Attract Buyers</h3>
                <p className="clutch-card__desc">
                  We research your market, script sharp hooks, and launch structured campaigns built for qualified pipeline—not vanity clicks.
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
                  Speed-to-lead wins deals. Our automated follow-up replies in under 60 seconds, qualifies prospects, and books calls on your calendar.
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
                We cap new client onboarding at 15 brands per month so our media buyers and automation engineers can give every account hands-on attention.
              </p>
              <a href="#lead-form" className="clutch-btn">
                Claim Your Free Audit <ArrowRight size={20} strokeWidth={2.5} />
              </a>
            </div>

            <div className="clutch-note">
              <div>
                <span className="clutch-label">Why We Built This</span>
                <p>
                  Too many businesses pay retainers for pretty reports while leads sit uncontacted in spreadsheets. CastFlow pairs sharp Meta creative with instant AI follow-up so you only spend time talking to buyers ready to book.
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
    </div>
  );
};

export default MetaAdsPage;
