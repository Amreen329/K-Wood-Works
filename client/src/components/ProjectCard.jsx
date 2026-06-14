import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import './ProjectCard.css';

export default function ProjectCard({ project, index = 0 }) {
  const image = project.images?.[0] || 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=600&q=80';

  return (
    <motion.article
      className="project-card"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
    >
      <Link to={`/designs/${project._id}`}>
        <div className="project-card__image">
          <img src={image} alt={project.title} loading="lazy" />
          <div className="project-card__overlay">
            <span>View Project</span>
          </div>
        </div>
        <div className="project-card__body">
          <span className="project-card__category">{project.category}</span>
          <h3>{project.title}</h3>
        </div>
      </Link>
    </motion.article>
  );
}
