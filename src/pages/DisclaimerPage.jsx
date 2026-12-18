import React, { useEffect } from 'react';
import { ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

const DisclaimerPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ paddingTop: '100px', minHeight: '100vh', background: '#f5f5f5', color: '#1A1A1A' }}>
      <SEO
        title="Disclaimer"
        description="Official Disclaimer for CastFlow, an independent student-led technology and creative initiative focused on practical learning, collaboration, and portfolio building."
        url="/disclaimer"
      />

      {/* HEADER SECTION */}
      <section style={{ padding: '6rem 2rem', textAlign: 'center', position: 'relative' }}>
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ margin: '0 auto 2rem auto', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', fontWeight: 700, letterSpacing: '2px', color: '#1A1A1A' }}>
            <ShieldAlert size={16} /> LEGAL &amp; TRANSPARENCY
          </div>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', marginBottom: '1.5rem', fontWeight: 600, letterSpacing: '-1.5px', color: '#1A1A1A' }}>
            Disclaimer
          </h1>
          <p style={{ fontSize: '1.15rem', color: '#666', lineHeight: 1.6 }}>
            Important information regarding CastFlow&apos;s student-led initiative, portfolio projects, third-party intellectual property, and collaborations.
          </p>
        </div>
      </section>

      {/* CONTENT SECTION */}
      <section style={{ padding: '0 2rem 6rem 2rem' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', padding: '4rem', borderRadius: '24px', background: '#fff', boxShadow: '0 20px 60px rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>

            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 600, marginBottom: '1rem', color: '#1A1A1A', letterSpacing: '-0.5px' }}>1. Nature and Purpose of CastFlow</h2>
              <p style={{ color: '#666', lineHeight: 1.8, fontSize: '1.05rem' }}>
                CastFlow is an independent, student-led technology and creative initiative where students collaborate, explore new technologies, gain practical experience, and build their professional portfolios through real-world projects. The platform exists primarily to support education, practical skill development, technical experimentation, and collaborative portfolio building.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 600, marginBottom: '1rem', color: '#1A1A1A', letterSpacing: '-0.5px' }}>2. Student Participation</h2>
              <p style={{ color: '#666', lineHeight: 1.8, fontSize: '1.05rem' }}>
                Participants and contributors featured on CastFlow are primarily students and independent learners working collaboratively on software, web, design, and automation projects. Participation in CastFlow is aimed at hands-on learning and portfolio development rather than representing an institutional or corporate employment relationship.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 600, marginBottom: '1rem', color: '#1A1A1A', letterSpacing: '-0.5px' }}>3. Educational and Portfolio Activities</h2>
              <p style={{ color: '#666', lineHeight: 1.8, fontSize: '1.05rem' }}>
                Materials, case studies, demonstrations, prototypes, and technical examples showcased on this website are presented for educational, informational, and portfolio demonstration purposes. Outcomes shown in sample demonstrations or past projects reflect specific project contexts and do not constitute guarantees of future performance or results.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 600, marginBottom: '1rem', color: '#1A1A1A', letterSpacing: '-0.5px' }}>4. Independent Project Contributions</h2>
              <p style={{ color: '#666', lineHeight: 1.8, fontSize: '1.05rem' }}>
                Projects displayed on this website represent the work, technical exploration, and learning experiences of individual student contributors. Opinions, designs, or implementations within individual contributor profiles or project demos belong to the respective contributors and do not necessarily represent any university, academic institution, or external organization.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 600, marginBottom: '1rem', color: '#1A1A1A', letterSpacing: '-0.5px' }}>5. Third-Party Intellectual Property</h2>
              <p style={{ color: '#666', lineHeight: 1.8, fontSize: '1.05rem' }}>
                All third-party trademarks, logos, brand names, product visuals, and intellectual property appearing on this website belong to their respective owners. Their appearance in portfolio showcases, demos, or technical references does not imply any official partnership, affiliation, sponsorship, authorization, or endorsement unless expressly stated.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 600, marginBottom: '1rem', color: '#1A1A1A', letterSpacing: '-0.5px' }}>6. Accuracy of Third-Party Supplied Information</h2>
              <p style={{ color: '#666', lineHeight: 1.8, fontSize: '1.05rem' }}>
                Where project briefs, descriptions, brand assets, or external links are supplied by third-party collaborators, event organizers, or contributors, CastFlow relies on the accuracy and authorization represented by the submitting party and does not independently warrant the completeness or accuracy of third-party supplied information.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 600, marginBottom: '1rem', color: '#1A1A1A', letterSpacing: '-0.5px' }}>7. Project Ownership and Permissions</h2>
              <p style={{ color: '#666', lineHeight: 1.8, fontSize: '1.05rem' }}>
                Contributors retain credit for their original learning work unless otherwise agreed in writing for a specific collaboration. Any collaborator or partner commissioning custom deliverables receives only the usage or ownership rights explicitly agreed upon in the corresponding project scope or agreement.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 600, marginBottom: '1rem', color: '#1A1A1A', letterSpacing: '-0.5px' }}>8. Content Removal Requests</h2>
              <p style={{ color: '#666', lineHeight: 1.8, fontSize: '1.05rem' }}>
                We respect intellectual property rights and privacy. If you are a rights holder or authorized representative and believe any trademark, logo, screenshot, or content displayed on CastFlow requires correction, attribution, or removal, please{' '}
                <Link to="/contact" style={{ color: '#1A73E8', textDecoration: 'underline' }}>contact us</Link>{' '}
                or email <a href="mailto:support@castflow.in" style={{ color: '#1A73E8', textDecoration: 'none' }}>support@castflow.in</a> with relevant details, and we will review and act promptly.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 600, marginBottom: '1rem', color: '#1A1A1A', letterSpacing: '-0.5px' }}>9. Limitations of Liability</h2>
              <p style={{ color: '#666', lineHeight: 1.8, fontSize: '1.05rem' }}>
                To the maximum extent permitted by applicable law, CastFlow and its student contributors shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of data, revenue, or profits arising from your access to or use of this website, its educational materials, or third-party links.
              </p>
            </div>

            <div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: 600, marginBottom: '1rem', color: '#1A1A1A', letterSpacing: '-0.5px' }}>10. Paid Collaborations and Applicable Terms</h2>
              <p style={{ color: '#666', lineHeight: 1.8, fontSize: '1.05rem' }}>
                While CastFlow is centered on student learning and portfolio building, select project collaborations or technical builds may involve agreed fees or milestone-based compensation. Any paid collaboration is governed by our{' '}
                <Link to="/terms" style={{ color: '#1A73E8', textDecoration: 'underline' }}>Terms &amp; Conditions</Link>,{' '}
                <Link to="/refund-policy" style={{ color: '#1A73E8', textDecoration: 'underline' }}>Refund Policy</Link>, and{' '}
                <Link to="/privacy" style={{ color: '#1A73E8', textDecoration: 'underline' }}>Privacy Policy</Link>, as well as any written scope agreed upon prior to starting work.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default DisclaimerPage;
