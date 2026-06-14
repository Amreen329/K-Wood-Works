import { Link } from 'react-router-dom';
import { FaWhatsapp, FaInstagram, FaPhone, FaEnvelope } from 'react-icons/fa';
import { useConfig, whatsappLink } from '../context/ConfigContext';
import './Footer.css';

export default function Footer() {
  const { businessName, phone, whatsapp, email, instagram } = useConfig();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <h3>{businessName}</h3>
          <p>Premium custom carpentry and furniture crafted with perfection for homes and businesses.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/designs">Designs</Link></li>
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul className="footer__contact">
            <li><a href={`tel:${phone}`}><FaPhone /> {phone}</a></li>
            <li><a href={`mailto:${email}`}><FaEnvelope /> {email}</a></li>
            <li>
              <a href={whatsappLink(whatsapp)} target="_blank" rel="noopener noreferrer">
                <FaWhatsapp /> WhatsApp
              </a>
            </li>
            {instagram && (
              <li>
                <a href={instagram} target="_blank" rel="noopener noreferrer">
                  <FaInstagram /> Instagram
                </a>
              </li>
            )}
          </ul>
        </div>
        <div>
          <h4>Hours</h4>
          <p>Mon – Sat: 9:00 AM – 7:00 PM</p>
        </div>
      </div>
      <div className="footer__bottom container">
        <p>&copy; {new Date().getFullYear()} {businessName}. All rights reserved.</p>
      </div>
    </footer>
  );
}
