"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CircleAlert, Copy, LoaderCircle, Mail } from "lucide-react";
import {
  BUDGETS,
  LIMITS,
  PROJECT_TYPES,
  REFERRAL_SOURCES,
  TIMELINES,
  enquiryToText,
  normaliseEnquiry,
  validateEnquiry,
} from "@/lib/validation";
import { cn } from "@/lib/utils";
import Magnetic from "@/components/motion/Magnetic";
import { DrawPath } from "@/components/motion/DrawPath";

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  company: "",
  projectType: "",
  description: "",
  budget: "",
  timeline: "",
  source: "",
};

const FIELD_ORDER = ["name", "email", "phone", "company", "projectType", "description", "budget", "timeline", "source"];

/**
 * Project enquiry form.
 * Props: `email` (fallback address, or empty if not configured), `defaultType`.
 * States: idle → submitting → success | fallback (delivery unavailable) | error.
 */
export default function EnquiryForm({ email, defaultType = "" }) {
  const [values, setValues] = useState({ ...EMPTY, projectType: PROJECT_TYPES.includes(defaultType) ? defaultType : "" });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const startedAt = useRef(0);
  const formRef = useRef(null);
  const statusRef = useRef(null);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (status === "success" || status === "fallback") statusRef.current?.focus();
  }, [status]);

  const update = (field) => (e) => {
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    if (touched[field]) setErrors(validateEnquiry(normaliseEnquiry(next)));
  };

  const blur = (field) => () => {
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors(validateEnquiry(normaliseEnquiry(values)));
  };

  const showError = (field) => (touched[field] || status === "invalid") && errors[field];

  async function onSubmit(e) {
    e.preventDefault();
    const data = normaliseEnquiry(values);
    const errs = validateEnquiry(data);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setStatus("invalid");
      setMessage("Please check the highlighted fields.");
      const first = FIELD_ORDER.find((f) => errs[f]);
      formRef.current?.querySelector(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    setMessage("");
    try {
      const fd = new FormData(e.currentTarget);
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: fd.get("website") || "", startedAt: startedAt.current }),
      });
      const body = await res.json().catch(() => ({}));

      if (res.ok && body.ok) {
        setStatus("success");
        return;
      }
      if (body.code === "INVALID" && body.errors) {
        setErrors(body.errors);
        setStatus("invalid");
        setMessage(body.message);
        return;
      }
      if (body.code === "NOT_CONFIGURED" || body.code === "SEND_FAILED") {
        setStatus("fallback");
        setMessage(body.message);
        return;
      }
      setStatus("error");
      setMessage(body.message || "Something went wrong. Please try again.");
    } catch {
      setStatus("fallback");
      setMessage("The form couldn't reach the server. You can send your enquiry by email instead.");
    }
  }

  const summary = enquiryToText(normaliseEnquiry(values));
  const mailto = email
    ? `mailto:${email}?subject=${encodeURIComponent(`Project enquiry: ${values.projectType || "New project"} — ${values.name}`)}&body=${encodeURIComponent(summary)}`
    : null;

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      /* ignore */
    }
  };

  if (status === "success") {
    return (
      <motion.div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[16px] border border-line bg-surface p-8 shadow-glow outline-none sm:p-12"
      >
        <svg aria-hidden="true" viewBox="0 0 240 90" className="h-20 w-auto" fill="none">
          <DrawPath d="M6 80 C 50 80, 70 30, 120 44 S 190 70, 214 22" stroke="url(#sent-grad)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 0" duration={1.4} />
          <DrawPath d="M200 16 L232 6 L220 36 Z M200 16 L220 36" stroke="#8757ff" strokeWidth="2" strokeLinejoin="round" delay={1.1} duration={0.6} />
          <defs>
            <linearGradient id="sent-grad" x1="0" x2="1">
              <stop offset="0" stopColor="#4563ff" />
              <stop offset="1" stopColor="#ff776b" />
            </linearGradient>
          </defs>
        </svg>
        <h3 className="mt-6 text-3xl font-medium tracking-[-0.03em]">Thank you, {values.name.split(" ")[0]}.</h3>
        <p className="mt-4 max-w-md leading-relaxed text-ink-soft">
          Your enquiry has been sent. I&apos;ll read it properly and reply to <strong className="text-ink">{values.email}</strong>{" "}
          with some initial thoughts and next steps.
        </p>
        <button
          type="button"
          onClick={() => {
            setValues(EMPTY);
            setTouched({});
            setErrors({});
            setStatus("idle");
            startedAt.current = Date.now();
          }}
          className="mt-8 text-sm font-medium underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </motion.div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-describedby="form-note" className="relative">
      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <fieldset disabled={status === "submitting"} className="grid gap-x-6 gap-y-7 sm:grid-cols-2">
        <legend className="sr-only">Project enquiry</legend>

        <Field label="Full name" name="name" required error={showError("name")}>
          <input
            {...inputProps("name", values, update, blur, showError)}
            type="text"
            autoComplete="name"
            maxLength={LIMITS.name}
          />
        </Field>

        <Field label="Email address" name="email" required error={showError("email")}>
          <input
            {...inputProps("email", values, update, blur, showError)}
            type="email"
            autoComplete="email"
            inputMode="email"
            maxLength={LIMITS.email}
          />
        </Field>

        <Field label="Phone number" name="phone" optional error={showError("phone")}>
          <input
            {...inputProps("phone", values, update, blur, showError)}
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            maxLength={LIMITS.phone}
          />
        </Field>

        <Field label="Company / business name" name="company" optional error={showError("company")}>
          <input
            {...inputProps("company", values, update, blur, showError)}
            type="text"
            autoComplete="organization"
            maxLength={LIMITS.company}
          />
        </Field>

        <Field label="Project type" name="projectType" required error={showError("projectType")} className="sm:col-span-2">
          <ChipGroup name="projectType" options={PROJECT_TYPES} value={values.projectType} onChange={update} onBlur={blur} invalid={!!showError("projectType")} />
        </Field>

        <Field
          label="Project description"
          name="description"
          required
          error={showError("description")}
          className="sm:col-span-2"
          hint="What are you building, who is it for, and what should it do? Links to examples are welcome."
          counter={`${values.description.length} / ${LIMITS.description}`}
        >
          <textarea {...inputProps("description", values, update, blur, showError)} rows={6} maxLength={LIMITS.description} />
        </Field>

        <Field label="Approximate budget" name="budget" required error={showError("budget")}>
          <Select name="budget" options={BUDGETS} values={values} update={update} blur={blur} showError={showError} />
        </Field>

        <Field label="Expected timeline" name="timeline" required error={showError("timeline")}>
          <Select name="timeline" options={TIMELINES} values={values} update={update} blur={blur} showError={showError} />
        </Field>

        <Field label="How did you find me?" name="source" optional error={showError("source")} className="sm:col-span-2">
          <Select name="source" options={REFERRAL_SOURCES} values={values} update={update} blur={blur} showError={showError} />
        </Field>
      </fieldset>

      <div className="mt-10 flex flex-col gap-5 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-note" className="max-w-sm text-sm text-muted">
          Fields marked * are required. Your details are only used to reply to your enquiry — see the{" "}
          <a href="/privacy-policy" className="underline underline-offset-4">
            privacy policy
          </a>
          .
        </p>
        <Magnetic>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="group relative inline-flex h-14 items-center justify-center gap-2 overflow-hidden rounded-full bg-ink px-8 font-medium text-paper transition-shadow duration-300 hover:shadow-glow active:scale-[0.97] disabled:cursor-wait disabled:opacity-70"
        >
          <span aria-hidden="true" className="absolute inset-0 -translate-x-full bg-brand transition-transform duration-500 ease-out-expo group-hover:translate-x-0" />
          {status === "submitting" ? (
            <>
              <LoaderCircle aria-hidden="true" className="relative size-4 animate-spin" /> <span className="relative">Sending…</span>
            </>
          ) : (
            <>
              <span className="relative">Send enquiry</span>
              <ArrowUpRight
                aria-hidden="true"
                className="relative size-4 transition-transform duration-500 ease-out-expo group-hover:rotate-45"
              />
            </>
          )}
        </button>
        </Magnetic>
      </div>

      <div aria-live="polite" className="mt-6">
        <AnimatePresence mode="wait">
          {(status === "invalid" || status === "error") && message && (
            <motion.p
              key="err"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-start gap-2 text-sm text-danger"
            >
              <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
              {message}
            </motion.p>
          )}
          {status === "fallback" && (
            <motion.div
              key="fallback"
              ref={statusRef}
              tabIndex={-1}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-[14px] border-l-4 border-violet bg-lavender p-6 outline-none"
            >
              <p className="font-medium text-ink">Your enquiry has not been sent yet.</p>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-soft">
                {message} Your details are kept below{mailto ? " and pre-filled in the email draft" : ""}, so nothing is lost.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                {mailto && (
                  <a
                    href={mailto}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-paper hover:bg-accent"
                  >
                    <Mail aria-hidden="true" className="size-4" /> Open email draft
                  </a>
                )}
                <button
                  type="button"
                  onClick={copySummary}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-line-strong px-5 text-sm font-medium hover:border-ink"
                >
                  <Copy aria-hidden="true" className="size-4" /> {copied ? "Copied to clipboard" : "Copy my message"}
                </button>
                <button type="submit" className="h-11 px-2 text-sm underline underline-offset-4">
                  Try sending again
                </button>
              </div>
              {email && <p className="mt-4 text-sm text-muted">Or write directly to {email}.</p>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </form>
  );
}

/* ───────────────────────── helpers ───────────────────────── */

const baseInput =
  "w-full rounded-none border-0 border-b bg-transparent px-0 py-3 text-[1.05rem] text-ink placeholder:text-muted/70 transition-colors focus:outline-none focus:ring-0";

function inputProps(name, values, update, blur, showError) {
  const err = showError(name);
  return {
    id: name,
    name,
    value: values[name],
    onChange: update(name),
    onBlur: blur(name),
    "aria-invalid": err ? true : undefined,
    "aria-describedby":
      [err && `${name}-error`, name === "description" && `${name}-hint`].filter(Boolean).join(" ") || undefined,
    className: cn(baseInput, err ? "border-danger focus:border-danger" : "border-line-strong focus:border-ink"),
  };
}

function Field({ label, name, required, optional, error, hint, counter, className, children }) {
  const isGroup = name === "projectType";
  const LabelTag = isGroup ? "p" : "label";
  return (
    <div className={cn("group/field", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <LabelTag
          {...(isGroup ? { id: `${name}-label` } : { htmlFor: name })}
          className="text-sm font-medium text-ink transition-colors duration-300 group-focus-within/field:text-accent"
        >
          {label}
          {required && <span className="text-accent"> *</span>}
          {optional && <span className="font-normal text-muted"> (optional)</span>}
        </LabelTag>
        {counter && <span className="font-mono text-[0.7rem] text-muted">{counter}</span>}
      </div>
      {hint && (
        <p id={`${name}-hint`} className="mt-1 text-[0.85rem] text-muted">
          {hint}
        </p>
      )}
      <div className={cn("mt-1", !isGroup && "field-line")}>{children}</div>
      {error && (
        <p id={`${name}-error`} className="mt-2 flex items-center gap-1.5 text-[0.85rem] text-danger">
          <CircleAlert aria-hidden="true" className="size-3.5" />
          {error}
        </p>
      )}
    </div>
  );
}

function Select({ name, options, values, update, blur, showError }) {
  const props = inputProps(name, values, update, blur, showError);
  return (
    <div className="relative">
      <select {...props} className={cn(props.className, "appearance-none pr-8", !values[name] && "text-muted")}>
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o} value={o} className="text-ink">
            {o}
          </option>
        ))}
      </select>
      <span aria-hidden="true" className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-muted">
        ▾
      </span>
    </div>
  );
}

/** Project-type chips: a styled native radio group (keyboard & screen-reader friendly). */
function ChipGroup({ name, options, value, onChange, onBlur, invalid }) {
  return (
    <div
      role="radiogroup"
      aria-labelledby={`${name}-label`}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid ? `${name}-error` : undefined}
      className="mt-2 flex flex-wrap gap-2"
    >
      {options.map((o) => (
        <label key={o} className="cursor-pointer">
          <input
            type="radio"
            name={name}
            value={o}
            checked={value === o}
            onChange={onChange(name)}
            onBlur={onBlur(name)}
            className="peer sr-only"
          />
          <span
            className={cn(
              "inline-flex rounded-full border px-4 py-2 text-sm transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent",
              value === o
                ? "border-transparent bg-brand text-white shadow-glow"
                : invalid
                  ? "border-danger/50 text-ink-soft hover:border-ink"
                  : "border-line-strong text-ink-soft hover:border-ink hover:text-ink"
            )}
          >
            {o}
          </span>
        </label>
      ))}
    </div>
  );
}
