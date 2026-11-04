"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { CalendarCheck, ChevronDown } from "lucide-react";
import { services } from "@/lib/site";

type FieldName = "name" | "email" | "phone" | "service" | "date" | "notes";

type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  service: "",
  date: "",
  notes: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function AppointmentForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "invalid" | "demo">("idle");

  function update(field: FieldName, value: string) {
    setValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => {
      if (!previous[field]) return previous;
      const next = { ...previous };
      delete next[field];
      return next;
    });
    if (status !== "idle") setStatus("idle");
  }

  function validate(): FormErrors {
    const next: FormErrors = {};

    if (values.name.trim().length < 2) {
      next.name = "Enter the name we should use.";
    }

    if (!emailPattern.test(values.email.trim())) {
      next.email = "Enter an email address the studio can reply to.";
    }

    if (
      values.phone.trim().length > 0 &&
      values.phone.replace(/\D/g, "").length < 7
    ) {
      next.phone = "Enter a phone number with at least 7 digits.";
    }

    if (!values.service) {
      next.service = "Choose the area you would like to discuss.";
    }

    if (values.date) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const chosen = new Date(`${values.date}T00:00:00`);
      if (Number.isNaN(chosen.getTime()) || chosen < today) {
        next.date = "Choose today or a later date.";
      }
    }

    if (values.notes.length > 600) {
      next.notes = "Keep the note under 600 characters.";
    }

    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate();
    setErrors(next);

    if (Object.keys(next).length > 0) {
      setStatus("invalid");
      const firstInvalid = (Object.keys(next) as FieldName[])[0];
      document.getElementById(`appointment-${firstInvalid}`)?.focus();
      return;
    }

    // TODO(content): connect this form to the studio's booking endpoint or a
    // server action. Until then it validates locally and intentionally sends
    // nothing, so it never reports a request as delivered.
    setStatus("demo");
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      data-endpoint=""
      aria-labelledby="appointment-form-title"
      className="border-t border-gold/30 pt-8"
    >
      <h3 id="appointment-form-title" className="sr-only">
        Appointment request form
      </h3>

      <div className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
        <div>
          <label
            htmlFor="appointment-name"
            className="mb-1 block text-sm text-ivory/70"
          >
            Full name <span className="text-gold">*</span>
          </label>
          <input
            id="appointment-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "appointment-name-error" : undefined}
            className="field"
          />
          {errors.name && (
            <p id="appointment-name-error" className="field-error">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="appointment-email"
            className="mb-1 block text-sm text-ivory/70"
          >
            Email <span className="text-gold">*</span>
          </label>
          <input
            id="appointment-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(event) => update("email", event.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={
              errors.email ? "appointment-email-error" : undefined
            }
            className="field"
          />
          {errors.email && (
            <p id="appointment-email-error" className="field-error">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="appointment-phone"
            className="mb-1 block text-sm text-ivory/70"
          >
            Phone <span className="text-ivory/60">(optional)</span>
          </label>
          <input
            id="appointment-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={
              errors.phone ? "appointment-phone-error" : undefined
            }
            className="field"
          />
          {errors.phone && (
            <p id="appointment-phone-error" className="field-error">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="appointment-service"
            className="mb-1 block text-sm text-ivory/70"
          >
            Area of care <span className="text-gold">*</span>
          </label>
          <div className="relative">
            <select
              id="appointment-service"
              name="service"
              required
              value={values.service}
              onChange={(event) => update("service", event.target.value)}
              aria-invalid={errors.service ? true : undefined}
              aria-describedby={
                errors.service ? "appointment-service-error" : undefined
              }
              className="field appearance-none pr-8"
            >
              <option value="" disabled>
                Select an area
              </option>
              {services.map((service) => (
                <option key={service.title} value={service.title}>
                  {service.title}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-1/2 size-4 -translate-y-1/2 text-ivory/50"
            />
          </div>
          {errors.service && (
            <p id="appointment-service-error" className="field-error">
              {errors.service}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="appointment-date"
            className="mb-1 block text-sm text-ivory/70"
          >
            Preferred day <span className="text-ivory/60">(optional)</span>
          </label>
          <input
            id="appointment-date"
            name="date"
            type="date"
            value={values.date}
            onChange={(event) => update("date", event.target.value)}
            aria-invalid={errors.date ? true : undefined}
            aria-describedby={
              errors.date ? "appointment-date-error" : "appointment-date-hint"
            }
            className="field"
          />
          <p id="appointment-date-hint" className="mt-1.5 text-xs text-ivory/60">
            The studio will confirm availability.
          </p>
          {errors.date && (
            <p id="appointment-date-error" className="field-error">
              {errors.date}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="appointment-notes"
            className="mb-1 block text-sm text-ivory/70"
          >
            Anything we should know? <span className="text-ivory/60">(optional)</span>
          </label>
          <textarea
            id="appointment-notes"
            name="notes"
            rows={3}
            value={values.notes}
            onChange={(event) => update("notes", event.target.value)}
            aria-invalid={errors.notes ? true : undefined}
            aria-describedby={
              errors.notes ? "appointment-notes-error" : "appointment-notes-hint"
            }
            className="field min-h-24 resize-y py-3"
          />
          <div className="mt-1.5 flex items-baseline justify-between gap-4">
            <p id="appointment-notes-hint" className="text-xs text-ivory/60">
              Please do not include medical details.
            </p>
            <p className="text-xs text-ivory/60">{values.notes.length}/600</p>
          </div>
          {errors.notes && (
            <p id="appointment-notes-error" className="field-error">
              {errors.notes}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 min-h-[1lh]">
        {status === "invalid" && (
          <p role="alert" className="text-sm font-medium text-danger">
            Please check the highlighted fields.
          </p>
        )}
        {status === "demo" && (
          <div role="status" className="border border-gold/40 bg-gold/10 p-4">
            <p className="text-sm font-medium text-gold">
              Demo only. Nothing was sent.
            </p>
            <p className="mt-1.5 text-sm leading-[1.6] text-ivory/70">
              Your details were checked in this browser. Connect the studio&rsquo;s
              booking endpoint to receive appointment requests.
            </p>
          </div>
        )}
      </div>

      <button type="submit" className="btn-primary mt-4 w-full">
        <CalendarCheck className="size-4" aria-hidden="true" />
        Send request
      </button>
      <p className="mt-3 text-xs leading-[1.5] text-ivory/60">
        Demo form. No details are sent or stored.
      </p>
    </form>
  );
}
