"use client";

import { useState } from "react";
import BranchSelect from "./BranchSelect";
import FormSuccess from "./FormSuccess";

export default function PlanVisitForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <FormSuccess
        title="Thank you!"
        message="We've received your visit plan. A local host will reach out to welcome you and help you settle in."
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
      className="grid h-fit gap-4 bg-white p-6 shadow-sm sm:grid-cols-2 md:p-8"
    >
      <input
        type="text"
        required
        minLength={2}
        className="field"
        placeholder="Full name *"
        aria-label="Full name"
      />
      <input
        type="tel"
        required
        className="field"
        placeholder="Phone number *"
        aria-label="Phone number"
      />
      <BranchSelect required className="field" />
      <input type="date" className="field" aria-label="Visit date" />
      <textarea
        rows={4}
        className="field sm:col-span-2"
        placeholder="Children attending, accessibility needs, or questions (optional)"
        aria-label="Additional visit details"
      />
      <button type="submit" className="btn btn-primary w-fit sm:col-span-2">
        Plan My Visit
      </button>
    </form>
  );
}
