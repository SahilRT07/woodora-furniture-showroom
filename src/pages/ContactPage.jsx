import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, CheckCircle2, Info } from 'lucide-react';
import Button from '../components/common/Button';
import WhatsAppButton from '../components/common/WhatsAppButton';
import PageTransition from '../components/common/PageTransition';
import { showroomInfo } from '../data/siteContent';
import { useDocumentTitle } from '../utils/useDocumentTitle';
import './ContactPage.css';

export default function ContactPage() {
  useDocumentTitle(
    'Contact Showroom',
    'Connect with the WOODORA showroom team for product inquiries, private appointments, and custom furniture consultations.'
  );

  const [searchParams] = useSearchParams();
  const productParam = searchParams.get('product') || '';

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: productParam ? `Inquiry: ${productParam}` : 'Showroom Appointment',
    message: productParam
      ? `Hello WOODORA Showroom, I would like to inquire about the ${productParam}.`
      : '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(null);

  useEffect(() => {
    if (productParam) {
      setForm((prev) => ({
        ...prev,
        subject: `Inquiry: ${productParam}`,
        message: `Hello WOODORA Showroom, I would like to inquire about the ${productParam}.`,
      }));
    }
  }, [productParam]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim() && form.phone.replace(/[^\d]/g, '').length < 8) {
      next.phone = 'Please enter a valid phone number or leave blank.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setSubmitted({ ...form });
    setErrors({});
    setForm({
      name: '',
      email: '',
      phone: '',
      subject: 'Showroom Appointment',
      message: '',
    });
  };

  return (
    <PageTransition>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Private Concierge</span>
          <h1 className="page-header__title">Contact WOODORA Showroom</h1>
          <p className="page-header__subtitle">
            Schedule a showroom walk-through, request timber and fabric swatches, or ask about
            dimensions and custom sizing.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-layout">
          {/* Left: Showroom Information */}
          <div className="contact-info">
            <div className="contact-demo-banner">
              <Info size={18} aria-hidden="true" />
              <p>{showroomInfo.demoNotice}</p>
            </div>

            <div className="contact-info__block">
              <h2 className="contact-info__heading">Showroom Details (Demo)</h2>
              <ul className="contact-details">
                <li>
                  <MapPin size={18} className="contact-details__icon" aria-hidden="true" />
                  <div>
                    <strong>Showroom Address</strong>
                    <p>
                      {showroomInfo.addressLine1}
                      <br />
                      {showroomInfo.addressLine2}
                    </p>
                  </div>
                </li>
                <li>
                  <Phone size={18} className="contact-details__icon" aria-hidden="true" />
                  <div>
                    <strong>Telephone</strong>
                    <p>{showroomInfo.phoneDisplay}</p>
                  </div>
                </li>
                <li>
                  <Mail size={18} className="contact-details__icon" aria-hidden="true" />
                  <div>
                    <strong>Email Concierge</strong>
                    <p>{showroomInfo.emailDisplay}</p>
                  </div>
                </li>
                <li>
                  <Clock size={18} className="contact-details__icon" aria-hidden="true" />
                  <div>
                    <strong>Business Hours</strong>
                    {showroomInfo.hours.map((row) => (
                      <p key={row.days}>
                        {row.days}: {row.time}
                      </p>
                    ))}
                  </div>
                </li>
              </ul>
            </div>

            <div className="contact-whatsapp-card">
              <h3>Prefer Instant Messaging?</h3>
              <p>
                Connect directly with the showroom desk via WhatsApp for quick finish questions or
                catalogue guidance.
              </p>
              <WhatsAppButton
                message="Hello WOODORA Showroom, I would like to schedule a showroom visit and explore your furniture collections."
                label="Chat on WhatsApp"
                variant="solid"
                size="md"
              />
            </div>

            {/* Stylized Map Placeholder */}
            <div className="contact-map-placeholder" aria-label="Showroom Location Map Placeholder">
              <div className="contact-map-placeholder__grid" aria-hidden="true" />
              <div className="contact-map-placeholder__pin">
                <MapPin size={22} />
              </div>
              <div className="contact-map-placeholder__label">
                <span>Demo Map Placeholder</span>
                <strong>WOODORA Flagship Pavilion — Indiranagar (Demo Location)</strong>
                <small>Replace with your client’s Google Maps embed or coordinates</small>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="contact-form-card">
            <span className="eyebrow">Frontend Demo Form</span>
            <h2 className="contact-form-card__title">Send a Showroom Inquiry</h2>
            <p className="contact-form-card__note">
              This form validates inputs locally in the browser to demonstrate a client inquiry flow.
              No messages are stored or transmitted to a backend server.
            </p>

            {submitted && (
              <div className="contact-form-success" role="status">
                <CheckCircle2 size={20} />
                <div>
                  <strong>Demo Submission Confirmed</strong>
                  <p>
                    Thank you, {submitted.name}. Your inquiry regarding{' '}
                    <strong>{submitted.subject}</strong> passed client-side validation.
                  </p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="contact-form" noValidate>
              <div className="contact-form__field">
                <label htmlFor="contact-name">Full Name *</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className="contact-form__row">
                <div className="contact-form__field">
                  <label htmlFor="contact-email">Email Address *</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>

                <div className="contact-form__field">
                  <label htmlFor="contact-phone">Phone Number (Optional)</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98XXX XXXXX"
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </div>
              </div>

              <div className="contact-form__field">
                <label htmlFor="contact-subject">Inquiry Subject</label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Showroom Appointment / Product Inquiry"
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor="contact-message">Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about the pieces you are exploring, room dimensions, or preferred appointment time..."
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <span className="field-error">{errors.message}</span>}
              </div>

              <Button type="submit" variant="primary" size="lg" fullWidth>
                Send Demo Inquiry
              </Button>
            </form>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
