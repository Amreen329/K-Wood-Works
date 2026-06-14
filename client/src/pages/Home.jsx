import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaAward, FaTools, FaClock, FaShieldAlt } from 'react-icons/fa';
import SEO from '../components/SEO';
import HeroCarousel from '../components/HeroCarousel';
import AnimatedCounter from '../components/AnimatedCounter';
import BeforeAfter from '../components/BeforeAfter';
import { getProjects, getCategories } from '../services/api';
import { useConfig, whatsappLink } from '../context/ConfigContext';
import './Home.css';

const whyUs = [
  { icon: FaAward, title: 'Premium Quality', desc: 'Finest materials and master craftsmanship in every piece.' },
  { icon: FaTools, title: 'Custom Design', desc: 'Tailored solutions designed around your space and lifestyle.' },
  { icon: FaClock, title: 'On-Time Delivery', desc: 'Reliable timelines with transparent project updates.' },
  { icon: FaShieldAlt, title: '5-Year Warranty', desc: 'Confidence in durability with our workmanship guarantee.' },
];

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [beforeAfter, setBeforeAfter] = useState(null);
  const { whatsapp } = useConfig();

  useEffect(() => {
    getCategories().then((r) => setCategories(r.data.slice(0, 8))).catch(() => {});
    getProjects({ limit: 1 })
      .then((r) => {
        const p = r.data.find((x) => x.beforeImage && x.afterImage) || r.data[0];
        if (p?.beforeImage) setBeforeAfter(p);
      })
      .catch(() => {});
  }, []);

  return (
    <>
      <SEO />
      <HeroCarousel />

      <section className="section intro">
        <div className="container">
          <div className="intro__grid">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="section-label">Welcome</span>
              <h2 className="section-title">Crafting Furniture with Perfection</h2>
              <p>
                For over 18 years, we have transformed homes and offices with bespoke wooden
                furniture — from modular kitchens and wardrobes to custom TV units and traditional
                pooja mandirs. Every project reflects our passion for wood and commitment to excellence.
              </p>
              <Link to="/about" className="btn btn-outline">Our Story</Link>
            </motion.div>
            <motion.div
              className="intro__image"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&q=80"
                alt="Carpentry workshop"
                loading="lazy"
              />
            </motion.div>
          </div>
        </div>
      </section>

      

      {beforeAfter && (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <span className="section-label">Transformation</span>
              <h2 className="section-title">Before & After</h2>
            </div>
            <BeforeAfter
              before={beforeAfter.beforeImage}
              after={beforeAfter.afterImage}
              title={beforeAfter.title}
            />
          </div>
        </section>
      )}

      <section className="section why-us">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Why Us</span>
            <h2 className="section-title">Why Choose Us</h2>
          </div>
          <div className="why-grid">
            {whyUs.map((item, i) => (
              <motion.div
                key={item.title}
                className="why-card glass"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <item.icon className="why-card__icon" />
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section stats-section">
        <div className="container stats-grid">
          <div className="stat-item">
            <span className="stat-number"><AnimatedCounter end={18} suffix="+" /></span>
            <span className="stat-label">Years of Experience</span>
          </div>
          <div className="stat-item">
            <span className="stat-number"><AnimatedCounter end={250} suffix="+" /></span>
            <span className="stat-label">Projects Completed</span>
          </div>
          <div className="stat-item">
            <span className="stat-number"><AnimatedCounter end={250} suffix="+" /></span>
            <span className="stat-label">Happy Customers</span>
          </div>
        </div>
      </section>

      <section className="section contact-preview">
        <div className="container contact-preview__inner glass">
          <h2>Ready to Transform Your Space?</h2>
          <p>Get a free consultation and quote for your custom furniture project.</p>
          <div className="contact-preview__actions">
            <Link to="/contact" className="btn btn-primary">Contact Us</Link>
            <a
              href={whatsappLink(whatsapp)}
              className="btn btn-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
