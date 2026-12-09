import { useState, type FormEvent } from 'react';
import { Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { IMAGE_ASSETS } from '../data/imageAssets';
import { STUDIO_INFO } from '../data/studioData';
import './Contact.css';

interface FormValues {
  name: string;
  phone: string;
  email: string;
  service: string;
  location: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'sent'; message: string }
  | { status: 'manual_relay'; mailtoHref: string; summaryText: string }
  | { status: 'error'; message: string };

const INITIAL_VALUES: FormValues = {
  name: '',
  phone: '',
  email: '',
  service: '',
  location: '',
  message: '',
};

const SERVICE_OPTIONS = [
  'Architecture',
  'Interior Design',
  'Turnkey Solutions',
  'Architecture & Interiors (Full Scope)',
  'Initial Design Consultation',
];

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const digits = values.phone.replace(/[^\d+]/g, '');
  if (!digits || digits.replace(/\D/g, '').length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.service.trim()) {
    errors.service = 'Please select the service required.';
  }

  if (!values.location.trim() || values.location.trim().length < 2) {
    errors.location = 'Please enter your project location.';
  }

  if (!values.message.trim() || values.message.trim().length < 15) {
    errors.message = 'Please share a brief note about your space (minimum 15 characters).';
  }

  return errors;
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });
  const [copied, setCopied] = useState(false);

  const contactVisual = IMAGE_ASSETS.contactCurves;
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (submission.status !== 'idle') {
      setSubmission({ status: 'idle' });
    }
  };

  const buildSummaryText = (v: FormValues) =>
    [
      `Project Enquiry — ${STUDIO_INFO.brand}`,
      `Full Name: ${v.name.trim()}`,
      `Phone Number: ${v.phone.trim()}`,
      `Email Address: ${v.email.trim()}`,
      `Service Required: ${v.service}`,
      `Project Location: ${v.location.trim()}`,
      '',
      'Message:',
      v.message.trim(),
    ].join('\n');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (endpoint && endpoint.trim().length > 0) {
      setSubmission({ status: 'submitting' });
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(values),
        });

        if (!res.ok) {
          throw new Error(`Submission failed (${res.status})`);
        }

        setSubmission({
          status: 'sent',
          message:
            'Thank you. Your enquiry has been delivered to Kadence Architecture & Interiors.',
        });
        setValues(INITIAL_VALUES);
      } catch {
        setSubmission({
          status: 'error',
          message: `We could not reach the enquiry server right now. Please write directly to ${STUDIO_INFO.email} or call ${STUDIO_INFO.phoneDisplay}.`,
        });
      }
      return;
    }

    const summaryText = buildSummaryText(values);
    const subject = encodeURIComponent(
      `Project Enquiry: ${values.service} — ${values.location.trim()}`
    );
    const body = encodeURIComponent(summaryText);
    const mailtoHref = `${STUDIO_INFO.emailHref}?subject=${subject}&body=${body}`;

    setSubmission({
      status: 'manual_relay',
      mailtoHref,
      summaryText,
    });
  };

  const handleCopySummary = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="contact section-pad scene-3d scene-slide"
      data-scene="10"
      data-header-theme="white"
      aria-labelledby="contact-heading"
    >
      <div className="contact__arch-lines" aria-hidden="true">
        <span className="contact__line contact__line--h js-contact-line" />
      </div>

      <div className="container contact__grid">
        <div className="contact__info">
          <p className="eyebrow js-fade-up">CONTACT.</p>

          <h2 id="contact-heading" className="contact__heading font-display js-contact-heading">
            LET&apos;S TALK ABOUT
            <br />
            YOUR SPACE.
          </h2>

          <p className="contact__intro js-fade-up">
            Whether you are building an independent residence, designing a home interior
            or modular kitchen, or planning a commercial studio in Hyderabad, share your
            project brief with us to arrange an initial consultation.
          </p>

          <div className="contact__visual parallax-frame js-clip-reveal">
            <img
              src={contactVisual.src}
              alt={contactVisual.alt}
              width={contactVisual.width}
              height={contactVisual.height}
              loading="lazy"
              className="js-contact-img"
            />
          </div>

          <div className="contact__details js-fade-up">
            <div className="contact__detail-row">
              <span className="contact__detail-icon" aria-hidden="true">
                <MapPin size={18} strokeWidth={1.5} />
              </span>
              <div>
                <span className="contact__detail-label font-subtitle">STUDIO</span>
                <p className="contact__detail-val">{STUDIO_INFO.brand}</p>
                <p className="contact__detail-val">{STUDIO_INFO.location}</p>
              </div>
            </div>

            <div className="contact__detail-row">
              <span className="contact__detail-icon" aria-hidden="true">
                <Phone size={18} strokeWidth={1.5} />
              </span>
              <div>
                <span className="contact__detail-label font-subtitle">PHONE</span>
                <a href={STUDIO_INFO.phoneHref} className="contact__detail-val">
                  {STUDIO_INFO.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="contact__detail-row">
              <span className="contact__detail-icon" aria-hidden="true">
                <Mail size={18} strokeWidth={1.5} />
              </span>
              <div>
                <span className="contact__detail-label font-subtitle">EMAIL</span>
                <a href={STUDIO_INFO.emailHref} className="contact__detail-val">
                  {STUDIO_INFO.email}
                </a>
              </div>
            </div>

            <div className="contact__detail-row">
              <span className="contact__detail-icon font-subtitle" aria-hidden="true">
                IG
              </span>
              <div>
                <span className="contact__detail-label font-subtitle">INSTAGRAM</span>
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact__detail-val"
                >
                  {STUDIO_INFO.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="contact__form-wrap js-contact-form">
          <form className="contact__form" onSubmit={handleSubmit} noValidate>
            <div className="contact__field-row">
              <div className="contact__field">
                <label htmlFor="enquiry-name" className="font-subtitle">
                  FULL NAME *
                </label>
                <input
                  id="enquiry-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={values.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'err-name' : undefined}
                />
                {errors.name && (
                  <span id="err-name" className="contact__error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="contact__field">
                <label htmlFor="enquiry-phone" className="font-subtitle">
                  PHONE NUMBER *
                </label>
                <input
                  id="enquiry-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+91 98XXX XXXXX"
                  value={values.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? 'err-phone' : undefined}
                />
                {errors.phone && (
                  <span id="err-phone" className="contact__error" role="alert">
                    {errors.phone}
                  </span>
                )}
              </div>
            </div>

            <div className="contact__field-row">
              <div className="contact__field">
                <label htmlFor="enquiry-email" className="font-subtitle">
                  EMAIL ADDRESS *
                </label>
                <input
                  id="enquiry-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'err-email' : undefined}
                />
                {errors.email && (
                  <span id="err-email" className="contact__error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="contact__field">
                <label htmlFor="enquiry-service" className="font-subtitle">
                  SERVICE INTERESTED IN *
                </label>
                <select
                  id="enquiry-service"
                  name="service"
                  value={values.service}
                  onChange={(e) => handleChange('service', e.target.value)}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? 'err-service' : undefined}
                >
                  <option value="">Select a service</option>
                  {SERVICE_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <span id="err-service" className="contact__error" role="alert">
                    {errors.service}
                  </span>
                )}
              </div>
            </div>

            <div className="contact__field">
              <label htmlFor="enquiry-location" className="font-subtitle">
                PROJECT LOCATION *
              </label>
              <input
                id="enquiry-location"
                name="location"
                type="text"
                placeholder="City / Neighbourhood (e.g., Jubilee Hills, Hyderabad)"
                value={values.location}
                onChange={(e) => handleChange('location', e.target.value)}
                aria-invalid={Boolean(errors.location)}
                aria-describedby={errors.location ? 'err-location' : undefined}
              />
              {errors.location && (
                <span id="err-location" className="contact__error" role="alert">
                  {errors.location}
                </span>
              )}
            </div>

            <div className="contact__field">
              <label htmlFor="enquiry-message" className="font-subtitle">
                MESSAGE *
              </label>
              <textarea
                id="enquiry-message"
                name="message"
                rows={4}
                placeholder="Tell us about your site, approximate area, timeline, and vision..."
                value={values.message}
                onChange={(e) => handleChange('message', e.target.value)}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'err-message' : undefined}
              />
              {errors.message && (
                <span id="err-message" className="contact__error" role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            <div className="contact__submit-row">
              <button
                type="submit"
                className="btn-mono btn-mono--primary-dark"
                disabled={submission.status === 'submitting'}
              >
                <span>
                  {submission.status === 'submitting' ? 'SENDING...' : 'SEND ENQUIRY'}
                </span>
                <Send size={15} strokeWidth={1.6} aria-hidden="true" />
              </button>
            </div>

            {submission.status === 'sent' && (
              <div className="contact__feedback contact__feedback--success" role="status">
                <p>{submission.message}</p>
              </div>
            )}

            {submission.status === 'error' && (
              <div className="contact__feedback contact__feedback--error" role="alert">
                <p>{submission.message}</p>
              </div>
            )}

            {submission.status === 'manual_relay' && (
              <div className="contact__feedback contact__feedback--relay" role="status">
                <p className="contact__feedback-title font-subtitle">
                  ENQUIRY VALIDATED — DIRECT EMAIL DISPATCH
                </p>
                <p className="contact__feedback-text">
                  Automated server form relay is not configured on this static deployment,
                  so your enquiry has not been dispatched automatically. Send it directly
                  to <strong>{STUDIO_INFO.email}</strong> using one of the options below:
                </p>
                <div className="contact__feedback-actions">
                  <a href={submission.mailtoHref} className="btn-mono btn-mono--primary-dark">
                    <Mail size={15} strokeWidth={1.6} aria-hidden="true" />
                    <span>OPEN IN EMAIL APP</span>
                  </a>
                  <button
                    type="button"
                    className="btn-mono btn-mono--outline-dark"
                    onClick={() => handleCopySummary(submission.summaryText)}
                  >
                    {copied ? (
                      <>
                        <Check size={15} strokeWidth={1.6} aria-hidden="true" />
                        <span>COPIED TO CLIPBOARD</span>
                      </>
                    ) : (
                      <>
                        <Copy size={15} strokeWidth={1.6} aria-hidden="true" />
                        <span>COPY ENQUIRY BRIEF</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
