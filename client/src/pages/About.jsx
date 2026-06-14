import { motion } from 'framer-motion';
import SEO from '../components/SEO';
import './About.css';

const timeline = [
  { year: '2006', title: 'Started Workshop', desc: 'Opened our first carpentry workshop with a passion for quality woodwork.' },
  { year: '2010', title: 'Modular Kitchens', desc: 'Expanded into full modular kitchen design and installation.' },
  { year: '2015', title: 'Commercial Projects', desc: 'Began serving offices and commercial interior clients.' },
  { year: '2020', title: 'Premium Finishes', desc: 'Introduced advanced finishing techniques and imported hardware.' },
  { year: '2024', title: '250+ Projects', desc: 'Celebrated over 250 completed projects across Guntur, Vijayawada and surrounding areas.' },
];

const skills = [
  'Modular Kitchens', 'Custom Wardrobes', 'TV Units', 'Solid Wood Furniture',
  'Pooja Units', 'Office Interiors', 'Wood Polishing', 
];

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about our carpentry business — 18+ years of craftsmanship, values, and expertise."
      />
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Our Story</span>
          <h1>About Us</h1>
          <p>Master craftsmen dedicated to transforming spaces with premium woodwork.</p>
        </div>
      </section>

      <section className="section">
        <div className="container about-story">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Built on Craft, Driven by Passion</h2>
            <p>
              What began as a small family workshop has grown into one of the region&apos;s most
              trusted names in custom carpentry. We believe every piece of furniture should tell a
              story — of quality materials, skilled hands, and attention to detail that lasts generations.
            </p>
            <p>
              From the first sketch to the final polish, we work closely with homeowners, interior
              designers, and businesses to deliver furniture that is as functional as it is beautiful.
            </p>
          </motion.div>
          <img
            src="https://images.unsplash.com/photo-1504148455328-c376907d081c?w=800&q=80"
            alt="Workshop"
            loading="lazy"
          />
        </div>
      </section>

      <section className="section about-mission">
        <div className="container">
          <div className="mission-grid">
            <div className="mission-card glass">
              <h3>Our Mission</h3>
              <p>To deliver exceptional custom woodwork that elevates every space we touch.</p>
            </div>
            <div className="mission-card glass">
              <h3>Our Values</h3>
              <p>Integrity, craftsmanship, punctuality, and lasting relationships with every client.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '2rem' }}>
            Skills & Specialties
          </h2>
          <div className="skills-grid">
            {skills.map((s) => (
              <span key={s} className="skill-tag">{s}</span>
            ))}
          </div>
        </div>
      </section>

      
      <section className="section">
        <div className="container team-grid">
          <img src="https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&q=80" alt="Team" loading="lazy" />
          <img src="https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=600&q=80" alt="Workshop" loading="lazy" />
          <img src="https://images.unsplash.com/photo-1556911220-bff31c812dba?w=600&q=80" alt="Kitchen project" loading="lazy" />
        </div>
      </section>
    </>
  );
}
