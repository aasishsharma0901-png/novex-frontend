import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import Button from "../ui/Button";
import { submitEnquiry, ApiError } from "../../lib/api";
import { validateEnquiry, MESSAGE_MAX } from "../../lib/validation";
import { serviceOptions, budgetOptions } from "../../data/enquiry";

const EMPTY = { name: "", email: "", company: "", service: "", budget: "", message: "", website: "" };
const ORDER = ["name", "email", "company", "service", "budget", "message"];

const control =
  "w-full border-0 border-b border-white/25 bg-transparent py-3 text-lg text-paper outline-none transition-colors placeholder:text-white/50 focus:border-lime focus:shadow-[0_1px_0_0_var(--color-lime)] aria-[invalid=true]:border-[#ff6b6b]";

function Field({ name, label, error, optional = false, children }) {
  return (
    <div>
      <label htmlFor={`field-${name}`} className="mb-2 block text-xs uppercase tracking-widest text-mute">
        {label}
        {optional && <span className="ml-2 normal-case tracking-normal text-mute">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`field-${name}-error`} role="alert" className="mt-2 text-sm text-[#ff6b6b]">
          {error}
        </p>
      )}
    </div>
  );
}

export default function EnquiryForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [serverError, setServerError] = useState("");
  const doneRef = useRef(null);

  useEffect(() => {
    if (status === "success") doneRef.current?.focus();
  }, [status]);

  const bind = (name) => ({
    id: `field-${name}`,
    name,
    value: values[name],
    onChange: handleChange,
    onBlur: handleBlur,
    "aria-required": name === "company" ? undefined : "true",
    "aria-invalid": errors[name] ? "true" : undefined,
    "aria-describedby": errors[name] ? `field-${name}-error` : undefined,
  });

  function setFieldError(name, message) {
    setErrors((prev) => {
      const next = { ...prev };
      if (message) next[name] = message;
      else delete next[name];
      return next;
    });
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setFieldError(name, validateEnquiry({ ...values, [name]: value })[name]);
  }

  function handleBlur(e) {
    const { name, value } = e.target;
    if (!value.trim()) return; // required-field errors wait for submit
    setFieldError(name, validateEnquiry(values)[name]);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (status === "sending") return;

    const found = validateEnquiry(values);
    setErrors(found);
    const firstInvalid = ORDER.find((key) => found[key]);
    if (firstInvalid) {
      document.getElementById(`field-${firstInvalid}`)?.focus();
      return;
    }

    if (values.website) {
      setStatus("success"); // honeypot filled: pretend success, send nothing
      return;
    }

    setStatus("sending");
    setServerError("");
    try {
      await submitEnquiry({
        name: values.name.trim(),
        email: values.email.trim(),
        company: values.company.trim(),
        service: values.service,
        budget: values.budget,
        message: values.message.trim(),
      });
      setStatus("success");
    } catch (err) {
      if (err instanceof ApiError && Object.keys(err.fieldErrors).length) setErrors(err.fieldErrors);
      setServerError(
        err instanceof ApiError ? err.message : "Something went wrong. Please try again."
      );
      setStatus("error");
    }
  }

  function reset() {
    setValues(EMPTY);
    setErrors({});
    setServerError("");
    setStatus("idle");
  }

  if (status === "success") {
    return (
      <div role="status" className="border border-lime/40 p-8 md:p-12">
        <span className="grid size-12 place-items-center bg-lime text-ink">
          <Check aria-hidden="true" size={24} />
        </span>
        <h3
          ref={doneRef}
          tabIndex={-1}
          className="mt-6 font-display text-h3 font-bold uppercase outline-none"
        >
          Thank you. Your enquiry is in.
        </h3>
        <p className="mt-4 max-w-md text-mute">
          We have received your details and will get back to you at{" "}
          <span className="text-paper">{values.email.trim()}</span>.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 text-sm uppercase tracking-wider text-lime underline-offset-4 hover:underline"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const sending = status === "sending";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={sending}
      className="relative grid gap-x-10 gap-y-9 md:grid-cols-2"
    >
      <Field name="name" label="Full name" error={errors.name}>
        <input type="text" autoComplete="name" placeholder="Your name" className={control} {...bind("name")} />
      </Field>

      <Field name="email" label="Email address" error={errors.email}>
        <input type="email" autoComplete="email" placeholder="you@company.com" className={control} {...bind("email")} />
      </Field>

      <Field name="company" label="Company name" error={errors.company} optional>
        <input type="text" autoComplete="organization" placeholder="Your company" className={control} {...bind("company")} />
      </Field>

      <Field name="service" label="Service required" error={errors.service}>
        <div className="relative">
          <select className={`${control} appearance-none pr-8 [color-scheme:dark] [&>option]:bg-surface`} {...bind("service")}>
            <option value="">Select a service</option>
            {serviceOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" size={18} className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-mute" />
        </div>
      </Field>

      <div className="md:col-span-2">
        <Field name="budget" label="Project budget" error={errors.budget}>
          <div className="relative">
            <select className={`${control} appearance-none pr-8 [color-scheme:dark] [&>option]:bg-surface`} {...bind("budget")}>
              <option value="">Select a budget range</option>
              {budgetOptions.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" size={18} className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-mute" />
          </div>
        </Field>
      </div>

      <div className="md:col-span-2">
        <Field name="message" label="Project description" error={errors.message}>
          <textarea
            rows={5}
            maxLength={MESSAGE_MAX}
            placeholder="Tell us what you want to build, who it is for and any deadlines."
            className={`${control} resize-none`}
            {...bind("message")}
          />
          <p className="mt-2 text-right text-xs text-mute">
            {values.message.length}/{MESSAGE_MAX}
          </p>
        </Field>
      </div>

      {/* Honeypot: hidden from people, tempting to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this field empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={handleChange} />
        </label>
      </div>

      <div className="md:col-span-2">
        {status === "error" && (
          <p role="alert" className="mb-6 border border-[#ff6b6b]/50 bg-[#ff6b6b]/10 p-4 text-sm text-[#ff9b9b]">
            {serverError}
          </p>
        )}
        <Button type="submit" disabled={sending} icon={!sending}>
          {sending ? (
            <>
              <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" />
              Sending
            </>
          ) : (
            "Send enquiry"
          )}
        </Button>
      </div>
    </form>
  );
}