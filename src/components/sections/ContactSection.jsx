import { useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';
import { useInView } from '@/hooks/useInView';
import { getEmailConfig, sendContactEmail } from '@/services/emailService';
import {
  Badge,
  Button,
  Container,
  SectionHeader,
  SocialIcon,
  Surface,
} from '@/components/ui';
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
  const { contactSection, profile, socialLinks } = siteConfig;
  const [sectionRef, isInView] = useInView();

  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);
  const submitLockRef = useRef(false);

  const { isConfigured } = getEmailConfig();
  const phoneHref = `tel:${profile.phone.replace(/[^\d+]/g, '')}`;
  const externalProfiles = socialLinks.filter((item) => item.id !== 'email');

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
        recipientName: profile.name,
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
          'Failed to send message. Please check your EmailJS configuration or try again later.',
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
        <div className={`reveal ${isInView ? 'reveal--visible' : ''}`.trim()}>
          <SectionHeader
            index={contactSection.index}
            eyebrow={contactSection.eyebrow}
            title={contactSection.title}
            description={contactSection.description}
          />
        </div>

        <div className="contact-layout">
          <div
            className={`contact-info reveal reveal--delay-1 ${isInView ? 'reveal--visible' : ''}`.trim()}
          >
            <div className="contact-info__intro">
              <h3 className="contact-info__title">Direct Contact &amp; Profiles</h3>
              <p className="contact-info__text">
                Use any of the channels below or send a direct message using the
                form. {contactSection.note}
              </p>
            </div>

            <div className="contact-channels">
              <a
                href={`mailto:${profile.email}`}
                className="contact-channel"
              >
                <div className="contact-channel__left">
                  <span className="contact-channel__icon" aria-hidden="true">
                    <Mail size={16} />
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div className="contact-channel__label">Email</div>
                    <div className="contact-channel__value">{profile.email}</div>
                  </div>
                </div>
                <ArrowUpRight size={15} className="contact-channel__arrow" />
              </a>

              <a href={phoneHref} className="contact-channel">
                <div className="contact-channel__left">
                  <span className="contact-channel__icon" aria-hidden="true">
                    <Phone size={16} />
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div className="contact-channel__label">Phone</div>
                    <div className="contact-channel__value">{profile.phone}</div>
                  </div>
                </div>
                <ArrowUpRight size={15} className="contact-channel__arrow" />
              </a>

              {externalProfiles.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target={social.external ? '_blank' : undefined}
                  rel={social.external ? 'noreferrer' : undefined}
                  className="contact-channel"
                >
                  <div className="contact-channel__left">
                    <span className="contact-channel__icon" aria-hidden="true">
                      <SocialIcon id={social.id} size={16} />
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div className="contact-channel__label">{social.label}</div>
                      <div className="contact-channel__value">{social.handle}</div>
                    </div>
                  </div>
                  <ArrowUpRight size={15} className="contact-channel__arrow" />
                </a>
              ))}
            </div>
          </div>

          <Surface
            elevated
            padding="lg"
            className={`contact-form-card reveal reveal--delay-2 ${isInView ? 'reveal--visible' : ''}`.trim()}
          >
            <div className="contact-form-card__header">
              <h3 className="contact-form-card__title">Send a Message</h3>
              <Badge variant={isConfigured ? 'status' : 'accent'} dot={isConfigured}>
                {isConfigured ? 'EmailJS Connected' : 'Setup Required'}
              </Badge>
            </div>

            {!isConfigured ? (
              <div className="contact-config-banner" role="note">
                <AlertCircle
                  size={16}
                  style={{ color: 'var(--color-accent)', flexShrink: 0, marginTop: 2 }}
                  aria-hidden="true"
                />
                <span>
                  EmailJS is not configured yet. Add{' '}
                  <code>VITE_EMAILJS_SERVICE_ID</code>,{' '}
                  <code>VITE_EMAILJS_TEMPLATE_ID</code>, and{' '}
                  <code>VITE_EMAILJS_PUBLIC_KEY</code> in <code>.env</code>{' '}
                  (see <code>EMAILJS_SETUP.md</code>) before testing live delivery.
                </span>
              </div>
            ) : null}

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

                <span className="contact-form__hint">
                  Powered by EmailJS
                </span>
              </div>
            </form>
          </Surface>
        </div>
      </Container>
    </section>
  );
}
