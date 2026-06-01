export default function ProjectCard({ project }) {
  const { title, category, description, image, year, tags } = project;
  return (
    <article className="project-card">
      <div className="card-image-wrap">
        <img src={image} alt={title} className="card-image" loading="lazy" />
        <span className="card-category">{category}</span>
      </div>
      <div className="card-body">
        <div className="card-meta">
          <span className="card-year">{year}</span>
        </div>
        <h3 className="card-title">{title}</h3>
        <p className="card-desc">{description}</p>
        <div className="card-tags">
          {tags.map((tag) => (
            <span key={tag} className="card-tag">{tag}</span>
          ))}
        </div>
      </div>
    </article>
  );
}