import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import { useInView } from '@/hooks/useInView';
import { Badge, Container, SectionHeader } from '@/components/ui';
import { ProjectModal } from './ProjectModal';
import './ProjectsSection.css';

const CARD_TECH_LIMIT = 4;

export function ProjectsSection() {
  const { projectsSection } = portfolioData;
  const [sectionRef, isInView] = useInView();
  const [selectedProject, setSelectedProject] = useState(null);
  const triggerRef = useRef(null);

  const handleOpenProject = (project, element) => {
    triggerRef.current = element;
    setSelectedProject(project);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
    window.requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section projects-section"
    >
      <Container>
        <div className={`reveal ${isInView ? 'reveal--visible' : ''}`.trim()}>
          <SectionHeader
            index={projectsSection.index}
            eyebrow={projectsSection.eyebrow}
            title={projectsSection.title}
            description={projectsSection.description}
          />
        </div>

        <div className="projects-grid">
          {projectsSection.items.map((project, idx) => {
            const visibleTechs = project.technologies.slice(0, CARD_TECH_LIMIT);
            const remainingCount =
              project.technologies.length - visibleTechs.length;
            const delayClass = idx % 2 === 0 ? 'reveal--delay-1' : 'reveal--delay-2';

            return (
              <button
                key={project.id}
                type="button"
                className={`project-card reveal ${delayClass} ${isInView ? 'reveal--visible' : ''}`.trim()}
                onClick={(event) => handleOpenProject(project, event.currentTarget)}
              >
                <div className="project-card__top">
                  <div className="project-card__meta">
                    <span className="project-card__index">{project.index}</span>
                    <span className="project-card__cue">
                      <span>View Details</span>
                      <ArrowUpRight
                        size={14}
                        className="project-card__cue-icon"
                        aria-hidden="true"
                      />
                    </span>
                  </div>

                  <div>
                    <h3 className="project-card__title">{project.name}</h3>
                    <p className="project-card__subtitle">{project.subtitle}</p>
                  </div>

                  <p className="project-card__description">
                    {project.description}
                  </p>
                </div>

                <div
                  className="project-card__stack"
                  aria-label="Key technologies"
                >
                  {visibleTechs.map((tech) => (
                    <Badge key={tech} variant="neutral">
                      {tech}
                    </Badge>
                  ))}
                  {remainingCount > 0 ? (
                    <Badge variant="accent">+{remainingCount}</Badge>
                  ) : null}
                </div>
              </button>
            );
          })}
        </div>
      </Container>

      <ProjectModal project={selectedProject} onClose={handleCloseProject} />
    </section>
  );
}
