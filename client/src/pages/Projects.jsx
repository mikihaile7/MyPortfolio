// src/pages/Projects.jsx - projects loaded from MongoDB via /api/projects
import AdminCollection from '../components/AdminCollection.jsx';
import useCollection from '../hooks/useCollection.js';
import { projectsApi } from '../api/api.js';
import { completionLabel, formatDate } from '../utils/date.js';
import webappImg from '../assets/webapp.webp';
import dataImg from '../assets/data.webp';
import sqlImg from '../assets/sql.webp';

const images = [webappImg, dataImg, sqlImg];

export default function Projects() {
  const collection = useCollection(projectsApi);

  return (
    <AdminCollection
      title="Featured Projects"
      titleLabel="Project Title"
      emptyText="No projects yet."
      collection={collection}
      renderItem={(items, actions) => (
        <div className="projects-grid">
          {items.map((p, i) => (
            <div key={p._id} className="project-card">
              <img src={images[i % images.length]} alt={p.title} className="project-img" width="512" height="512" loading="lazy" />
              <h3>{p.title}</h3>
              {p.completion && (
                <p className="project-date">{completionLabel(p.completion)} {formatDate(p.completion)}</p>
              )}
              <p className="project-desc">{p.description}</p>
              {actions(p)}
            </div>
          ))}
        </div>
      )}
    />
  );
}
