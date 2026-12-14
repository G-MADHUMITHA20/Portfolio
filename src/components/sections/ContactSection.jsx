import { useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { getSocialLinks, portfolioData } from '@/data/portfolioData';
import { useInView } from '@/hooks/useInView';
import { sendContactEmail } from '@/services/emailService';
import { Button, Container, Surface } from '@/components/ui';
import './ContactSection.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter a message.';
  }

  return errors;
}

export function ContactSection() {
  const { contactSection, personal } = portfolioData;
  const [sectionRef, isInView] = useInView();

  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const submitLockRef = useRef(false);

  const email = personal.email?.trim() || '';
  const phone = personal.phone?.trim() || '';
  const location = personal.location?.trim() || '';
  const phoneHref = phone ? `tel:${phone.replace(/[^\d+]/g, '')}` : '';
  const socialProfiles = getSocialLinks(personal).filter(
    (item) => item.id === 'linkedin' || item.id === 'github'
  );
  const hasContactChannels = Boolean(
    email || phone || location || socialProfiles.length > 0
  );

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }

    if (submitStatus) {
      setSubmitStatus(null);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submitLockRef.current || isSubmitting) {
      return;
    }

    const validationErrors = validateForm(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitStatus(null);
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await sendContactEmail({
        ...formValues,
        recipientName: personal.name.trim(),
        recipientEmail: email,
      });
      setFormValues(INITIAL_FORM);
      setErrors({});
      setSubmitStatus({
        type: 'success',
        message: 'Message sent successfully. Thank you for reaching out.',
      });
    } catch (error) {
      setSubmitStatus({
        type: 'error',
        message:
          error?.message ||
          'Failed to send message. Please try again later.',
      });
    } finally {
      setIsSubmitting(false);
      submitLockRef.current = false;
    }
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="section contact-section"
    >
      <Container>
        <header
          className={`section-heading reveal ${isInView ? 'reveal--visible' : ''}`.trim()}
        >
          <span className="section-heading__index">{contactSection.index}</span>
          <h2 className="section-heading__title">{contactSection.heading}</h2>
        </header>

        <div className="contact-layout">
          <div
            className={`contact-info reveal reveal--delay-1 ${isInView ? 'reveal--visible' : ''}`.trim()}
          >
            <div className="contact-info__intro">
              <h3 className="contact-info__title">{contactSection.subtitle}</h3>
              <p className="contact-info__text">{contactSection.description}</p>
            </div>

            {hasContactChannels ? (
              <div className="contact-channels">
                {email ? (
                  <a href={`mailto:${email}`} className="contact-channel">
                    <div className="contact-channel__left">
                      <span className="contact-channel__icon" aria-hidden="true">
                        <Mail size={16} />
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div className="contact-channel__label">Email</div>
                        <div className="contact-channel__value">{email}</div>
                      </div>
                    </div>
                  </a>
                ) : null}

                {phone ? (
                  <a href={phoneHref} className="contact-channel">
                    <div className="contact-channel__left">
                      <span className="contact-channel__icon" aria-hidden="true">
                        <Phone size={16} />
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div className="contact-channel__label">Phone</div>
                        <div className="contact-channel__value">{phone}</div>
                      </div>
                    </div>
                  </a>
                ) : null}

                {location ? (
                  <div className="contact-channel">
                    <div className="contact-channel__left">
                      <span className="contact-channel__icon" aria-hidden="true">
                        <MapPin size={16} />
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div className="contact-channel__label">Location</div>
                        <div className="contact-channel__value">{location}</div>
                      </div>
                    </div>
                  </div>
                ) : null}

                {socialProfiles.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-channel contact-channel--text"
                  >
                    <div style={{ minWidth: 0 }}>
                      <div className="contact-channel__label">{social.label}</div>
                      <div className="contact-channel__value">{social.handle}</div>
                    </div>
                    <span className="contact-channel__link-label">
                      {social.label}
                    </span>
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <Surface
            elevated
            padding="lg"
            className={`contact-form-card reveal reveal--delay-2 ${isInView ? 'reveal--visible' : ''}`.trim()}
          >
            <div className="contact-form-card__header">
              <h3 className="contact-form-card__title">Send a Message</h3>
            </div>

            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="contact-form__row">
                <div className="contact-field">
                  <label htmlFor="contact-name" className="contact-field__label">
                    Name<span className="contact-field__required">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    className="contact-field__input"
                    value={formValues.name}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  />
                  {errors.name ? (
                    <span id="contact-name-error" className="contact-field__error">
                      {errors.name}
                    </span>
                  ) : null}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email" className="contact-field__label">
                    Email<span className="contact-field__required">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="contact-field__input"
                    value={formValues.email}
                    onChange={handleChange}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  />
                  {errors.email ? (
                    <span id="contact-email-error" className="contact-field__error">
                      {errors.email}
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject" className="contact-field__label">
                  Subject<span className="contact-field__required">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Internship inquiry or collaboration"
                  className="contact-field__input"
                  value={formValues.subject}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                />
                {errors.subject ? (
                  <span id="contact-subject-error" className="contact-field__error">
                    {errors.subject}
                  </span>
                ) : null}
              </div>

              <div className="contact-field">
                <label htmlFor="contact-message" className="contact-field__label">
                  Message<span className="contact-field__required">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message here..."
                  className="contact-field__textarea"
                  value={formValues.message}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message ? (
                  <span id="contact-message-error" className="contact-field__error">
                    {errors.message}
                  </span>
                ) : null}
              </div>

              {submitStatus ? (
                <div
                  className={`contact-feedback contact-feedback--${submitStatus.type}`}
                  role={submitStatus.type === 'error' ? 'alert' : 'status'}
                >
                  {submitStatus.type === 'success' ? (
                    <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 1 }} />
                  ) : (
                    <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
                  )}
                  <span>{submitStatus.message}</span>
                </div>
              ) : null}

              <div className="contact-form__actions">
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting}
                  leftIcon={
                    isSubmitting ? (
                      <Loader2 size={16} className="contact-spinner" />
                    ) : (
                      <Send size={15} />
                    )
                  }
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </div>
            </form>
          </Surface>
        </div>
      </Container>
    </section>
  );
}
