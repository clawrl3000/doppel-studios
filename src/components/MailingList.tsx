"use client";

import { useState } from "react";
import AnimatedSection from "./AnimatedSection";

export default function MailingList() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: Connect to newsletter provider (Mailchimp, ConvertKit, etc.)
    setSubmitted(true);
  }

  return (
    <section className="section-padding bg-gradient-to-b from-pond-50/50 to-zen-50">
      <AnimatedSection className="container-narrow text-center">
        <h2 className="text-3xl sm:text-4xl mb-4">Stay in the Loop</h2>
        <p className="text-zen-500 text-lg mb-8 max-w-lg mx-auto">
          Get updates on new features, games, and behind-the-scenes content from Doppel Studios.
        </p>
        {submitted ? (
          <div className="card max-w-md mx-auto text-center">
            <span className="text-3xl mb-3 block">🌸</span>
            <p className="text-pond-700 font-semibold text-lg">Thank you!</p>
            <p className="text-zen-500 mt-1">You&apos;ll hear from us soon.</p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              className="flex-1 px-5 py-3 rounded-full border border-zen-200 bg-white text-zen-700
                         placeholder:text-zen-400 focus:outline-none focus:ring-2 focus:ring-pond-400
                         focus:border-transparent transition-shadow"
            />
            <button type="submit" className="btn-primary whitespace-nowrap">
              Subscribe
            </button>
          </form>
        )}
      </AnimatedSection>
    </section>
  );
}
