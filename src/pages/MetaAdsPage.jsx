import React, { useState } from 'react';
import { Check, ArrowRight, Sparkles, ShieldCheck, Zap, BarChart3, MessageSquare } from 'lucide-react';
import SEO from '../components/SEO';
import { saveLeadToDatabase } from '../firebase';
import './MetaAdsPage.css';

const BUDGET_OPTIONS = [
  'Just Starting (< ₹25k/mo)',
  '₹25,000 – ₹75,000/mo',
  '₹75,000 – ₹2,00,000/mo',
  '₹2,00,000+/mo'
];

const GOAL_OPTIONS = [
  'Qualified B2B / Service Leads',
  'Booked Strategy Calls',
  'E-Commerce ROAS Scaling',
  'Meta Ads + AI Automation'
];

const FAQS = [
  {
    q: 'How fast can CastFlow launch our Meta Ads campaign?',
    a: 'We audit your offer, build your high-converting Meta lead funnel and AI follow-up workflows, and launch your first campaign batch within 7 business days.'
  },
  {
    q: 'Do you only run ads, or do you also build the landing page & CRM?',
    a: 'We build the complete system — Meta ad creatives, instant lead forms or custom landing pages, CRM pipeline, and automated WhatsApp + Email follow-ups so zero leads slip through.'
  },
  {
    q: 'What if we already ran Meta Ads before and didn’t get quality leads?',
    a: 'Most agencies optimize for cheap clicks. We add friction-smart qualification questions, custom landing hooks, and instant AI follow-up so you only talk to buyers ready to book.'
  },
  {
    q: 'Is there a long-term lock-in contract?',
    a: 'No. We work on transparent monthly sprints. You own your ad account, your pixel data, your landing page, and every lead inside your CRM.'
  },
  {
    q: 'What happens right after I submit this form?',
    a: 'Our growth team reviews your business details and sends a custom 5-minute Loom audit + strategy call invite on WhatsApp and Email within 24 hours.'
  }
];

const MetaAdsPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    whatsapp: '',
    email: '',
    website: '',
    budget: BUDGET_OPTIONS[1],
    goal: GOAL_OPTIONS[0],
    notes: ''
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
        funnel: 'eatclutch-style-meta-ads-landing'
      };
      const ok = await saveLeadToDatabase(payload, 'meta_ads_landing');
      if (ok) {
        setSubmitted(true);
      } else {
        setErrorMsg('Something went wrong saving your request. Please try again or email support@castflow.in.');
      }
    } catch (err) {
      console.error('Meta Ads Lead submit error:', err);
      setErrorMsg('Unable to submit right now. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="clutch-page">
      <SEO
        title="Meta Ads & AI Lead Engine | CastFlow Agency"
        description="High-converting Meta Ads, custom lead funnels, and automated WhatsApp follow-up systems built by CastFlow Agency."
        url="/meta-ads"
      />

      {/* Top Announcement Marquee */}
      <div className="clutch-announce" aria-hidden="true">
        <div className="clutch-announce__track">
          <span>Q4 Growth Cohort · 15 Founding Agency Spots · Free Ad Account Audit · 7-Day Launch</span>
          <span>Q4 Growth Cohort · 15 Founding Agency Spots · Free Ad Account Audit · 7-Day Launch</span>
          <span>Q4 Growth Cohort · 15 Founding Agency Spots · Free Ad Account Audit · 7-Day Launch</span>
          <span>Q4 Growth Cohort · 15 Founding Agency Spots · Free Ad Account Audit · 7-Day Launch</span>
        </div>
      </div>

      {/* Dedicated Minimal Header */}
      <header className="clutch-header">
        <div className="clutch-wrap clutch-header__in">
          <a href="#top" className="clutch-logo">
            <span className="clutch-logo__dot" />
            CASTFLOW
          </a>
          <nav className="clutch-nav" aria-label="Page sections">
            <a href="#system">The System</a>
            <a href="#compare">Us vs Them</a>
            <a href="#lead-form">Apply Now</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a href="#lead-form" className="clutch-btn clutch-btn--sm">
            Get Free Audit
          </a>
        </div>
      </header>

      <main id="top">
        {/* 1. HERO SECTION */}
        <section className="clutch-hero">
          <div className="clutch-wrap clutch-hero__grid">
            <div>
              <span className="clutch-label">CastFlow Meta Ads Engine</span>
              <h1 className="clutch-display clutch-display--xl">
                Stop burning ad spend.<br />
                Book real buyers.
              </h1>
              <p className="clutch-hero__sub">
                We combine scroll-stopping Meta Ads, high-intent lead forms, and instant AI WhatsApp follow-up so your calendar fills with qualified prospects — not dead leads.
              </p>

              <div className="clutch-pills">
                <span className="clutch-pill"><Zap size={15} /> 7-Day Launch</span>
                <span className="clutch-pill"><BarChart3 size={15} /> Revenue-Tracked</span>
                <span className="clutch-pill"><MessageSquare size={15} /> Instant WhatsApp AI</span>
                <span className="clutch-pill"><ShieldCheck size={15} /> Zero Long-Term Lock-In</span>
              </div>

              <div className="clutch-hero__actions">
                <a href="#lead-form" className="clutch-btn">
                  Claim Free Ad Audit <ArrowRight size={20} />
                </a>
                <a href="#system" className="clutch-btn clutch-btn--ghost">
                  See how it works
                </a>
              </div>

              <p className="clutch-hero__meta">
                7 of 15 founding spots left this month · Custom 5-min Loom audit included free
              </p>
            </div>

            {/* Bold Retro Snapshot Card */}
            <aside className="clutch-hero-card" aria-label="CastFlow performance snapshot">
              <span className="clutch-hero-card__badge">Built for Indian & Global Brands</span>
              <h2 className="clutch-display clutch-display--md">
                Clicks don&apos;t pay the bills.<br />Appointments do.
              </h2>
              <p style={{ fontSize: '0.95rem', color: 'var(--brown)' }}>
                Every campaign we ship connects your Meta Ad directly to a qualification form and an automated CRM pipeline.
              </p>
              <div className="clutch-metric-grid">
                <div className="clutch-metric">
                  <b>&lt; 60s</b>
                  <span>Automated WhatsApp reply time</span>
                </div>
                <div className="clutch-metric">
                  <b>100%</b>
                  <span>Pixel + CAPI conversion tracking</span>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Ticker */}
        <div className="clutch-ticker" aria-hidden="true">
          <div className="clutch-ticker__track">
            <span>ZERO VANITY METRICS ✦ ZERO WASTED AD SPEND ✦ 100% PIPELINE TRACKED ✦ AI FOLLOW-UP BUILT IN ✦ ZERO VANITY METRICS ✦ ZERO WASTED AD SPEND ✦ 100% PIPELINE TRACKED ✦ AI FOLLOW-UP BUILT IN ✦</span>
          </div>
        </div>

        {/* 2. WHAT YOU GET (Two Bold Cards) */}
        <section id="system" className="clutch-field clutch-field--sky">
          <div className="clutch-wrap">
            <span className="clutch-label">The Two-Part Growth Stack</span>
            <h2 className="clutch-display">One ad engine.<br />One AI closer.</h2>
            <p className="clutch-script" style={{ marginTop: '6px' }}>
              Both working together 24/7.
            </p>

            <div className="clutch-cards-2">
              <article className="clutch-engine-card clutch-engine-card--cream">
                <span className="clutch-label" style={{ marginBottom: 0 }}>Part 01 · Acquisition</span>
                <h3 className="clutch-display clutch-display--md">Meta Ads &amp; Creative</h3>
                <p style={{ color: 'var(--brown)' }}>
                  Research-backed hooks, thumb-stopping statics &amp; reels, and laser-focused audience testing that bring in buyers, not freebie hunters.
                </p>
                <ul>
                  <li><Check size={18} color="#c21a1d" /> Competitor ad spy &amp; offer positioning</li>
                  <li><Check size={18} color="#c21a1d" /> Custom static + UGC-style ad angles</li>
                  <li><Check size={18} color="#c21a1d" /> Meta Pixel + Conversions API setup</li>
                  <li><Check size={18} color="#c21a1d" /> Weekly ROAS &amp; CPL optimization</li>
                </ul>
              </article>

              <article className="clutch-engine-card clutch-engine-card--cream">
                <span className="clutch-label" style={{ marginBottom: 0 }}>Part 02 · Conversion</span>
                <h3 className="clutch-display clutch-display--md">Lead Form &amp; AI CRM</h3>
                <p style={{ color: 'var(--brown)' }}>
                  The moment someone submits your Meta Lead Form, our automation qualifies them, books their slot, and notifies your sales team.
                </p>
                <ul>
                  <li><Check size={18} color="#c21a1d" /> High-intent Meta Instant Form / Landing Page</li>
                  <li><Check size={18} color="#c21a1d" /> Instant WhatsApp + Email greeting in &lt;60s</li>
                  <li><Check size={18} color="#c21a1d" /> Automated 7-day no-show &amp; follow-up drips</li>
                  <li><Check size={18} color="#c21a1d" /> Live CastFlow CRM dashboard access</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* 3. US VS THEM TABLE */}
        <section id="compare" className="clutch-field clutch-field--cream">
          <div className="clutch-wrap">
            <span className="clutch-label">CastFlow vs Everyone Else</span>
            <h2 className="clutch-display">Us vs Them.</h2>
            <p style={{ maxWidth: '58ch', marginTop: '8px', color: 'var(--brown)' }}>
              Most agencies stop the moment a lead clicks submit. That&apos;s literally where your revenue starts.
            </p>

            <div className="clutch-table-wrap">
              <table className="clutch-table">
                <thead>
                  <tr>
                    <th>What Matters</th>
                    <th className="is-us">CastFlow Agency</th>
                    <th>Regular Agencies</th>
                    <th>Freelancers</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Primary Goal</strong></td>
                    <td className="is-us">Booked calls &amp; revenue</td>
                    <td>Cheap clicks &amp; impressions</td>
                    <td>Just running boosted posts</td>
                  </tr>
                  <tr>
                    <td><strong>Lead Follow-Up</strong></td>
                    <td className="is-us">Automated in &lt;60 seconds</td>
                    <td>Manual spreadsheet exports</td>
                    <td>None</td>
                  </tr>
                  <tr>
                    <td><strong>Landing &amp; Lead Funnel</strong></td>
                    <td className="is-us">Custom-built &amp; included</td>
                    <td>Extra ₹30k–₹50k charge</td>
                    <td>Basic template</td>
                  </tr>
                  <tr>
                    <td><strong>Reporting</strong></td>
                    <td className="is-us">Live CRM + Cost per Booking</td>
                    <td>PDF once a month</td>
                    <td>Screenshots on WhatsApp</td>
                  </tr>
                  <tr>
                    <td><strong>Lock-in Contracts</strong></td>
                    <td className="is-us">Zero lock-in</td>
                    <td>6-month retainers</td>
                    <td>Unpredictable</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 4. SCARCITY TICKET + AGENCY NOTE */}
        <section className="clutch-field clutch-field--night">
          <div className="clutch-wrap clutch-story-grid">
            <div className="clutch-ticket">
              <span className="clutch-label" style={{ color: 'var(--ink)', marginBottom: 0 }}>Monthly Intake</span>
              <div className="clutch-ticket__num">07</div>
              <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>of 15 spots left</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--brown)' }}>Next slot: #0009</div>
            </div>

            <article className="clutch-letter">
              <span className="clutch-label" style={{ marginBottom: 0 }}>Why we cap clients at 15/month</span>
              <h2 className="clutch-display clutch-display--md" style={{ color: 'var(--cream)' }}>
                Quality over volume. Always.
              </h2>
              <p>
                We don&apos;t hand your ad account to a junior intern managing 40 other brands. Every campaign at CastFlow is researched, written, and automated by our core growth &amp; engineering team.
              </p>
              <p>
                Because we build your custom funnel, CRM pipeline, and AI follow-ups alongside your Meta Ads, we only onboard <strong>15 new growth partners each month</strong>.
              </p>
              <p className="clutch-script" style={{ marginTop: '4px' }}>
                — Team CastFlow
              </p>
            </article>
          </div>
        </section>

        {/* 5. META AD LEAD FORM SECTION */}
        <section id="lead-form" className="clutch-field clutch-field--red">
          <div className="clutch-wrap clutch-form-grid">
            <div>
              <span className="clutch-label">Apply for your custom growth plan</span>
              <h2 className="clutch-display">
                Claim your free<br />Meta Ads audit.
              </h2>
              <p style={{ marginTop: '14px', fontSize: '1.05rem', maxWidth: '44ch' }}>
                Fill out this quick 60-second Meta Ads intake form. We&apos;ll audit your current funnel, map out your ad angles, and send you a custom action plan.
              </p>

              <ul style={{ marginTop: '24px', display: 'grid', gap: '12px', listStyle: 'none', padding: 0 }}>
                <li style={{ display: 'flex', gap: '10px', alignItems: 'center', fontWeight: 600 }}>
                  <Sparkles size={18} color="#e9ac10" /> Free 5-minute Loom audit of your offer &amp; ads
                </li>
                <li style={{ display: 'flex', gap: '10px', alignItems: 'center', fontWeight: 600 }}>
                  <Check size={18} color="#e9ac10" /> Custom CPL &amp; ROAS projection for your niche
                </li>
                <li style={{ display: 'flex', gap: '10px', alignItems: 'center', fontWeight: 600 }}>
                  <Check size={18} color="#e9ac10" /> Zero obligation — keep the strategy either way
                </li>
              </ul>
            </div>

            <div className="clutch-form-card">
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '24px 8px', display: 'grid', gap: '14px' }}>
                  <div style={{
                    width: '64px', height: '64px', borderRadius: '50%', background: 'var(--mustard)',
                    border: '3px solid var(--ink)', display: 'grid', placeItems: 'center', margin: '0 auto'
                  }}>
                    <Check size={32} color="#311718" strokeWidth={3} />
                  </div>
                  <h3 className="clutch-display clutch-display--md">Spot Reserved!</h3>
                  <p style={{ color: 'var(--brown)' }}>
                    Thank you, <strong>{formData.name}</strong>. Your Meta Ads audit request has been saved to our CastFlow growth desk. We&apos;ll reach out on WhatsApp (<strong>{formData.whatsapp}</strong>) within 24 hours.
                  </p>
                  <button
                    type="button"
                    className="clutch-btn clutch-btn--mustard"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: '', company: '', whatsapp: '', email: '', website: '',
                        budget: BUDGET_OPTIONS[1], goal: GOAL_OPTIONS[0], notes: ''
                      });
                    }}
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <span className="clutch-label" style={{ marginBottom: '2px' }}>Meta Ads Lead Form</span>
                  <h3 className="clutch-display clutch-display--md">Tell us about your business</h3>

                  <div className="clutch-form-fields">
                    <div className="clutch-form-row">
                      <div className="clutch-field-group">
                        <label htmlFor="ma-name">Full Name *</label>
                        <input
                          id="ma-name"
                          name="name"
                          type="text"
                          required
                          placeholder="e.g. Rahul Sharma"
                          value={formData.name}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="clutch-field-group">
                        <label htmlFor="ma-company">Brand / Business Name *</label>
                        <input
                          id="ma-company"
                          name="company"
                          type="text"
                          required
                          placeholder="e.g. Apex Clinics"
                          value={formData.company}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="clutch-form-row">
                      <div className="clutch-field-group">
                        <label htmlFor="ma-whatsapp">WhatsApp Number *</label>
                        <input
                          id="ma-whatsapp"
                          name="whatsapp"
                          type="tel"
                          required
                          placeholder="+91 98765 43210"
                          value={formData.whatsapp}
                          onChange={handleChange}
                        />
                      </div>
                      <div className="clutch-field-group">
                        <label htmlFor="ma-email">Work Email *</label>
                        <input
                          id="ma-email"
                          name="email"
                          type="email"
                          required
                          placeholder="you@company.com"
                          value={formData.email}
                          onChange={handleChange}
                        />
                      </div>
                    </div>

                    <div className="clutch-field-group">
                      <label htmlFor="ma-website">Website or Instagram Link</label>
                      <input
                        id="ma-website"
                        name="website"
                        type="text"
                        placeholder="https://yourbrand.com or @yourbrand"
                        value={formData.website}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="clutch-field-group">
                      <label>Monthly Meta Ad Budget *</label>
                      <div className="clutch-chip-group">
                        {BUDGET_OPTIONS.map((opt) => (
                          <label key={opt} className="clutch-chip">
                            <input
                              type="radio"
                              name="budget"
                              value={opt}
                              checked={formData.budget === opt}
                              onChange={handleChange}
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="clutch-field-group">
                      <label htmlFor="ma-goal">Primary Goal *</label>
                      <select id="ma-goal" name="goal" value={formData.goal} onChange={handleChange}>
                        {GOAL_OPTIONS.map((g) => (
                          <option key={g} value={g}>{g}</option>
                        ))}
                      </select>
                    </div>

                    <div className="clutch-field-group">
                      <label htmlFor="ma-notes">What are you selling &amp; who is your target customer?</label>
                      <textarea
                        id="ma-notes"
                        name="notes"
                        rows={3}
                        placeholder="Briefly describe your offer, ticket size, or current bottleneck..."
                        value={formData.notes}
                        onChange={handleChange}
                      />
                    </div>

                    {errorMsg && (
                      <p style={{ color: 'var(--red-deep)', fontWeight: 700, fontSize: '0.9rem' }}>
                        {errorMsg}
                      </p>
                    )}

                    <button type="submit" className="clutch-btn" disabled={submitting} style={{ width: '100%', marginTop: '6px' }}>
                      {submitting ? 'Submitting...' : 'Claim My Free Meta Ads Audit →'}
                    </button>

                    <p style={{ fontSize: '0.78rem', textAlign: 'center', color: 'var(--brown)' }}>
                      100% confidential. No spam, ever.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* 6. FAQ SECTION */}
        <section id="faq" className="clutch-field clutch-field--sky">
          <div className="clutch-wrap clutch-faq-grid">
            <div>
              <span className="clutch-label">Meta Ads FAQ</span>
              <h2 className="clutch-display">The small print,<br />in big print.</h2>
              <p style={{ marginTop: '12px', color: 'var(--brown)' }}>
                Still have questions? Write to <a href="mailto:support@castflow.in" style={{ fontWeight: 700 }}>support@castflow.in</a>. A human reads every email.
              </p>
            </div>

            <div className="clutch-faq-list">
              {FAQS.map((item, idx) => (
                <details key={idx} className="clutch-qa" open={idx === 0}>
                  <summary>
                    <span>{item.q}</span>
                    <span aria-hidden="true" style={{ fontSize: '1.25rem', color: 'var(--red)' }}>+</span>
                  </summary>
                  <div className="clutch-qa__a">{item.a}</div>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="clutch-footer">
        <div className="clutch-wrap clutch-footer__in">
          <div>
            <div className="clutch-display" style={{ fontSize: '2rem', color: 'var(--cream)' }}>CASTFLOW AGENCY</div>
            <p style={{ fontSize: '0.85rem', opacity: 0.8 }}>Meta Ads · Custom Funnels · AI Automation</p>
          </div>
          <div style={{ fontSize: '0.85rem', opacity: 0.85 }}>
            © {new Date().getFullYear()} CastFlow · <a href="mailto:support@castflow.in" style={{ color: 'var(--mustard)' }}>support@castflow.in</a>
          </div>
        </div>
      </footer>

      {/* Sticky Mobile CTA */}
      <div className="clutch-sticky">
        <div style={{ fontSize: '0.82rem', fontWeight: 700, lineHeight: 1.2 }}>
          Free Meta Ads Audit<br />
          <span style={{ color: 'var(--red)', fontSize: '0.75rem' }}>7 of 15 spots left</span>
        </div>
        <a href="#lead-form" className="clutch-btn clutch-btn--sm">
          Apply Now →
        </a>
      </div>
    </div>
  );
};

export default MetaAdsPage;
