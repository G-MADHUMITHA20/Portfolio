import { useState } from 'react';
import {
  AlertCircle,
  Download,
  Eye,
  FileText,
  RefreshCw,
} from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { useInView } from '@/hooks/useInView';
import { useResumeAvailability } from '@/hooks/useResumeAvailability';
import { Badge, Button, Container, SectionHeader, Surface } from '@/components/ui';
import { ResumeModal } from './ResumeModal';
import './ResumeSection.css';

export function ResumeSection() {
  const { resumeSection } = siteConfig;
  const [sectionRef, isInView] = useInView();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { status, recheck } = useResumeAvailability(resumeSection.fileUrl);

  const isAvailable = status === 'available';
  const isChecking = status === 'checking';

  return (
    <section
      id="resume"
      ref={sectionRef}
      className="section resume-section"
    >
      <Container>
        <div className={`reveal ${isInView ? 'reveal--visible' : ''}`.trim()}>
          <SectionHeader
            index={resumeSection.index}
            eyebrow={resumeSection.eyebrow}
            title={resumeSection.title}
            description={resumeSection.description}
          />
        </div>

        <Surface
          elevated
          padding="lg"
          className={`resume-panel reveal reveal--delay-1 ${isInView ? 'reveal--visible' : ''}`.trim()}
        >
          <div className="resume-panel__info">
            <div className="resume-panel__meta-row">
              {isAvailable ? (
                <Badge variant="status" dot>
                  PDF Ready
                </Badge>
              ) : isChecking ? (
                <Badge variant="neutral">Checking PDF</Badge>
              ) : (
                <Badge variant="accent">PDF Upload Pending</Badge>
              )}
              <span className="mono text-muted" style={{ fontSize: 'var(--text-xs)' }}>
                {resumeSection.fileUrl}
              </span>
            </div>

            <h3 className="resume-panel__title">
              Inspect or download the complete resume PDF
            </h3>

            <p className="resume-panel__text">
              View the formatted document directly inside an embedded PDF
              viewer or save a local copy as{' '}
              <span className="mono">{resumeSection.downloadFileName}</span>.
            </p>

            {status === 'missing' ? (
              <div className="resume-setup-notice" role="status">
                <div className="resume-setup-notice__title">
                  <AlertCircle
                    size={16}
                    style={{ color: 'var(--color-accent)' }}
                    aria-hidden="true"
                  />
                  <span>Resume PDF not uploaded yet</span>
                </div>
                <p className="resume-setup-notice__desc">
                  Place your final PDF at{' '}
                  <code>{resumeSection.publicPath}</code> so it is served at{' '}
                  <code>{resumeSection.fileUrl}</code>. Once added, both View
                  Resume and Download Resume activate automatically.
                </p>
                <div>
                  <Button
                    variant="secondary"
                    size="sm"
                    leftIcon={<RefreshCw size={13} />}
                    onClick={recheck}
                  >
                    Re-check File
                  </Button>
                </div>
              </div>
            ) : null}

            <div className="resume-panel__actions">
              <Button
                variant="primary"
                size="lg"
                disabled={!isAvailable}
                leftIcon={<Eye size={16} />}
                onClick={() => setIsModalOpen(true)}
              >
                View Resume
              </Button>

              {isAvailable ? (
                <Button
                  as="a"
                  href={resumeSection.fileUrl}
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
          </div>

          <div className="resume-file-box">
            <div className="resume-file-box__header">
              <span className="resume-file-box__label">
                <FileText size={14} aria-hidden="true" />
                <span>Document Specification</span>
              </span>
            </div>

            <div className="resume-file-box__rows">
              <div className="resume-file-box__row">
                <span className="resume-file-box__key">Source Path</span>
                <span className="resume-file-box__val">
                  {resumeSection.publicPath}
                </span>
              </div>
              <div className="resume-file-box__row">
                <span className="resume-file-box__key">Public URL</span>
                <span className="resume-file-box__val">
                  {resumeSection.fileUrl}
                </span>
              </div>
              <div className="resume-file-box__row">
                <span className="resume-file-box__key">Download Name</span>
                <span className="resume-file-box__val">
                  {resumeSection.downloadFileName}
                </span>
              </div>
              <div className="resume-file-box__row">
                <span className="resume-file-box__key">Status</span>
                <span className="resume-file-box__val">
                  {isAvailable
                    ? 'Available'
                    : isChecking
                      ? 'Checking...'
                      : 'Awaiting upload'}
                </span>
              </div>
            </div>
          </div>
        </Surface>
      </Container>

      <ResumeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        fileUrl={resumeSection.fileUrl}
        downloadFileName={resumeSection.downloadFileName}
      />
    </section>
  );
}
