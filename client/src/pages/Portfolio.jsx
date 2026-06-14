import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch } from 'react-icons/fi';
import SEO from '../components/SEO';
import ProjectCard from '../components/ProjectCard';
import Lightbox from '../components/Lightbox';
import { getProjects } from '../services/api';
import './Portfolio.css';

const ALL_CATEGORIES = [
  'Cupboards', 'TV Units', 'Cots', 'Deewan Cots', 'Dining Tables',
  'Modular Kitchens', 'Wardrobes', 'Wooden Doors', 'Office Furniture',
  'Ceiling Works', 'Pooja Units', 'Custom Furniture',
];

export default function Portfolio() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(searchParams.get('category') || 'all');
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setCategory(cat);
  }, [searchParams]);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (category !== 'all') params.category = category;
    if (search) params.search = search;
    getProjects(params)
      .then((r) => setProjects(r.data))
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, [category, search]);

  const handleCategory = (cat) => {
    setCategory(cat);
    if (cat === 'all') searchParams.delete('category');
    else searchParams.set('category', cat);
    setSearchParams(searchParams);
  };

  return (
    <>
      <SEO
        title="Designs"
        description="Browse our completed carpentry designs — kitchens, wardrobes, TV units, and custom furniture."
      />
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Our Work</span>
          <h1>Design Gallery</h1>
          <p>Explore handcrafted furniture and interior woodwork across every category.</p>
        </div>
      </section>

      <section className="section portfolio-page">
        <div className="container">
          <div className="portfolio-filters">
            <div className="portfolio-search">
              <FiSearch />
              <input
                type="search"
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="portfolio-categories">
              <button
                type="button"
                className={category === 'all' ? 'active' : ''}
                onClick={() => handleCategory('all')}
              >
                All
              </button>
              {ALL_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={category === cat ? 'active' : ''}
                  onClick={() => handleCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="portfolio-masonry skeleton-grid">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="skeleton" style={{ height: 280 }} />
              ))}
            </div>
          ) : projects.length === 0 ? (
            <p className="portfolio-empty">No projects found. Try another filter.</p>
          ) : (
            <div className="portfolio-masonry">
              {projects.map((p, i) => (
                <motion.div
                  key={p._id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="portfolio-masonry__item"
                >
                  <ProjectCard project={p} index={i} />
                  {p.images?.[0] && (
                    <button
                      type="button"
                      className="portfolio-quick-view"
                      onClick={() => setLightbox({ items: p.images, index: 0 })}
                      aria-label="Quick view"
                    />
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {lightbox && (
        <Lightbox
          items={lightbox.items}
          initialIndex={lightbox.index}
          onClose={() => setLightbox(null)}
        />
      )}
    </>
  );
}
