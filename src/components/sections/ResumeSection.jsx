import { useState } from 'react';
import { Download, Eye } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';
import { useInView } from '@/hooks/useInView';
import { useResumeAvailability } from '@/hooks/useResumeAvailability';
import { resolvePublicUrl } from '@/utils/pdfAvailability';
import { Button, Container, Surface } from '@/components/ui';
import { ResumeModal } from './ResumeModal';
import './ResumeSection.css';

export function ResumeSection() {
  const { resumeSection } = portfolioData;
  const [sectionRef, isInView] = useInView();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { status } = useResumeAvailability(resumeSection.fileUrl);

  const isAvailable = status === 'available';
  const resolvedFileUrl = resolvePublicUrl(resumeSection.fileUrl);

  return (
    <section
      id="resume"
      ref={sectionRef}
      className="section resume-section"
    >
      <Container>
        <header
          className={`section-heading reveal ${isInView ? 'reveal--visible' : ''}`.trim()}
        >
          <span className="section-heading__index">{resumeSection.index}</span>
          <h2 className="section-heading__title">{resumeSection.heading}</h2>
        </header>

        <Surface
          elevated
          padding="lg"
          className={`resume-panel reveal reveal--delay-1 ${isInView ? 'reveal--visible' : ''}`.trim()}
        >
          <p className="resume-panel__text">{resumeSection.description}</p>

          <div className="resume-panel__actions">
            <Button
              variant="primary"
              size="lg"
              disabled={!isAvailable}
              leftIcon={<Eye size={16} />}
              onClick={() => setIsModalOpen(true)}
            >
              View
            </Button>

            {isAvailable ? (
              <Button
                as="a"
                href={resolvedFileUrl}
                download={resumeSection.downloadFileName}
                variant="secondary"
                size="lg"
                leftIcon={<Download size={16} />}
              >
                Download Resume
              </Button>
            ) : (
              <Button
                variant="secondary"
                size="lg"
                disabled
                leftIcon={<Download size={16} />}
              >
                Download Resume
              </Button>
            )}
          </div>
        </Surface>
      </Container>

      <ResumeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        fileUrl={resolvedFileUrl}
        downloadFileName={resumeSection.downloadFileName}
      />
    </section>
  );
}
