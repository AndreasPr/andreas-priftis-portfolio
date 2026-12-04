import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Info,
  Mail,
  MapPin,
} from 'lucide-react';
import { profileData } from '@/src/data/profile';
import { socialLinksData } from '@/src/data/social';
import { Container } from '@/src/components/ui/Container';
import { BrandIcon } from '@/src/components/ui/BrandIcon';
import { Reveal } from '@/src/components/animations/Reveal';
import { EMAIL_REGEX, sanitizeSingleLineHeader } from '@/src/lib/sanitize';
import { cn } from '@/src/lib/utils';

const suggestedSubjects = [
  'Software Engineering Opportunity',
  'Applied AI / Full-Stack Collaboration',
  'Technical Inquiry',
] as const;

interface PreparedDraft {
  mailtoHref: string;
  plainText: string;
}

export function ContactPage() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [subject, setSubject] = useState<string>(suggestedSubjects[0]);
  const [message, setMessage] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [preparedDraft, setPreparedDraft] = useState<PreparedDraft | null>(null);

  const github = socialLinksData.find((s) => s.id === 'github');
  const linkedin = socialLinksData.find((s) => s.id === 'linkedin');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleCopyDraft = async () => {
    if (!preparedDraft) return;
    try {
      await navigator.clipboard.writeText(preparedDraft.plainText);
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 1800);
    } catch {
      setCopiedDraft(false);
    }
  };

  const handlePrepareDraft = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = sanitizeSingleLineHeader(name);
    const cleanEmail = sanitizeSingleLineHeader(senderEmail);
    const cleanSubject = sanitizeSingleLineHeader(subject);
    const trimmedMessage = message.replace(/\u0000/g, '').trim();

    if (!cleanName || !cleanEmail || !cleanSubject || !trimmedMessage) {
      setValidationError(
        'Please complete name, email, subject, and message before preparing your email draft.'
      );
      return;
    }

    if (!EMAIL_REGEX.test(cleanEmail)) {
      setValidationError('Please enter a valid reply-to email address (e.g., name@domain.com).');
      return;
    }

    setValidationError(null);

    const bodyLines = [
      `Hi Andreas,`,
      '',
      trimmedMessage,
      '',
      `—`,
      `From: ${cleanName}`,
      `Reply-to: ${cleanEmail}`,
    ].join('\n');

    const mailtoHref = `mailto:${profileData.email}?subject=${encodeURIComponent(
      cleanSubject
    )}&body=${encodeURIComponent(bodyLines)}`;

    const plainText = `To: ${profileData.email}\nSubject: ${cleanSubject}\n\n${bodyLines}`;

    setPreparedDraft({ mailtoHref, plainText });
    window.location.assign(mailtoHref);
  };

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <Reveal>
          <div className="max-w-3xl space-y-4">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#8B5CF6]">
              Contact
            </p>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#F5F5F7] leading-[1.06]"
              style={{ textWrap: 'balance' }}
            >
              Let&apos;s build something{' '}
              <span className="font-editorial text-[1.1em] font-normal text-[#E4E4E7]">
                meaningful.
              </span>
            </h1>
            <p className="max-w-2xl text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              I&apos;m open to conversations about full-stack engineering, applied AI, distributed
              systems, ambitious product ideas, and software engineering opportunities.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Direct Channels Column */}
          <Reveal delay={0.04} className="lg:col-span-5 space-y-4">
            <div className="surface-card rounded-2xl p-6 sm:p-7 space-y-6">
              {/* Direct Email */}
              <div className="space-y-3">
                <p className="font-mono text-xs text-[#8B5CF6]">Email</p>
                <p className="text-sm sm:text-base font-medium text-[#F5F5F7] break-all">
                  {profileData.email}
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${profileData.email}`}
                    className="inline-flex h-9 items-center gap-2 rounded-lg bg-[#F5F5F7] px-3.5 text-xs font-medium text-[#08080A] hover:bg-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Email Directly</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#18181D] px-3.5 text-xs text-[#E4E4E7] hover:border-white/[0.2] hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                        <span>Copied Email</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Location & Availability */}
              <div className="pt-5 border-t border-white/[0.07] space-y-2">
                <p className="font-mono text-xs text-[#8B5CF6]">Location &amp; Availability</p>
                <p className="inline-flex items-center gap-2 text-sm text-[#F5F5F7]">
                  <MapPin className="h-4 w-4 text-[#8B5CF6] shrink-0" aria-hidden="true" />
                  <span>{profileData.location}</span>
                </p>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  {profileData.availability}
                </p>
              </div>

              {/* Verified Professional Profiles */}
              <div className="pt-5 border-t border-white/[0.07] space-y-3">
                <p className="font-mono text-xs text-[#8B5CF6]">Professional Profiles</p>
                <div className="space-y-2.5">
                  {github ? (
                    <a
                      href={github.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0B0B0E] px-4 py-3 text-xs hover:border-white/[0.18] transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <BrandIcon name="GitHub" size={18} />
                        <div className="min-w-0">
                          <p className="font-medium text-[#F5F5F7]">GitHub</p>
                          <p className="font-mono text-[11px] text-[#A1A1AA] truncate">
                            {github.href}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] shrink-0" aria-hidden="true" />
                    </a>
                  ) : null}

                  {linkedin ? (
                    <a
                      href={linkedin.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0B0B0E] px-4 py-3 text-xs hover:border-white/[0.18] transition-colors"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <BrandIcon name="LinkedIn" size={18} />
                        <div className="min-w-0">
                          <p className="font-medium text-[#F5F5F7]">LinkedIn</p>
                          <p className="font-mono text-[11px] text-[#A1A1AA] truncate">
                            {linkedin.href}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#A1A1AA] shrink-0" aria-hidden="true" />
                    </a>
                  ) : null}

                  <Link
                    to="/resume"
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0B0B0E] px-4 py-3 text-xs hover:border-white/[0.18] transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="font-medium text-[#F5F5F7]">Structured Resume</p>
                      <p className="font-mono text-[11px] text-[#A1A1AA] truncate">
                        View experience, education, and print-ready CV
                      </p>
                    </div>
                    <FileText className="h-4 w-4 text-[#8B5CF6] shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Mailto Draft Composer Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="surface-card rounded-2xl p-6 sm:p-8 space-y-6">
              <div className="space-y-1.5">
                <h2 className="text-lg sm:text-xl font-semibold text-[#F5F5F7]">
                  Prepare an Email Draft
                </h2>
                <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                  Fill out the fields below to generate a pre-addressed{' '}
                  <span className="font-mono text-[#D4D4D8]">mailto:</span> draft for your email
                  application.
                </p>
              </div>

              {/* Transparent Mailto Behavior Explanation */}
              <div className="rounded-xl border border-white/[0.08] bg-[#0B0B0E] p-4 flex items-start gap-3">
                <Info className="h-4 w-4 text-[#8B5CF6] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  This static portfolio does not connect to a background email service. Submitting
                  the form opens a formatted{' '}
                  <span className="font-mono text-[#D4D4D8]">mailto:</span> draft addressed to{' '}
                  <span className="font-mono text-[#E4E4E7]">{profileData.email}</span> so you can
                  review and send from your own mail client.
                </p>
              </div>

              <form onSubmit={handlePrepareDraft} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs text-[#A1A1AA] mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      maxLength={120}
                      autoComplete="name"
                      aria-invalid={Boolean(validationError && !name.trim())}
                      aria-describedby={validationError ? 'contact-form-error' : undefined}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-white/[0.1] bg-[#08080A] px-4 py-2.5 text-sm text-[#F5F5F7] placeholder:text-[#71717A] focus:border-[#8B5CF6] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs text-[#A1A1AA] mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={254}
                      autoComplete="email"
                      aria-invalid={Boolean(
                        validationError && (!senderEmail.trim() || !EMAIL_REGEX.test(senderEmail.trim()))
                      )}
                      aria-describedby={validationError ? 'contact-form-error' : undefined}
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-white/[0.1] bg-[#08080A] px-4 py-2.5 text-sm text-[#F5F5F7] placeholder:text-[#71717A] focus:border-[#8B5CF6] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs text-[#A1A1AA]"
                  >
                    Subject
                  </label>
                  <div className="flex flex-wrap gap-1.5 pb-0.5">
                    {suggestedSubjects.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setSubject(preset)}
                        className={cn(
                          'rounded-lg border px-2.5 py-1.5 text-[11px] transition-colors cursor-pointer whitespace-nowrap shrink-0',
                          subject === preset
                            ? 'border-[#8B5CF6]/50 bg-[#18181D] text-[#F5F5F7]'
                            : 'border-white/[0.08] bg-[#0B0B0E] text-[#A1A1AA] hover:text-[#F5F5F7]'
                        )}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    required
                    maxLength={160}
                    aria-invalid={Boolean(validationError && !subject.trim())}
                    aria-describedby={validationError ? 'contact-form-error' : undefined}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Reason for reaching out"
                    className="w-full rounded-xl border border-white/[0.1] bg-[#08080A] px-4 py-2.5 text-sm text-[#F5F5F7] placeholder:text-[#71717A] focus:border-[#8B5CF6] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs text-[#A1A1AA] mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    maxLength={4000}
                    aria-invalid={Boolean(validationError && !message.trim())}
                    aria-describedby={validationError ? 'contact-form-error' : undefined}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share role details, engineering context, or a question about my work..."
                    className="w-full rounded-xl border border-white/[0.1] bg-[#08080A] px-4 py-3 text-sm text-[#F5F5F7] placeholder:text-[#71717A] focus:border-[#8B5CF6] focus:outline-none resize-y"
                  />
                </div>

                {validationError ? (
                  <p id="contact-form-error" role="alert" className="text-xs text-[#F59E0B]">
                    {validationError}
                  </p>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <span className="font-mono text-xs text-[#71717A]">
                    Draft recipient: {profileData.email}
                  </span>
                  <button
                    type="submit"
                    className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#F5F5F7] px-5 text-sm font-medium text-[#08080A] hover:bg-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare Email Draft</span>
                  </button>
                </div>
              </form>

              {preparedDraft ? (
                <div
                  role="status"
                  className="rounded-xl border border-[#8B5CF6]/35 bg-[#0B0B0E] p-4 sm:p-5 space-y-3"
                >
                  <div className="space-y-1">
                    <p className="text-xs font-mono uppercase tracking-[0.12em] text-[#A78BFA]">
                      Mailto Draft Prepared (Not Auto-Sent)
                    </p>
                    <p className="text-xs text-[#D4D4D8] leading-relaxed">
                      Your browser was asked to open a new draft in your email app. If no default
                      mail client opened, use the buttons below to re-open the{' '}
                      <span className="font-mono">mailto:</span> link or copy the formatted message.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5">
                    <a
                      href={preparedDraft.mailtoHref}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#18181D] px-3.5 text-xs font-medium text-[#F5F5F7] hover:border-white/[0.24] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Mail className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyDraft}
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#111114] px-3.5 text-xs text-[#E4E4E7] hover:border-white/[0.2] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      {copiedDraft ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                          <span>Draft Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Formatted Draft</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
