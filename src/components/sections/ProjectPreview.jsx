import './ProjectPreview.css';

export function ProjectPreview({ project }) {
  const { index, name, thumbnail, schematic, technologies } = project;

  if (thumbnail?.src) {
    return (
      <div className="project-preview">
        <div className="project-preview__image-wrap">
          <img
            src={thumbnail.src}
            alt={thumbnail.alt || `${name} project preview`}
            className="project-preview__image"
            loading="lazy"
          />
        </div>
      </div>
    );
  }

  const nodes =
    schematic?.nodes ||
    technologies.slice(0, 4).map((tech, idx) => ({
      label: `Module 0${idx + 1}`,
      detail: tech,
    }));

  return (
    <div className="project-preview" aria-hidden="true">
      <div className="project-preview__schematic">
        <div className="project-preview__topbar">
          <span className="project-preview__id">PRJ // {index}</span>
          <span className="project-preview__badge">
            <span className="project-preview__dot" />
            <span>{schematic?.badge || 'Full-Stack Architecture'}</span>
          </span>
        </div>

        <div className="project-preview__nodes">
          {nodes.map((node) => (
            <div key={node.label} className="project-preview__node">
              <span className="project-preview__node-label">{node.label}</span>
              <span className="project-preview__node-detail">{node.detail}</span>
            </div>
          ))}
        </div>

        <div className="project-preview__footer">
          <span>{name}</span>
          <span>{technologies.slice(0, 3).join(' · ')}</span>
        </div>
      </div>
    </div>
  );
}
