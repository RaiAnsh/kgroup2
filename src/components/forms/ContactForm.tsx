"use client";

import { useState, type FormEvent } from "react";
import { useForm } from "@formspree/react";
import { TextField, TextAreaField, SelectField } from "@/components/ui/FormField";
import { ButtonEl } from "@/components/ui/Button";
import { isValidEmail, isValidCanadianPhone, formatPhoneInput } from "@/lib/validators";

const FORMSPREE_FORM_ID = "mykrezww";

type Errors = Partial<
  Record<"name" | "email" | "phone" | "projectType" | "renovationType" | "message", string>
>;

export function ContactForm() {
  const [formState, submitToFormspree] = useForm(FORMSPREE_FORM_ID);
  const [errors, setErrors] = useState<Errors>({});
  const [honeypotTripped, setHoneypotTripped] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    // Honeypot — bots tend to fill every field.
    if (data.get("company")) {
      setHoneypotTripped(true);
      return;
    }

    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const projectType = String(data.get("projectType") ?? "").trim();
    const renovationType = String(data.get("renovationType") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const nextErrors: Errors = {};

    if (!name) nextErrors.name = "Please enter your name.";

    if (!email) {
      nextErrors.email = "Please enter your email address.";
    } else if (!isValidEmail(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!phone) {
      nextErrors.phone = "Please enter a phone number.";
    } else if (!isValidCanadianPhone(phone)) {
      nextErrors.phone = "Please enter a valid Canadian phone number.";
    }

    if (!projectType) nextErrors.projectType = "Please select a project type.";
    if (!renovationType) nextErrors.renovationType = "Please select a renovation type.";
    if (!message) nextErrors.message = "Please add a short message.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      submitToFormspree(e);
    }
  }

  if (honeypotTripped || formState.succeeded) {
    return (
      <div className="border border-brand-line bg-brand-fog p-8">
        <h2 className="text-display-3 text-brand-black">Message received</h2>
        <p className="mt-3 text-sm leading-relaxed text-brand-graphite">
          Thanks for reaching out. K GROUP will follow up as soon as possible.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div
        aria-hidden="true"
        style={{ position: "absolute", left: "-9999px", width: 1, height: 1, overflow: "hidden" }}
      >
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <input type="hidden" name="_subject" value="New contact form message" />

      <TextField label="Name" id="contact-name" name="name" required error={errors.name} />
      <TextField
        label="Email"
        id="contact-email"
        name="email"
        type="email"
        required
        error={errors.email}
      />
      <TextField
        label="Phone Number"
        id="contact-phone"
        name="phone"
        type="tel"
        placeholder="(647) 951-4707"
        required
        error={errors.phone}
        onChange={(e) => {
          e.currentTarget.value = formatPhoneInput(e.currentTarget.value);
        }}
      />
      <SelectField
        label="Project Type"
        id="contact-project-type"
        name="projectType"
        required
        error={errors.projectType}
      >
        <option value="">Select one</option>
        <option value="Residential">Residential</option>
        <option value="Commercial">Commercial</option>
        <option value="Hospitality">Hospitality</option>
      </SelectField>
      <SelectField
        label="Type of Renovation"
        id="contact-renovation-type"
        name="renovationType"
        required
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
      <TextAreaField label="Message" id="contact-message" name="message" required error={errors.message} />

      {formState.errors && formState.errors.getFormErrors().length > 0 ? (
        <p role="alert" className="text-xs text-red-700">
          Something went wrong sending your message. Please try again, or email us directly.
        </p>
      ) : null}

      <ButtonEl
        type="submit"
        variant="primary"
        className="w-full sm:w-auto"
        disabled={formState.submitting}
      >
        {formState.submitting ? "Sending..." : "Send Message"}
      </ButtonEl>
    </form>
  );
}
