import { useEffect, useRef } from 'react';
import { ArrowUpRight, Clock, Github, X } from 'lucide-react';
import { Badge, Button } from '@/components/ui';
import './ProjectModal.css';

function normalizeUrl(url) {
  return typeof url === 'string' ? url.trim() : '';
}

export function ProjectModal({ project, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const githubUrl = normalizeUrl(project.githubUrl);
  const liveUrl = normalizeUrl(project.liveUrl);

  return (
    <div
      className="project-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="project-modal">
        <header className="project-modal__header">
          <div>
            <div className="project-modal__eyebrow">
              <span className="project-modal__index">{project.index}</span>
              <span className="project-modal__subtitle">{project.subtitle}</span>
            </div>
            <h3 id="project-modal-title" className="project-modal__title">
              {project.name}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            className="project-modal__close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={17} />
          </button>
        </header>

        <div className="project-modal__body">
          {project.thumbnail?.src ? (
            <div className="project-modal__media">
              <img
                src={project.thumbnail.src}
                alt={project.thumbnail.alt || `${project.name} preview`}
                className="project-modal__image"
              />
            </div>
          ) : null}

          <p className="project-modal__description">{project.description}</p>

          <div className="project-modal__section">
            <span className="project-modal__label">Key Contributions</span>
            <ul className="project-modal__list">
              {project.contributions.map((item) => (
                <li key={item} className="project-modal__list-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="project-modal__section">
            <span className="project-modal__label">Technology Stack</span>
            <div className="project-modal__stack">
              {project.technologies.map((tech) => (
                <Badge key={tech} variant="neutral">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <footer className="project-modal__footer">
          <div className="project-modal__actions">
            {githubUrl ? (
              <Button
                as="a"
                href={githubUrl}
                target="_blank"
                rel="noreferrer"
                variant="secondary"
                size="md"
                leftIcon={<Github size={15} />}
                rightIcon={<ArrowUpRight size={14} />}
              >
                GitHub
              </Button>
            ) : (
              <Button
                variant="secondary"
                size="md"
                disabled
                leftIcon={<Github size={15} />}
              >
                GitHub · Coming Soon
              </Button>
            )}

            {liveUrl ? (
              <Button
                as="a"
                href={liveUrl}
                target="_blank"
                rel="noreferrer"
                variant="primary"
                size="md"
                rightIcon={<ArrowUpRight size={15} />}
              >
                View Live Project
              </Button>
            ) : (
              <Button
                variant="secondary"
                size="md"
                disabled
                leftIcon={<Clock size={14} />}
              >
                Coming Soon
              </Button>
            )}
          </div>

          <Button variant="ghost" size="sm" onClick={onClose}>
            Close
          </Button>
        </footer>
      </div>
    </div>
  );
}
