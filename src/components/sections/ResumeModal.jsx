import { useEffect } from 'react';
import { ArrowLeft, ArrowUpRight, Download, X } from 'lucide-react';
import { Button } from '@/components/ui';
import './ResumeModal.css';

export function ResumeModal({ isOpen, onClose, fileUrl, downloadFileName }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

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
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="resume-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="resume-modal">
        <header className="resume-modal__header">
          <div className="resume-modal__title-group">
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<ArrowLeft size={14} />}
              onClick={onClose}
            >
              Back
            </Button>
            <h3 id="resume-modal-title" className="resume-modal__title">
              Resume Preview
            </h3>
            <span className="resume-modal__filename">{downloadFileName}</span>
          </div>

          <div className="resume-modal__actions">
            <Button
              as="a"
              href={fileUrl}
              target="_blank"
              rel="noreferrer"
              variant="secondary"
              size="sm"
              rightIcon={<ArrowUpRight size={14} />}
            >
              Open in New Tab
            </Button>
            <Button
              as="a"
              href={fileUrl}
              download={downloadFileName}
              variant="primary"
              size="sm"
              leftIcon={<Download size={14} />}
            >
              Download
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              aria-label="Close resume preview"
              leftIcon={<X size={15} />}
            >
              Close
            </Button>
          </div>
        </header>

        <div className="resume-modal__viewer">
          <iframe
            src={`${fileUrl}#view=FitH`}
            title="Resume PDF Preview"
            className="resume-modal__frame"
          />
        </div>

        <footer className="resume-modal__footer">
          <span>Embedded PDF viewer ({fileUrl})</span>
          <span>
            On mobile browsers without inline PDF rendering, use Open in New Tab
            or Download.
          </span>
        </footer>
      </div>
    </div>
  );
}
