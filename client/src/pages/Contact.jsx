import { useState } from 'react';
import { FaWhatsapp, FaPhone, FaEnvelope, FaClock, FaMapMarkerAlt } from 'react-icons/fa';
import SEO from '../components/SEO';
import { submitContact } from '../services/api';
import { useConfig, whatsappLink } from '../context/ConfigContext';
import './Contact.css';

export default function Contact() {
  const { phone, whatsapp, email, businessName } = useConfig();
  const [form, setForm] = useState({
    name: '', email: '', phone: '', subject: '', message: '', serviceType: '',
  });
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await submitContact(form);
      setStatus('success');
      setForm({ name: '', email: '', phone: '', subject: '', message: '', serviceType: '' });
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      <SEO title="Contact" description="Get in touch for custom carpentry quotes and consultations." />
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Get in Touch</span>
          <h1>Contact Us</h1>
          <p>We&apos;d love to hear about your project. Reach out for a free consultation.</p>
        </div>
      </section>

      <section className="section contact-page">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2>{businessName}</h2>
            <ul>
              <li>
                <FaPhone />
                <a href={`tel:${phone}`}>{phone}</a>
              </li>
              <li>
                <FaEnvelope />
                <a href={`mailto:${email}`}>{email}</a>
              </li>
              <li>
                <FaWhatsapp />
                <a href={whatsappLink(whatsapp)} target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
              </li>
              <li>
                <FaClock />
                <span>Mon – Sat: 9 AM – 7 PM </span>
              </li>
              <li>
                <FaMapMarkerAlt />
                <span>Service areas: Guntur, Vijayawada and surrounding areas</span>
              </li>
            </ul>
            <a href={whatsappLink(whatsapp)} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">
              <FaWhatsapp /> WhatsApp Us
            </a>
          </div>

          <form className="contact-form glass" onSubmit={handleSubmit}>
            <h3>Send a Message</h3>
            <input
              required
              placeholder="Your name *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              required
              type="email"
              placeholder="Email *"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            <input
              type="tel"
              placeholder="Phone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            <select
              value={form.serviceType}
              onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
            >
              <option value="">Select service</option>
              <option>Custom Furniture</option>
              <option>Modular Kitchen</option>
              <option>Wardrobe</option>
              <option>TV Unit</option>
              <option>Office Interior</option>
              <option>Other</option>
            </select>
            <input
              placeholder="Subject"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
            />
            <textarea
              required
              rows={5}
              placeholder="Your message *"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            <button type="submit" className="btn btn-primary" disabled={status === 'loading'}>
              {status === 'loading' ? 'Sending...' : 'Send Message'}
            </button>
            {status === 'success' && <p className="form-success">Message sent! We&apos;ll reply soon.</p>}
            {status === 'error' && <p className="form-error">Failed to send. Please try WhatsApp.</p>}
          </form>
        </div>

        
      </section>
    </>
  );
}
