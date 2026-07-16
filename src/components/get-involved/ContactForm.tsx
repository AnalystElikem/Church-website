"use client";

import { useState } from "react";
import FormSuccess from "./FormSuccess";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <FormSuccess
        title="Message sent — thank you!"
        message="We've received your message and a member of our team will get back to you soon."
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
      <input
        type="text"
        required
        minLength={2}
        placeholder="Full name *"
        className="field"
        aria-label="Full name"
      />
      <input
        type="email"
        required
        placeholder="Email address *"
        className="field"
        aria-label="Email address"
      />
      <input
        type="tel"
        placeholder="Phone number"
        className="field"
        aria-label="Phone number"
      />
      <input
        type="text"
        required
        placeholder="Subject *"
        className="field"
        aria-label="Subject"
      />
      <textarea
        rows={5}
        required
        minLength={10}
        placeholder="Your message *"
        className="field sm:col-span-2"
        aria-label="Your message"
      />
      <button type="submit" className="btn btn-primary w-fit sm:col-span-2">
        Send Message
      </button>
    </form>
  );
}
