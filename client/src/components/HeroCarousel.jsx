import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { useConfig, whatsappLink } from '../context/ConfigContext';
import './HeroCarousel.css';

const slides = [
  {
    image: 'https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=1920&q=80',
    title: 'Crafting Furniture with Perfection',
    subtitle: 'Bespoke woodwork for homes that inspire',
  },
  {
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1920&q=80',
    title: 'Luxury Modular Kitchens',
    subtitle: 'Designed for beauty, built for life',
  },
  {
    image: 'https://images.unsplash.com/photo-1617806119703-75447faba769?w=1920&q=80',
    title: 'Timeless Wooden Interiors',
    subtitle: '18+ years of master craftsmanship',
  },
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const { whatsapp } = useConfig();

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, []);

  const slide = slides[index];

  return (
    <section className="hero">
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          className="hero__bg"
          style={{ backgroundImage: `url(${slide.image})` }}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
        />
      </AnimatePresence>
      <div className="hero__overlay" />
      <div className="container hero__content">
        <motion.div
          key={`text-${index}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="hero__label">Premium Carpentry & Furniture</span>
          <h1>{slide.title}</h1>
          <p>{slide.subtitle}</p>
          <div className="hero__actions">
            <Link to="/designs" className="btn btn-primary">View Designs</Link>
            <a
              href={whatsappLink(whatsapp, 'Hello! I would like to discuss a carpentry project.')}
              className="btn btn-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp /> Contact on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
      <div className="hero__dots">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            className={i === index ? 'active' : ''}
            onClick={() => setIndex(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
