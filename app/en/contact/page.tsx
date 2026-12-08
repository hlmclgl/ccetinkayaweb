'use client';

import React, { useState } from 'react';

export default function EnglishContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    org: '',
    topic: '',
    msg: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          organization: formData.org,
          topic: formData.topic,
          message: formData.msg,
        }),
      });

      if (res.ok) {
        setStatus({
          type: 'success',
          message:
            'Your inquiry has been successfully sent. We will respond to you promptly. Thank you.',
        });
        setFormData({
          name: '',
          email: '',
          phone: '',
          org: '',
          topic: '',
          msg: '',
        });
      } else {
        const data = await res.json().catch(() => ({}));
        setStatus({
          type: 'error',
          message:
            data.error ||
            'An error occurred while sending your message. Please contact ccetinkaya@atu.edu.tr directly.',
        });
      }
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          'Network connection error. Please send an email directly to ccetinkaya@atu.edu.tr.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Coordination &amp; Inquiries</span>
          <h1 className="section-title">Contact &amp; Appointment Request</h1>
          <p className="section-desc">
            Contact information and request form for corporate consulting projects, executive training, and academic
            research.
          </p>
        </div>

        <div className="contact-layout">
          {/* Bilgi Paneli */}
          <div className="contact-info-panel">
            <h2 style={{ fontSize: '1.4rem', marginBottom: '20px' }}>Academic Contact Information</h2>

            <div className="contact-row">
              <div className="contact-row-label">University &amp; Department</div>
              <div className="contact-row-value">Adana Alparslan Türkeş Science and Technology University</div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Head of the Information Technologies Department
              </div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Department of Management Information Systems
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-row-label">Campus Address</div>
              <div className="contact-row-value">Balcali Mah. Guney Kampus 10 Sokak No:1U</div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                01250 Saricam / Adana / TÜRKİYE
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-row-label">Email Address</div>
              <div className="contact-row-value">
                <a
                  href="mailto:ccetinkaya@atu.edu.tr"
                  style={{ color: 'var(--oxford-blue)', textDecoration: 'underline' }}
                >
                  ccetinkaya@atu.edu.tr
                </a>
              </div>
            </div>

            <div className="contact-row">
              <div className="contact-row-label">Student Advising Office Hours</div>
              <div className="contact-row-value">Tuesday: 14:00 - 16:30 &bull; Thursday: 10:00 - 12:00</div>
              <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                Faculty of Economics, Administrative and Social Sciences, Room 312
              </div>
            </div>

            <div className="contact-row" style={{ marginBottom: 0 }}>
              <div className="contact-row-label">Important Notice</div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.6, marginTop: '4px' }}>
                For graduate thesis supervisions, student advising hours, and course resources, please write from your
                official university email address.
              </p>
            </div>
          </div>

          {/* Form Paneli */}
          <div className="form-panel">
            <h2 style={{ fontSize: '1.4rem', marginBottom: '20px' }}>Meeting &amp; Proposal Inquiry Form</h2>

            {status && (
              <div
                id="form-status"
                style={{
                  display: 'block',
                  padding: '12px 16px',
                  backgroundColor: status.type === 'success' ? '#ecfdf5' : '#fef2f2',
                  border: `1px solid ${status.type === 'success' ? '#a7f3d0' : '#fecaca'}`,
                  color: status.type === 'success' ? '#065f46' : '#991b1b',
                  borderRadius: 'var(--radius-sm)',
                  marginBottom: '16px',
                  fontSize: '0.9rem',
                }}
              >
                {status.message}
              </div>
            )}

            <form id="academic-contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="c-name" className="form-label">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="c-name"
                  name="name"
                  className="form-control"
                  required
                  placeholder="Your Full Name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div className="form-group">
                  <label htmlFor="c-email" className="form-label">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="c-email"
                    name="email"
                    className="form-control"
                    required
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="c-phone" className="form-label">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="c-phone"
                    name="phone"
                    className="form-control"
                    placeholder="+90 5XX XXX XX XX"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="c-org" className="form-label">
                  Company / Institution / University
                </label>
                <input
                  type="text"
                  id="c-org"
                  name="org"
                  className="form-control"
                  placeholder="Your organization name"
                  value={formData.org}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="c-topic" className="form-label">
                  Inquiry Topic *
                </label>
                <select
                  id="c-topic"
                  name="topic"
                  className="form-control"
                  required
                  value={formData.topic}
                  onChange={handleChange}
                >
                  <option value="" disabled>
                    Please select a topic
                  </option>
                  <option value="danismanlik">Enterprise Consulting Project</option>
                  <option value="powerbi">Power BI &amp; Business Intelligence Training</option>
                  <option value="tedarik">Supply Chain &amp; Logistics Optimization</option>
                  <option value="yapayzeka">Artificial Intelligence for Executives</option>
                  <option value="ddx">TÜBİTAK DDX Digital Maturity Audit</option>
                  <option value="konferans">Keynote / Conference Speaking</option>
                  <option value="akademik">Academic Research &amp; Joint Publication</option>
                  <option value="diger">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="c-msg" className="form-label">
                  Message *
                </label>
                <textarea
                  id="c-msg"
                  name="msg"
                  className="form-control"
                  required
                  placeholder="Please describe your inquiry, scope, or timeline..."
                  value={formData.msg}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={loading}>
                {loading ? 'Submitting...' : 'Submit Inquiry →'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}
