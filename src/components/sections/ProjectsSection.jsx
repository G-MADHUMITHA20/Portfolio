import { ArrowUpRight, Clock, Github } from 'lucide-react';
import { projectsData, projectsSectionMeta } from '@/data/projectsData';
import { useInView } from '@/hooks/useInView';
import { Badge, Button, Container, SectionHeader, Surface } from '@/components/ui';
import { ProjectPreview } from './ProjectPreview';
import './ProjectsSection.css';

function normalizeUrl(url) {
  return typeof url === 'string' ? url.trim() : '';
}

export function ProjectsSection() {
  const [sectionRef, isInView] = useInView();

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="section projects-section"
    >
      <Container>
        <div className={`reveal ${isInView ? 'reveal--visible' : ''}`.trim()}>
          <SectionHeader
            index={projectsSectionMeta.index}
            eyebrow={projectsSectionMeta.eyebrow}
            title={projectsSectionMeta.title}
            description={projectsSectionMeta.description}
          />
        </div>

        <div className="projects-showcase">
          {projectsData.map((project, idx) => {
            const githubUrl = normalizeUrl(project.githubUrl);
            const liveUrl = normalizeUrl(project.liveUrl);
            const isReversed = idx % 2 === 1;
            const delayClass = idx === 0 ? 'reveal--delay-1' : 'reveal--delay-2';

            return (
              <Surface
                key={project.id}
                as="article"
                elevated
                interactive
                padding="lg"
                className={`project-showcase-card ${isReversed ? 'project-showcase-card--reversed' : ''} reveal ${delayClass} ${isInView ? 'reveal--visible' : ''}`.trim()}
              >
                <div className="project-showcase-card__media">
                  <ProjectPreview project={project} />
                </div>

                <div className="project-showcase-card__body">
                  <div className="project-showcase-card__top">
                    <div className="project-showcase-card__eyebrow">
                      <span className="project-showcase-card__index">
                        {project.index}
                      </span>
                      <span className="project-showcase-card__subtitle">
                        {project.subtitle}
                      </span>
                    </div>

                    <h3 className="project-showcase-card__title">
                      {project.name}
                    </h3>

                    <p className="project-showcase-card__description">
                      {project.description}
                    </p>

                    <div className="project-showcase-card__contributions">
                      <span className="project-showcase-card__label">
                        Key Contributions
                      </span>
                      <ul className="project-showcase-card__list">
                        {project.contributions.map((item) => (
                          <li
                            key={item}
                            className="project-showcase-card__list-item"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="project-showcase-card__footer">
                    <div
                      className="project-showcase-card__stack"
                      aria-label="Technology stack"
                    >
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="neutral">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="project-showcase-card__actions">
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
                          title="Add repository URL in src/data/projectsData.js"
                        >
                          GitHub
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
                  </div>
                </div>
              </Surface>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
