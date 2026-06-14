import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import SEO from '../components/SEO';
import ProjectCard from '../components/ProjectCard';
import Lightbox from '../components/Lightbox';
import { getProject, getSimilarProjects } from '../services/api';
import { useConfig, whatsappLink } from '../context/ConfigContext';
import './ProjectDetail.css';

export default function ProjectDetail() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [similar, setSimilar] = useState([]);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [lightbox, setLightbox] = useState(null);
  const { whatsapp } = useConfig();

  useEffect(() => {
    getProject(id)
      .then((r) => setProject(r.data))
      .catch(() => setProject(null));
    getSimilarProjects(id).then((r) => setSimilar(r.data)).catch(() => {});
  }, [id]);

  if (!project) {
    return (
      <div className="page-loader">
        <div className="skeleton" style={{ width: 300, height: 40 }} />
      </div>
    );
  }

  const media = [...(project.images || []), ...(project.videos || [])];
  const current = media[galleryIndex];
  const waMessage = `Hello! I'm interested in "${project.title}" (${project.category}). Please share more details.`;

  return (
    <>
      <SEO title={project.title} description={project.description} image={project.images?.[0]} />
      <article className="project-detail">
        <div className="container">
          <Link to="/designs" className="back-link">← Back to Designs</Link>

          <div className="project-detail__gallery">
            <div className="project-detail__main">
              {current?.includes('.mp4') || current?.includes('video') ? (
                <video src={current} controls />
              ) : (
                <img
                  src={current}
                  alt={project.title}
                  onClick={() => setLightbox({ items: media, index: galleryIndex })}
                />
              )}
              {media.length > 1 && (
                <>
                  <button
                    type="button"
                    className="gallery-nav prev"
                    onClick={() => setGalleryIndex((i) => (i > 0 ? i - 1 : media.length - 1))}
                  >
                    <FiChevronLeft />
                  </button>
                  <button
                    type="button"
                    className="gallery-nav next"
                    onClick={() => setGalleryIndex((i) => (i < media.length - 1 ? i + 1 : 0))}
                  >
                    <FiChevronRight />
                  </button>
                </>
              )}
            </div>
            <div className="project-detail__thumbs">
              {media.map((m, i) => (
                <button
                  key={i}
                  type="button"
                  className={i === galleryIndex ? 'active' : ''}
                  onClick={() => setGalleryIndex(i)}
                >
                  {m.includes('.mp4') ? (
                    <video src={m} muted />
                  ) : (
                    <img src={m} alt="" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="project-detail__info">
            <span className="section-label">{project.category}</span>
            <h1>{project.title}</h1>
            <p className="project-detail__desc">{project.description}</p>

            <div className="project-detail__meta">
              {project.material && (
                <div><strong>Materials</strong><span>{project.material}</span></div>
              )}
              {project.finish && (
                <div><strong>Finish</strong><span>{project.finish}</span></div>
              )}
              {project.designStyle && (
                <div><strong>Design Style</strong><span>{project.designStyle}</span></div>
              )}
              {project.customerRequirements && (
                <div><strong>Requirements</strong><span>{project.customerRequirements}</span></div>
              )}
              {project.location && (
                <div><strong>Location</strong><span>{project.location}</span></div>
              )}
            </div>

            <a
              href={whatsappLink(whatsapp, waMessage)}
              className="btn btn-whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp /> Enquire on WhatsApp
            </a>
          </div>
        </div>

        {similar.length > 0 && (
          <section className="section">
            <div className="container">
              <h2 className="section-title">Similar Projects</h2>
              <div className="projects-grid">
                {similar.map((p, i) => (
                  <ProjectCard key={p._id} project={p} index={i} />
                ))}
              </div>
            </div>
          </section>
        )}
      </article>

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
