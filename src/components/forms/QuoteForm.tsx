"use client";

import { useState, type FormEvent } from "react";
import { useForm } from "@formspree/react";
import { TextField, TextAreaField, SelectField } from "@/components/ui/FormField";
import { ButtonEl } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { isValidEmail, isValidCanadianPhone, formatPhoneInput } from "@/lib/validators";

const FORMSPREE_FORM_ID = "mykrezww";

type QuoteRequest = {
  name: string;
  email: string;
  phone: string;
  preferredContact: string;
  projectType: string;
  renovationType: string;
  location: string;
  budget: string;
  startDate: string;
  description: string;
  files: File[];
};

const initialData: QuoteRequest = {
  name: "",
  email: "",
  phone: "",
  preferredContact: "Email",
  projectType: "",
  renovationType: "",
  location: "",
  budget: "",
  startDate: "",
  description: "",
  files: [],
};

const steps = ["Contact", "Project", "Details", "Review"];

type Errors = Partial<Record<keyof QuoteRequest, string>>;

function validateStep(step: number, data: QuoteRequest): Errors {
  const errors: Errors = {};

  if (step === 0) {
    if (!data.name.trim()) errors.name = "Please enter your name.";
    if (!isValidEmail(data.email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (!data.phone.trim()) {
      errors.phone = "Please enter a phone number.";
    } else if (!isValidCanadianPhone(data.phone)) {
      errors.phone = "Please enter a valid Canadian phone number.";
    }
  }

  if (step === 1) {
    if (!data.projectType) errors.projectType = "Please select a project type.";
    if (!data.renovationType) errors.renovationType = "Please select a renovation type.";
    if (!data.location.trim()) errors.location = "Please enter a project location.";
  }

  if (step === 2) {
    if (!data.budget) errors.budget = "Please select an approximate budget.";
    if (!data.startDate) errors.startDate = "Please select a desired start timeframe.";
    if (!data.description.trim()) errors.description = "Please add a short project description.";
  }

  return errors;
}

export function QuoteForm() {
  const [formState, submitToFormspree] = useForm(FORMSPREE_FORM_ID);
  const [step, setStep] = useState(0);
  const [data, setData] = useState<QuoteRequest>(initialData);
  const [errors, setErrors] = useState<Errors>({});
  const [honeypotTripped, setHoneypotTripped] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  function update<K extends keyof QuoteRequest>(key: K, value: QuoteRequest[K]) {
    setData((prev) => ({ ...prev, [key]: value }));
  }

  function goNext() {
    const stepErrors = validateStep(step, data);
    setErrors(stepErrors);
    if (Object.keys(stepErrors).length === 0) {
      setStep((s) => Math.min(s + 1, steps.length - 1));
    }
  }

  function goBack() {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (honeypot) {
      setHoneypotTripped(true);
      return;
    }

    const payload = new FormData();
    payload.append("_subject", `New quote request from ${data.name}`);
    payload.append("name", data.name);
    payload.append("email", data.email);
    payload.append("phone", data.phone);
    payload.append("preferredContact", data.preferredContact);
    payload.append("projectType", data.projectType);
    payload.append("renovationType", data.renovationType);
    payload.append("location", data.location);
    payload.append("budget", data.budget);
    payload.append("startDate", data.startDate);
    payload.append("description", data.description);
    data.files.forEach((file) => payload.append("photos", file));

    await submitToFormspree(payload);
  }

  if (honeypotTripped || formState.succeeded) {
    return (
      <div className="border border-brand-line bg-brand-fog p-10 text-center">
        <h2 className="text-display-2 text-brand-black">Request received</h2>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-brand-graphite">
          Thanks, {data.name.split(" ")[0] || "there"}. This is a request for a consultation and
          estimate, not a final price. K GROUP will follow up by {data.preferredContact.toLowerCase()}{" "}
          to discuss your project in more detail.
        </p>
      </div>
    );
  }

  return (
    <div>
      <ol className="mb-12 flex items-center gap-2 sm:gap-4" aria-label="Quote form progress">
        {steps.map((label, i) => (
          <li key={label} className="flex flex-1 items-center gap-2 sm:gap-4">
            <div className="flex items-center gap-2">
              <span
                aria-current={i === step ? "step" : undefined}
                className={cn(
                  "flex h-8 w-8 shrink-0 items-center justify-center text-xs font-medium",
                  i <= step ? "bg-brand-black text-brand-white" : "border border-brand-line text-brand-grey",
                )}
              >
                {i + 1}
              </span>
              <span
                className={cn(
                  "hidden text-sm sm:inline",
                  i === step ? "text-brand-black font-medium" : "text-brand-grey",
                )}
              >
                {label}
              </span>
            </div>
            {i < steps.length - 1 ? (
              <span aria-hidden className="h-px flex-1 bg-brand-line" />
            ) : null}
          </li>
        ))}
      </ol>

      <form onSubmit={handleSubmit} noValidate>
        <div
          aria-hidden="true"
          style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}
        >
          <label htmlFor="quote-company">Company</label>
          <input
            id="quote-company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        {step === 0 ? (
          <div className="space-y-6">
            <TextField
              label="Full Name"
              id="q-name"
              required
              value={data.name}
              onChange={(e) => update("name", e.target.value)}
              error={errors.name}
            />
            <TextField
              label="Email"
              id="q-email"
              type="email"
              required
              value={data.email}
              onChange={(e) => update("email", e.target.value)}
              error={errors.email}
            />
            <TextField
              label="Phone Number"
              id="q-phone"
              type="tel"
              placeholder="(647) 951-4707"
              required
              value={data.phone}
              onChange={(e) => update("phone", formatPhoneInput(e.target.value))}
              error={errors.phone}
            />
            <SelectField
              label="Preferred Contact Method"
              id="q-preferred-contact"
              value={data.preferredContact}
              onChange={(e) => update("preferredContact", e.target.value)}
            >
              <option value="Email">Email</option>
              <option value="Phone">Phone</option>
              <option value="Text">Text</option>
            </SelectField>
          </div>
        ) : null}

        {step === 1 ? (
          <div className="space-y-6">
            <SelectField
              label="Project Type"
              id="q-project-type"
              required
              value={data.projectType}
              onChange={(e) => update("projectType", e.target.value)}
              error={errors.projectType}
            >
              <option value="">Select one</option>
              <option value="Residential">Residential</option>
              <option value="Commercial">Commercial</option>
              <option value="Hospitality">Hospitality</option>
            </SelectField>
            <SelectField
              label="Type of Renovation"
              id="q-renovation-type"
              required
              value={data.renovationType}
              onChange={(e) => update("renovationType", e.target.value)}
              error={errors.renovationType}
            >
              <option value="">Select one</option>
              <option value="Kitchen">Kitchen</option>
              <option value="Bathroom">Bathroom</option>
              <option value="Basement">Basement</option>
              <option value="Full Interior Remodel">Full Interior Remodel</option>
              <option value="Multiple Rooms">Multiple Rooms</option>
              <option value="Other">Other</option>
            </SelectField>
            <TextField
              label="Project Location"
              id="q-location"
              required
              placeholder="City, Province"
              value={data.location}
              onChange={(e) => update("location", e.target.value)}
              error={errors.location}
            />
          </div>
        ) : null}

        {step === 2 ? (
          <div className="space-y-6">
            <SelectField
              label="Approximate Budget"
              id="q-budget"
              required
              value={data.budget}
              onChange={(e) => update("budget", e.target.value)}
              error={errors.budget}
            >
              <option value="">Select a range</option>
              <option value="Under $15,000">Under $15,000</option>
              <option value="$15,000 – $40,000">$15,000 – $40,000</option>
              <option value="$40,000 – $100,000">$40,000 – $100,000</option>
              <option value="$100,000+">$100,000+</option>
              <option value="Not sure yet">Not sure yet</option>
            </SelectField>
            <SelectField
              label="Desired Start Date"
              id="q-start-date"
              required
              value={data.startDate}
              onChange={(e) => update("startDate", e.target.value)}
              error={errors.startDate}
            >
              <option value="">Select a timeframe</option>
              <option value="As soon as possible">As soon as possible</option>
              <option value="Within 1–3 months">Within 1–3 months</option>
              <option value="3–6 months">3–6 months</option>
              <option value="6+ months">6+ months</option>
              <option value="Just exploring options">Just exploring options</option>
            </SelectField>
            <TextAreaField
              label="Project Description"
              id="q-description"
              required
              placeholder="Tell us about the space and what you're hoping to achieve."
              value={data.description}
              onChange={(e) => update("description", e.target.value)}
              error={errors.description}
            />
            <div>
              <label htmlFor="q-files" className="mb-2 block text-sm font-medium text-brand-black">
                Photos or Inspiration Images{" "}
                <span className="font-normal text-brand-grey">(optional)</span>
              </label>
              <input
                id="q-files"
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => update("files", Array.from(e.target.files ?? []))}
                className="w-full border border-brand-line bg-brand-white p-3 text-sm text-brand-graphite file:mr-4 file:border-0 file:bg-brand-black file:px-4 file:py-2 file:text-sm file:font-medium file:text-brand-white"
              />
              {data.files.length > 0 ? (
                <p className="mt-2 text-xs text-brand-grey">
                  {data.files.length} file(s) selected: {data.files.map((f) => f.name).join(", ")}
                </p>
              ) : null}
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div>
            <p className="mb-6 border border-brand-line bg-brand-fog px-5 py-4 text-sm text-brand-graphite">
              This is a request for a consultation and estimate, not a guaranteed final price.
              K GROUP will follow up to confirm project details.
            </p>
            <dl className="grid grid-cols-1 gap-x-8 gap-y-4 border-t border-brand-line pt-6 sm:grid-cols-2">
              {[
                ["Name", data.name],
                ["Email", data.email],
                ["Phone", data.phone],
                ["Preferred Contact", data.preferredContact],
                ["Project Type", data.projectType],
                ["Renovation Type", data.renovationType],
                ["Location", data.location],
                ["Budget", data.budget],
                ["Start Date", data.startDate],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-eyebrow text-brand-grey">{label}</dt>
                  <dd className="mt-1 text-sm text-brand-black">{value || "—"}</dd>
                </div>
              ))}
              <div className="sm:col-span-2">
                <dt className="text-eyebrow text-brand-grey">Description</dt>
                <dd className="mt-1 text-sm text-brand-black">{data.description || "—"}</dd>
              </div>
            </dl>
          </div>
        ) : null}

        {step === steps.length - 1 && formState.errors && formState.errors.getFormErrors().length > 0 ? (
          <p role="alert" className="mt-6 text-xs text-red-700">
            Something went wrong sending your request. Please try again, or reach out directly.
          </p>
        ) : null}

        <div className="mt-10 flex items-center justify-between gap-4">
          {step > 0 ? (
            <ButtonEl type="button" variant="secondary" onClick={goBack}>
              Back
            </ButtonEl>
          ) : (
            <span />
          )}

          {step < steps.length - 1 ? (
            <ButtonEl type="button" variant="primary" onClick={goNext}>
              Continue
            </ButtonEl>
          ) : (
            <ButtonEl type="submit" variant="primary" disabled={formState.submitting}>
              {formState.submitting ? "Sending..." : "Submit Request"}
            </ButtonEl>
          )}
        </div>
      </form>
    </div>
  );
}
