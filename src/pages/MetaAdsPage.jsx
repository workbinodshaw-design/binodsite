import React, { useState } from 'react';
import { Check, ArrowRight, ShieldCheck } from 'lucide-react';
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
    <div className="cf-meta-page">
      <SEO
        title="Meta Ads & Lead Generation | CastFlow"
        description="Get qualified leads and booked appointments with CastFlow's Meta Ads & AI automation system."
        url="/meta-ads"
      />

      {/* Minimal Header */}
      <header className="cf-meta-header">
        <div className="cf-meta-wrap cf-meta-header__in">
          <a href="/" className="cf-meta-brand">
            <img src="/logo.png" alt="CastFlow" />
            <span>CastFlow</span>
          </a>
          <span className="cf-meta-header__tag">Free Meta Ads Audit</span>
        </div>
      </header>

      <main>
        {/* Hero with Lead Form Right at the Front */}
        <section className="cf-meta-hero">
          <div className="cf-meta-wrap cf-meta-hero__grid">
            <div>
              <span className="cf-meta-eyebrow">CastFlow Growth Agency</span>
              <h1 className="cf-meta-title">
                Turn Meta Ads Into <span>Booked Appointments</span>
              </h1>
              <p className="cf-meta-subtitle">
                We build high-converting Meta ad campaigns, clean lead funnels, and automated WhatsApp follow-ups so your business gets consistent, qualified leads without manual chasing.
              </p>

              <ul className="cf-meta-points">
                <li>
                  <span className="cf-meta-points__icon"><Check size={14} strokeWidth={2.5} /></span>
                  <span>Custom Meta Ads strategy tailored to your business &amp; offer</span>
                </li>
                <li>
                  <span className="cf-meta-points__icon"><Check size={14} strokeWidth={2.5} /></span>
                  <span>Instant WhatsApp &amp; Email follow-up so zero leads go cold</span>
                </li>
                <li>
                  <span className="cf-meta-points__icon"><Check size={14} strokeWidth={2.5} /></span>
                  <span>Live CRM pipeline tracking every lead from click to booking</span>
                </li>
              </ul>

              <p className="cf-meta-trust">
                Simple, transparent monthly execution — no long-term lock-in contracts.
              </p>
            </div>

            {/* Clean Front Lead Form */}
            <div className="cf-meta-card">
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '24px 8px', display: 'grid', gap: '12px' }}>
                  <div style={{
                    width: '56px', height: '56px', borderRadius: '50%',
                    background: 'var(--cf-primary-soft)', color: 'var(--cf-primary)',
                    display: 'grid', placeItems: 'center', margin: '0 auto'
                  }}>
                    <Check size={28} strokeWidth={2.5} />
                  </div>
                  <h2 style={{ fontFamily: 'var(--cf-font-display)', fontSize: '1.65rem', margin: 0 }}>
                    Request Received!
                  </h2>
                  <p style={{ color: 'var(--cf-muted)', fontSize: '0.95rem', margin: 0 }}>
                    Thank you, <strong>{formData.name}</strong>. Our team will review your details and reach out on <strong>{formData.whatsapp}</strong> within 24 hours.
                  </p>
                  <button
                    type="button"
                    className="cf-meta-submit"
                    style={{ marginTop: '10px' }}
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '', whatsapp: '', email: '', company: '',
                        budget: BUDGET_OPTIONS[1], goal: GOAL_OPTIONS[0]
                      });
                    }}
                  >
                    Submit Another Response
                  </button>
                </div>
              ) : (
                <>
                  <div className="cf-meta-card__head">
                    <h2>Get Your Free Ad Audit</h2>
                    <p>Fill out this quick form and we&apos;ll send your custom growth plan.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="cf-meta-form">
                    <div className="cf-meta-row">
                      <div className="cf-meta-field">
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

                      <div className="cf-meta-field">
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

                    <div className="cf-meta-row">
                      <div className="cf-meta-field">
                        <label htmlFor="cf-email">Email Address *</label>
                        <input
                          id="cf-email"
                          name="email"
                          type="email"
                          required
                          placeholder="you@company.com"
                          value={formData.email}
                          onChange={handleChange}
                        />
                      </div>

                      <div className="cf-meta-field">
                        <label htmlFor="cf-company">Business / Brand Name *</label>
                        <input
                          id="cf-company"
                          name="company"
                          type="text"
                          required
                          placeholder="Your business name"
                          value={formData.company}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="cf-meta-field">
                      <label htmlFor="cf-budget">Monthly Ad Budget</label>
                      <select id="cf-budget" name="budget" value={formData.budget} onChange={handleChange}>
                        {BUDGET_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>

                    <div className="cf-meta-field">
                      <label htmlFor="cf-goal">What is your main goal?</label>
                      <select id="cf-goal" name="goal" value={formData.goal} onChange={handleChange}>
                        {GOAL_OPTIONS.map((g) => (
                          <option key={g} value={g}>{g}</option>
                        ))}
                      </select>
                    </div>

                    {errorMsg && (
                      <p style={{ color: '#c62828', fontSize: '0.86rem', fontWeight: 600, margin: 0 }}>
                        {errorMsg}
                      </p>
                    )}

                    <button type="submit" className="cf-meta-submit" disabled={submitting}>
                      {submitting ? 'Submitting...' : <>Get Free Strategy Audit <ArrowRight size={18} /></>}
                    </button>

                    <p className="cf-meta-note">
                      <ShieldCheck size={13} style={{ verticalAlign: 'middle', marginRight: '4px' }} />
                      100% confidential. No spam, ever.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Simple 3-Step Strip */}
        <section className="cf-meta-steps">
          <div className="cf-meta-wrap cf-meta-steps__grid">
            <div className="cf-meta-step">
              <span className="cf-meta-step__num">Step 01</span>
              <h3>We Audit Your Offer</h3>
              <p>We review your business, audience, and current funnel to find the fastest path to qualified leads.</p>
            </div>
            <div className="cf-meta-step">
              <span className="cf-meta-step__num">Step 02</span>
              <h3>Launch Ads &amp; Funnel</h3>
              <p>We set up your Meta Ads, clean lead capture, and instant WhatsApp + Email follow-up workflows.</p>
            </div>
            <div className="cf-meta-step">
              <span className="cf-meta-step__num">Step 03</span>
              <h3>Scale Booked Calls</h3>
              <p>Track every lead inside your CRM and scale the winning creatives that bring real revenue.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Footer */}
      <footer className="cf-meta-footer">
        <div className="cf-meta-wrap cf-meta-footer__in">
          <span>© {new Date().getFullYear()} CastFlow Agency. All rights reserved.</span>
          <a href="mailto:support@castflow.in" style={{ color: 'var(--cf-ink)', textDecoration: 'none', fontWeight: 500 }}>
            support@castflow.in
          </a>
        </div>
      </footer>
    </div>
  );
};

export default MetaAdsPage;
