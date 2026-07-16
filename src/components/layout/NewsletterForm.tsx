"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false);

  if (subscribed) {
    return (
      <p className="mt-6 flex items-center justify-center gap-2 text-sm text-white/90">
        <CheckCircle2 className="h-4 w-4 text-secondary" />
        You&apos;re subscribed — thank you!
      </p>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSubscribed(true);
      }}
      className="mt-6 flex flex-col gap-3 sm:flex-row"
    >
      <input
        type="email"
        required
        placeholder="Enter your email address"
        aria-label="Email address"
        className="field flex-1 border-0 bg-white text-foreground placeholder:text-text-muted"
      />
      <button type="submit" className="btn btn-primary shrink-0">
        Subscribe
      </button>
    </form>
  );
}
