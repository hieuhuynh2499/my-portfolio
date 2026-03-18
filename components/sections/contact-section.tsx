"use client";

import { Mail, MapPin, SendHorizonal } from "lucide-react";
import { type FormEvent, useMemo, useState } from "react";
import { SectionShell } from "@/components/layout/section-shell";
import { contactHighlights, socialLinks } from "@/data/profile";

type ContactFormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type ContactErrors = Partial<Record<keyof ContactFormValues, string>>;

const initialValues: ContactFormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(initialValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const statusMessage = useMemo(() => {
    if (status === "success") {
      return "Message sent successfully. I will get back to you soon.";
    }

    if (status === "error") {
      return "Please fix the highlighted fields before sending.";
    }

    return "";
  }, [status]);

  function validate(currentValues: ContactFormValues): ContactErrors {
    const nextErrors: ContactErrors = {};

    if (!currentValues.name.trim() || currentValues.name.trim().length < 2) {
      nextErrors.name = "Please enter your name (at least 2 characters).";
    }

    if (!currentValues.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(currentValues.email)) {
      nextErrors.email = "Please enter a valid email format.";
    }

    if (!currentValues.subject.trim() || currentValues.subject.trim().length < 3) {
      nextErrors.subject = "Please enter a subject with at least 3 characters.";
    }

    if (!currentValues.message.trim() || currentValues.message.trim().length < 10) {
      nextErrors.message = "Please provide a message with at least 10 characters.";
    }

    return nextErrors;
  }

  function handleChange(field: keyof ContactFormValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));

    if (errors[field]) {
      setErrors((current) => ({ ...current, [field]: undefined }));
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus("error");
      return;
    }

    try {
      setStatus("submitting");
      await new Promise((resolve) => setTimeout(resolve, 900));
      setStatus("success");
      setValues(initialValues);
    } catch {
      setStatus("error");
    }
  }

  return (
    <SectionShell
      id="contact"
      eyebrow="Get In Touch"
      title="Let’s build a frontend experience your users remember"
      description="Share your project goals, current constraints, and timeline. I can support both greenfield builds and existing product redesigns."
    >
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <aside className="surface-card rounded-3xl p-6">
          <h3 className="text-xl font-semibold text-white">Contact Details</h3>
          <ul className="mt-5 space-y-4 text-sm text-slate-300">
            {contactHighlights.map((item) => (
              <li key={item.label} className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-xs tracking-wide text-slate-400 uppercase">{item.label}</p>
                <p className="mt-1 text-slate-100">{item.value}</p>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center gap-3 text-sm text-slate-300">
            <Mail size={16} className="text-brand-300" />
            Email-first communication with detailed project context.
          </div>
          <div className="mt-3 flex items-center gap-3 text-sm text-slate-300">
            <MapPin size={16} className="text-brand-300" />
            Remote collaboration with overlap for US and EU teams.
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="focus-ring rounded-full border border-white/15 px-3 py-1.5 text-xs text-slate-300 transition hover:border-white/35 hover:text-white"
              >
                {social.label}
              </a>
            ))}
          </div>
        </aside>

        <div className="surface-card rounded-3xl p-6">
          <h3 className="text-xl font-semibold text-white">Send a Message</h3>

          <form className="mt-5 space-y-4" onSubmit={handleSubmit} noValidate>
            <div>
              <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-200">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(event) => handleChange("name", event.target.value)}
                className="focus-ring w-full rounded-xl border border-white/15 bg-[#0d1324] px-4 py-2.5 text-sm text-white placeholder:text-slate-500"
                placeholder="Your full name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "name-error" : undefined}
                required
              />
              {errors.name ? (
                <p id="name-error" className="mt-1 text-xs text-rose-300" role="alert">
                  {errors.name}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-200">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(event) => handleChange("email", event.target.value)}
                className="focus-ring w-full rounded-xl border border-white/15 bg-[#0d1324] px-4 py-2.5 text-sm text-white placeholder:text-slate-500"
                placeholder="you@company.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "email-error" : undefined}
                required
              />
              {errors.email ? (
                <p id="email-error" className="mt-1 text-xs text-rose-300" role="alert">
                  {errors.email}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="subject" className="mb-1 block text-sm font-medium text-slate-200">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={values.subject}
                onChange={(event) => handleChange("subject", event.target.value)}
                className="focus-ring w-full rounded-xl border border-white/15 bg-[#0d1324] px-4 py-2.5 text-sm text-white placeholder:text-slate-500"
                placeholder="Project inquiry"
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? "subject-error" : undefined}
                required
              />
              {errors.subject ? (
                <p id="subject-error" className="mt-1 text-xs text-rose-300" role="alert">
                  {errors.subject}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-200">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={values.message}
                onChange={(event) => handleChange("message", event.target.value)}
                className="focus-ring w-full rounded-xl border border-white/15 bg-[#0d1324] px-4 py-2.5 text-sm text-white placeholder:text-slate-500"
                placeholder="Tell me about your goals, audience, and timeline."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                required
              />
              {errors.message ? (
                <p id="message-error" className="mt-1 text-xs text-rose-300" role="alert">
                  {errors.message}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-brand-400 disabled:cursor-not-allowed disabled:opacity-70"
                disabled={status === "submitting"}
              >
                {status === "submitting" ? "Sending..." : "Send Message"}
                <SendHorizonal size={16} />
              </button>

              {statusMessage ? (
                <p
                  role="status"
                  className={`text-sm ${status === "success" ? "text-emerald-300" : "text-rose-300"}`}
                >
                  {statusMessage}
                </p>
              ) : null}
            </div>
          </form>
        </div>
      </div>
    </SectionShell>
  );
}
