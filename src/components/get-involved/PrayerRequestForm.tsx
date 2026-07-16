"use client";

import { useState } from "react";
import FormSuccess from "./FormSuccess";

const categories = [
  "Healing",
  "Family",
  "Salvation",
  "Work / Education",
  "Guidance",
  "Thanksgiving",
  "Other",
];

export default function PrayerRequestForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <FormSuccess
        title="Your request has been received"
        message="Thank you for trusting us with your prayer. Our team will stand with you in prayer."
        onReset={() => setSubmitted(false)}
      />
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
      className="grid gap-4 bg-white p-6 shadow-sm sm:grid-cols-2 md:p-8"
    >
      <div className="sm:col-span-2">
        <h2 className="text-xl font-bold uppercase text-foreground">
          Share your request
        </h2>
        <p className="mt-2 text-sm text-text-muted">
          Fields marked optional may be left blank.
        </p>
      </div>
      <input
        type="text"
        placeholder="Your name (optional)"
        className="field"
        aria-label="Your name"
      />
      <input
        type="email"
        placeholder="Email address (optional)"
        className="field"
        aria-label="Email address"
      />
      <select
        required
        className="field sm:col-span-2"
        aria-label="Prayer category"
        defaultValue=""
      >
        <option value="" disabled>
          Prayer category *
        </option>
        {categories.map((c) => (
          <option key={c}>{c}</option>
        ))}
      </select>
      <textarea
        rows={7}
        required
        minLength={5}
        placeholder="Share your prayer request *"
        className="field sm:col-span-2"
        aria-label="Prayer request"
      />
      <label className="flex items-center gap-2 text-sm text-text-muted sm:col-span-2">
        <input type="checkbox" className="accent-primary" />
        Keep this request confidential
      </label>
      <label className="flex items-center gap-2 text-sm text-text-muted sm:col-span-2">
        <input type="checkbox" className="accent-primary" />
        I would like a pastoral team member to contact me
      </label>
      <button type="submit" className="btn btn-primary w-fit sm:col-span-2">
        Submit Prayer Request
      </button>
    </form>
  );
}
