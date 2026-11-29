import { useId, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import { AlertTriangle, CheckCircle2, Loader2, Mail, MessageCircle, Send } from 'lucide-react';
import { EMAIL, FORM_ENDPOINT, FORM_SUBJECT, whatsappLink } from '../config';
import { GENERAL_SERVICE, SERVICE_OPTIONS } from '../data/content';

export interface InquiryValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

type FieldName = keyof InquiryValues;
type FormErrors = Partial<Record<FieldName, string>>;
type Status = 'idle' | 'sending' | 'success' | 'error';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[+()\d\s-]{7,20}$/;

export function validateInquiry(values: InquiryValues): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = 'Please enter your full name.';
  if (!values.email.trim()) errors.email = 'Please enter your email address.';
  else if (!EMAIL_PATTERN.test(values.email.trim())) errors.email = 'Please enter a valid email address.';
  if (values.phone.trim() && !PHONE_PATTERN.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number, or leave this field empty.';
  }
  if (!values.message.trim()) errors.message = 'Please tell us a little about your project.';
  return errors;
}

export function buildInquiryText(values: InquiryValues): string {
  return [
    'Hello Dispenso Digital, I would like to start a project.',
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim() || 'Not provided'}`,
    `Service: ${values.service}`,
    `Message: ${values.message.trim()}`,
  ].join('\n');
}

function isSuccessPayload(data: { success?: unknown } | null): boolean {
  return data?.success === true || data?.success === 'true';
}

const inputClass =
  'w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-base text-ink placeholder:text-slate-400 transition focus:border-royal focus:outline-none focus:ring-4 focus:ring-royal/15 aria-[invalid=true]:border-rose-500';

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  children: ReactNode;
}

function Field({ id, label, error, required = false, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-ink">
        {label}
        {required && <span className="text-rose-600"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-rose-600">
          {error}
        </p>
      )}
    </div>
  );
}

interface ContactFormProps {
  initialService?: string;
}

export default function ContactForm({ initialService = GENERAL_SERVICE }: ContactFormProps) {
  const uid = useId();
  const [values, setValues] = useState<InquiryValues>({
    name: '',
    email: '',
    phone: '',
    service: initialService,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [honey, setHoney] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [submitted, setSubmitted] = useState<InquiryValues | null>(null);

  const fieldId = (name: FieldName): string => `${uid}-${name}`;

  const onChange =
    (name: FieldName) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setValues((previous) => ({ ...previous, [name]: value }));
      setErrors((previous) => ({ ...previous, [name]: undefined }));
    };

  const resetForm = () => {
    setValues({ name: '', email: '', phone: '', service: initialService, message: '' });
    setErrors({});
    setSubmitted(null);
    setStatus('idle');
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;

    // Honeypot: bots fill hidden fields. Skip sending silently.
    if (honey.trim() !== '') {
      setSubmitted(values);
      setStatus('success');
      return;
    }

    const found = validateInquiry(values);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as FieldName[])[0];
    if (firstInvalid) {
      document.getElementById(fieldId(firstInvalid))?.focus();
      return;
    }

    setStatus('sending');
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 20000);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          phone: values.phone.trim(),
          service: values.service,
          message: values.message.trim(),
          _subject: FORM_SUBJECT,
          _template: 'table',
          _captcha: 'false',
        }),
        signal: controller.signal,
      });
      const data: { success?: unknown } | null = await response.json().catch(() => null);
      if (!response.ok || !isSuccessPayload(data)) {
        throw new Error('Submission failed');
      }
      setSubmitted(values);
      setStatus('success');
    } catch {
      setStatus('error');
    } finally {
      window.clearTimeout(timeout);
    }
  }

  if (status === 'success') {
    const sent = submitted ?? values;
    const followUp = whatsappLink(
      `Hello Dispenso Digital, my name is ${sent.name.trim()}. I just sent an inquiry about ${sent.service}.`,
    );
    return (
      <div role="status" className="space-y-5 py-8 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-emerald-200 bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
        </div>
        <h2 className="font-display text-3xl font-bold text-ink">Thank you, {sent.name.trim()}!</h2>
        <p className="mx-auto max-w-md text-base leading-relaxed text-slate-600">
          Your inquiry about <span className="font-semibold text-ink">{sent.service}</span> has been received. Our team
          will review your brief and reply to <span className="font-semibold text-ink">{sent.email.trim()}</span>.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a href={followUp} target="_blank" rel="noopener noreferrer" className="btn btn-primary inline-flex">
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Follow up on WhatsApp</span>
          </a>
          <button type="button" onClick={resetForm} className="btn btn-outline inline-flex">
            Send another message
          </button>
        </div>
      </div>
    );
  }

  const sending = status === 'sending';
  const fallbackText = buildInquiryText(values);

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6" aria-describedby={status === 'error' ? `${uid}-error-panel` : undefined}>
      {status === 'error' && (
        <div id={`${uid}-error-panel`} role="alert" className="rounded-2xl border border-rose-200 bg-rose-50 p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" aria-hidden="true" />
            <div className="space-y-3">
              <p className="text-sm font-semibold text-rose-800">
                Something went wrong and your message was not sent. Please try again, or use one of the options below.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href={whatsappLink(fallbackText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm inline-flex"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
                <a
                  href={`mailto:${EMAIL}?subject=${encodeURIComponent(FORM_SUBJECT)}&body=${encodeURIComponent(fallbackText)}`}
                  className="btn btn-outline btn-sm inline-flex"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Email instead</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Honeypot field, hidden from people and skipped by well-behaved bots */}
      <div className="hidden" aria-hidden="true">
        <label>
          Leave this field empty
          <input
            type="text"
            name="_honey"
            tabIndex={-1}
            autoComplete="off"
            value={honey}
            onChange={(event) => setHoney(event.target.value)}
          />
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={fieldId('name')} label="Full name" error={errors.name} required>
          <input
            id={fieldId('name')}
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${fieldId('name')}-error` : undefined}
            placeholder="Your full name"
            value={values.name}
            onChange={onChange('name')}
            className={inputClass}
          />
        </Field>
        <Field id={fieldId('email')} label="Email address" error={errors.email} required>
          <input
            id={fieldId('email')}
            name="email"
            type="email"
            autoComplete="email"
            required
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${fieldId('email')}-error` : undefined}
            placeholder="you@company.com"
            value={values.email}
            onChange={onChange('email')}
            className={inputClass}
          />
        </Field>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={fieldId('phone')} label="Phone (optional)" error={errors.phone}>
          <input
            id={fieldId('phone')}
            name="phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${fieldId('phone')}-error` : undefined}
            placeholder="+92 300 0000000"
            value={values.phone}
            onChange={onChange('phone')}
            className={inputClass}
          />
        </Field>
        <Field id={fieldId('service')} label="Service required">
          <select
            id={fieldId('service')}
            name="service"
            value={values.service}
            onChange={onChange('service')}
            className={inputClass}
          >
            {SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id={fieldId('message')} label="Project overview" error={errors.message} required>
        <textarea
          id={fieldId('message')}
          name="message"
          rows={5}
          required
          aria-required="true"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${fieldId('message')}-error` : undefined}
          placeholder="Tell us about your brand, goals, and the deliverables you need..."
          value={values.message}
          onChange={onChange('message')}
          className={inputClass}
        />
      </Field>

      <button
        type="submit"
        disabled={sending}
        aria-busy={sending}
        className="btn btn-primary w-full sm:w-auto"
      >
        {sending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Send project inquiry</span>
          </>
        )}
      </button>
    </form>
  );
}
