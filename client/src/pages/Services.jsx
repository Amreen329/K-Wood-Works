import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaCouch, FaHome, FaUtensils, FaDoorOpen, FaTv, FaPaintRoller,
  FaWrench, FaBuilding, FaChair,
} from 'react-icons/fa';
import SEO from '../components/SEO';
import './Services.css';

const services = [
  { icon: FaCouch, title: 'Custom Furniture', desc: 'Bespoke pieces designed for your space and lifestyle.', image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80' },
  { icon: FaHome, title: 'Home Interiors', desc: 'Complete interior woodwork solutions for every room.', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=80' },
  { icon: FaUtensils, title: 'Modular Kitchens', desc: 'Functional, beautiful kitchens with premium finishes.', image: 'https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&q=80' },
  { icon: FaDoorOpen, title: 'Wardrobes', desc: 'Walk-in and fitted wardrobes with smart storage.', image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600&q=80' },
  { icon: FaTv, title: 'TV Units', desc: 'Modern entertainment units with cable management.', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80' },
  { icon: FaPaintRoller, title: 'Wood Polishing', desc: 'Restore and protect wood with expert polishing.', image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&q=80' },
  { icon: FaWrench, title: 'Repairs', desc: 'Furniture repair, hinge replacement, and refinishing.', image: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&q=80' },
  { icon: FaBuilding, title: 'Office Interiors', desc: 'Desks, partitions, and storage for workspaces.', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80' },
  { icon: FaChair, title: 'Interior Works', desc: 'Paneling, ceilings, doors, and decorative woodwork.', image: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=600&q=80' },
];

export default function Services() {
  return (
    <>
      <SEO
        title="Services"
        description="Custom furniture, modular kitchens, wardrobes, wood polishing, repairs, and interior works."
      />
      <section className="page-hero">
        <div className="container">
          <span className="section-label">What We Do</span>
          <h1>Our Services</h1>
          <p>Comprehensive carpentry and interior solutions for homes and businesses.</p>
        </div>
      </section>

      <section className="section">
        <div className="container services-grid">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              className="service-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <div className="service-card__image">
                <img src={s.image} alt={s.title} loading="lazy" />
                <s.icon className="service-card__icon" />
              </div>
              <div className="service-card__body">
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <Link to="/contact">Get a Quote →</Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
