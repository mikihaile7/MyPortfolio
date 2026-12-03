// src/pages/Education.jsx - qualifications loaded from MongoDB via /api/qualifications
import AdminCollection from '../components/AdminCollection.jsx';
import useCollection from '../hooks/useCollection.js';
import { qualificationsApi } from '../api/api.js';
import { completionLabel, formatYear } from '../utils/date.js';

export default function Education() {
  const collection = useCollection(qualificationsApi);

  return (
    <AdminCollection
      title="Education & Qualifications"
      titleLabel="Qualification / Program"
      emptyText="No qualifications yet."
      collection={collection}
      renderItem={(items, actions) => (
        <div className="timeline">
          {items.map((q) => (
            <div key={q._id} className="timeline-item">
              <h3>{q.title}</h3>
              {q.completion && <p className="project-date">{completionLabel(q.completion)} {formatYear(q.completion)}</p>}
              <p>{q.description}</p>
              {actions(q)}
            </div>
          ))}
        </div>
      )}
    />
  );
}
