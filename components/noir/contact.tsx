"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, Info, Mail } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { site } from "@/lib/noir";
import { Reveal } from "@/components/noir/reveal";
import { Magnetic } from "@/components/noir/magnetic";

type FormValues = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormValues, string>>;

const emptyValues: FormValues = { name: "", email: "", message: "" };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Please tell us what to call you.";
  }
  if (!emailPattern.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "A little more detail, please — at least 10 characters.";
  }
  return errors;
}

export function Contact() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState("");
  const [newsletter, setNewsletter] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState("");

  const update = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setStatus("");
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstError = Object.keys(nextErrors)[0] as
      | keyof FormValues
      | undefined;

    if (firstError) {
      document.getElementById(`contact-${firstError}`)?.focus();
      setStatus("Please check the highlighted fields.");
      return;
    }

    setStatus(
      "Demo only — this form is not connected to a mailbox, so nothing was sent. Add a form endpoint before launch.",
    );
  };

  const subscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!emailPattern.test(newsletter.trim())) {
      setNewsletterStatus("Please enter a valid email address.");
      return;
    }
    setNewsletterStatus(
      "Demo only — no subscription was created. Connect a newsletter service before launch.",
    );
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      data-surface="dark"
      className="section-y overflow-clip bg-espresso text-cream"
    >
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <Reveal>
            <h2
              id="contact-title"
              className="display text-[clamp(3rem,6.2vw,6.5rem)]"
            >
              Say hello.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-6 max-w-[38ch] text-[1rem] leading-[1.7] text-cream/70">
              Questions about the menu, a coffee we should try, or a table for a
              small group? Write to us. The form below is a labelled demo until
              a real mailbox is connected.
            </p>
          </Reveal>

          <Reveal delay={0.14}>
            <div className="mt-10 border-t border-cream/15 pt-6">
              <p className="text-[0.75rem] leading-none text-cream/65">
                Placeholder email
              </p>
              <p className="mt-3 break-all font-heading text-[clamp(1.35rem,3vw,2.1rem)] leading-[1.15] tracking-[-0.02em] text-cream">
                {site.email}
              </p>
              <p className="mt-2 text-[0.75rem] leading-[1.5] text-cream/65">
                Sample address, not monitored.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-10 border-t border-cream/15 pt-6">
              <h3 className="flex items-center gap-2 font-sans text-[0.9375rem] font-medium text-cream">
                <Mail className="size-4 text-caramel" aria-hidden="true" />
                A quiet note, occasionally
              </h3>
              <p className="mt-2 max-w-[34ch] text-[0.8125rem] leading-[1.55] text-cream/70">
                Newsletter demo. No emails will be sent.
              </p>
              <form onSubmit={subscribe} className="mt-4 flex flex-col gap-3 sm:flex-row">
                <label htmlFor="newsletter-email" className="sr-only">
                  Email for the newsletter
                </label>
                <Input
                  id="newsletter-email"
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={newsletter}
                  onChange={(event) => {
                    setNewsletter(event.target.value);
                    setNewsletterStatus("");
                  }}
                  placeholder="Email address"
                  className="field-dark h-auto min-h-[3.25rem] rounded-none border-0 border-b border-cream/30 bg-transparent px-0 py-3 text-base text-cream placeholder:text-cream/60 focus-visible:border-caramel focus-visible:ring-0 md:text-base"
                />
                <button
                  type="submit"
                  className="btn-ghost min-h-[3.25rem] shrink-0 px-4"
                >
                  Sign up
                </button>
              </form>
              {newsletterStatus && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-3 max-w-[42ch] text-[0.75rem] leading-[1.55] text-caramel"
                >
                  {newsletterStatus}
                </p>
              )}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <div className="border-t border-cream/20 pt-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-sans text-[1.0625rem] font-medium text-cream">
                Send a note
              </h3>
              <p className="text-[0.6875rem] leading-[1.5] text-cream/65">
                Demo form · not connected
              </p>
            </div>

            <form onSubmit={submit} noValidate className="mt-7">
              <div className="grid gap-7 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[0.8125rem] text-cream/75"
                  >
                    Name
                  </label>
                  <Input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    value={values.name}
                    onChange={(event) => update("name", event.target.value)}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={
                      errors.name ? "contact-name-error" : undefined
                    }
                    placeholder="Your name"
                    className="field-dark h-auto min-h-[3.25rem] rounded-none border-0 border-b border-cream/30 bg-transparent px-0 py-3 text-base text-cream placeholder:text-cream/60 focus-visible:border-caramel focus-visible:ring-0 aria-invalid:ring-0 md:text-base"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="field-error"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[0.8125rem] text-cream/75"
                  >
                    Email
                  </label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(event) => update("email", event.target.value)}
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={
                      errors.email ? "contact-email-error" : undefined
                    }
                    placeholder="you@example.com"
                    className="field-dark h-auto min-h-[3.25rem] rounded-none border-0 border-b border-cream/30 bg-transparent px-0 py-3 text-base text-cream placeholder:text-cream/60 focus-visible:border-caramel focus-visible:ring-0 aria-invalid:ring-0 md:text-base"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="field-error"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-7">
                <label
                  htmlFor="contact-message"
                  className="block text-[0.8125rem] text-cream/75"
                >
                  Message
                </label>
                <Textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={values.message}
                  onChange={(event) => update("message", event.target.value)}
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={
                    errors.message ? "contact-message-error" : undefined
                  }
                  placeholder="Tell us what is on your mind."
                  className="field-dark min-h-[8.5rem] resize-y rounded-none border-0 border-b border-cream/30 bg-transparent px-0 py-3 text-base text-cream placeholder:text-cream/60 focus-visible:border-caramel focus-visible:ring-0 aria-invalid:ring-0 md:text-base"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="field-error"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Magnetic className="inline-flex">
                  <button type="submit" className="btn-solid">
                    Send message
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </button>
                </Magnetic>
                <p className="max-w-[30ch] text-[0.6875rem] leading-[1.55] text-cream/65">
                  Demo only. Nothing leaves this page and no reply will be sent.
                </p>
              </div>

              {status && (
                <p
                  role="status"
                  aria-live="polite"
                  className="mt-5 flex max-w-[52ch] items-start gap-3 border border-caramel/35 px-4 py-3 text-[0.8125rem] leading-[1.6] text-cream/75"
                >
                  <Info
                    className="mt-0.5 size-4 shrink-0 text-caramel"
                    aria-hidden="true"
                  />
                  <span>{status}</span>
                </p>
              )}
            </form>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
