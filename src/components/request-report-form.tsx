"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { Mail, Send } from "lucide-react";

const recipientEmail = "nagul4191@gmail.com";

const initialForm = {
  ownerName: "",
  businessName: "",
  businessType: "",
  cityState: "",
  businessLink: "",
  mainChallenge: "",
  contactEmail: "",
  contactPhone: "",
  packageName: "Growth Audit - $130",
};

export function RequestReportForm() {
  const [form, setForm] = useState(initialForm);

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = `OpportunityAtlas pilot audit request - ${form.businessName || "New business"}`;
    const body = [
      "New Business Opportunity Audit pilot request",
      "",
      `Selected package: ${form.packageName}`,
      `Business owner name: ${form.ownerName}`,
      `Business name: ${form.businessName}`,
      `Business type: ${form.businessType}`,
      `City/state: ${form.cityState}`,
      `Website or Google Business Profile link: ${form.businessLink}`,
      `Main challenge: ${form.mainChallenge}`,
      `Preferred contact email: ${form.contactEmail}`,
      `Preferred contact phone: ${form.contactPhone}`,
      "",
      "Note: This request was generated from the OpportunityAtlas website form. Current version is demo project / pilot interest only.",
    ].join("\n");

    window.location.href = `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[8px] bg-white p-5 text-[#101614]">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold">Request your pilot audit</h3>
          <p className="mt-2 text-sm leading-6 text-[#66736e]">
            Your request opens as an email draft to Nagul. This version does not save form
            details in a database or collect payment on the website.
          </p>
        </div>
        <Mail className="h-5 w-5 flex-none text-[#147d6f]" aria-hidden="true" />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <Field
          label="Business owner name"
          value={form.ownerName}
          onChange={(value) => updateField("ownerName", value)}
          required
        />
        <Field
          label="Business name"
          value={form.businessName}
          onChange={(value) => updateField("businessName", value)}
          required
        />
        <Field
          label="Business type"
          value={form.businessType}
          onChange={(value) => updateField("businessType", value)}
          placeholder="Restaurant, clinic, contractor"
          required
        />
        <Field
          label="City/state"
          value={form.cityState}
          onChange={(value) => updateField("cityState", value)}
          placeholder="Jersey City, NJ"
          required
        />
        <Field
          label="Website or Google profile"
          value={form.businessLink}
          onChange={(value) => updateField("businessLink", value)}
          placeholder="https://..."
        />
        <Field
          label="Preferred contact email"
          value={form.contactEmail}
          onChange={(value) => updateField("contactEmail", value)}
          type="email"
          required
        />
        <Field
          label="Preferred contact phone"
          value={form.contactPhone}
          onChange={(value) => updateField("contactPhone", value)}
          type="tel"
        />
        <label className="text-sm font-medium text-[#25302c]">
          Report package
          <select
            value={form.packageName}
            onChange={(event) => updateField("packageName", event.target.value)}
            className="mt-2 h-11 w-full rounded-[8px] border border-[#cbd5cf] bg-white px-3 text-sm text-[#101614] outline-none transition focus:border-[#147d6f] focus:ring-2 focus:ring-[#147d6f]/15"
          >
            <option>Opportunity Snapshot - $79</option>
            <option>Growth Audit - $130</option>
            <option>Market Desk Report - $380</option>
          </select>
        </label>
      </div>

      <label className="mt-3 block text-sm font-medium text-[#25302c]">
        Main challenge
        <textarea
          value={form.mainChallenge}
          onChange={(event) => updateField("mainChallenge", event.target.value)}
          rows={4}
          required
          placeholder="Tell me where the business is struggling: fewer calls, weak Google profile, low reviews, old website, slow growth..."
          className="mt-2 w-full resize-none rounded-[8px] border border-[#cbd5cf] bg-white px-3 py-3 text-sm text-[#101614] outline-none transition placeholder:text-[#8a9691] focus:border-[#147d6f] focus:ring-2 focus:ring-[#147d6f]/15"
        />
      </label>

      <button
        type="submit"
        className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-[8px] bg-[#101614] px-5 text-sm font-semibold text-white transition hover:bg-[#25302c]"
      >
        Create audit request email
        <Send size={16} aria-hidden="true" />
      </button>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="text-sm font-medium text-[#25302c]">
      {label}
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        type={type}
        required={required}
        className="mt-2 h-11 w-full rounded-[8px] border border-[#cbd5cf] bg-white px-3 text-sm text-[#101614] outline-none transition placeholder:text-[#8a9691] focus:border-[#147d6f] focus:ring-2 focus:ring-[#147d6f]/15"
      />
    </label>
  );
}
