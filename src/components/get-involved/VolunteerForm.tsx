"use client";

import { useState } from "react";
import FormSuccess from "./FormSuccess";

export default function VolunteerForm({ areas }: { areas: string[] }) {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <FormSuccess
        title="Thank you for stepping up!"
        message="We've received your interest to serve. A ministry leader will be in touch about next steps."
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
      className="grid h-fit gap-4 bg-white p-6 shadow-sm md:grid-cols-2 md:p-8"
    >
      <input
        type="text"
        required
        minLength={2}
        placeholder="Full name *"
        className="field"
        aria-label="Full name"
      />
      <input
        type="tel"
        required
        placeholder="Phone number *"
        className="field"
        aria-label="Phone number"
      />
      <input
        type="email"
        required
        placeholder="Email address *"
        className="field md:col-span-2"
        aria-label="Email address"
      />
      <select
        required
        className="field md:col-span-2"
        aria-label="Area of interest"
        defaultValue=""
      >
        <option value="" disabled>
          Area of interest *
        </option>
        {areas.map((area) => (
          <option key={area}>{area}</option>
        ))}
      </select>
      <textarea
        rows={4}
        placeholder="Tell us about yourself and your availability"
        className="field md:col-span-2"
        aria-label="About yourself"
      />
      <button type="submit" className="btn btn-primary w-fit md:col-span-2">
        Submit Interest
      </button>
    </form>
  );
}
