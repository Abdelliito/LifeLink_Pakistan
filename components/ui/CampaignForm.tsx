"use client";

import { useState, FormEvent } from "react";
import { BloodDropIcon } from "@/components/ui/BloodDropIcon";
import { NetworkViz } from "@/components/ui/NetworkViz";
import { validateCampaignForm, isValid, type FieldErrors } from "@/lib/validations";

const INTENT_OPTIONS = [
  { value: "yes", label: "Yes — I want to donate blood." },
  { value: "maybe", label: "Maybe — I want to learn more first." },
  { value: "awareness", label: "I want to support awareness." },
];

export function CampaignForm() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    city: "",
    intent: "",
    message: "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "submitted" | "error">("idle");
  const [serverError, setServerError] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const fieldErrors = validateCampaignForm(formState);
    setErrors(fieldErrors);
    if (!isValid(fieldErrors)) return;

    setStatus("submitting");
    setServerError("");
    try {
      const res = await fetch("/api/campaign", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setServerError(data.message ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("submitted");
    } catch {
      setServerError("Could not reach the server. Please check your connection and try again.");
      setStatus("error");
    }
  };

  if (status === "submitted") {
    return (
      <div className="text-center py-20">
        <div className="flex justify-center mb-10">
          <div className="animate-glow animate-float">
            <BloodDropIcon size={60} glow className="drop-shadow-[0_0_40px_rgba(178,24,24,0.7)]" />
          </div>
        </div>
        <h2
          className="font-display text-4xl md:text-5xl font-bold text-cream-50 mb-6 italic"
          style={{ letterSpacing: "-0.02em" }}
        >
          &ldquo;Thank you for becoming
          <br />
          part of the story.&rdquo;
        </h2>
        <p className="font-body text-base text-cream-500 leading-relaxed max-w-md mx-auto">
          Awareness begins with one person. Change begins when more people choose to care.
        </p>
        <div className="mt-12 flex justify-center opacity-60 h-40 w-40 mx-auto">
          <NetworkViz nodes={16} />
        </div>
      </div>
    );
  }

  return (
    <>
      <p className="text-xs tracking-[0.3em] uppercase text-crimson-400 mb-4 font-body">Take Part</p>
      <h2
        className="font-display text-3xl md:text-5xl font-bold text-cream-50 mb-4 italic"
        style={{ letterSpacing: "-0.02em" }}
      >
        I Stand With
        <br />
        LifeLink.
      </h2>
      <p className="font-body text-sm text-cream-500 mb-12 leading-relaxed">
        Add your voice to the campaign. Your pledge helps us grow the awareness network and reach more people across
        Pakistan.
      </p>

      <form onSubmit={handleSubmit} className="space-y-6" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs tracking-[0.2em] uppercase text-cream-600 mb-2 font-body" htmlFor="name">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              required
              value={formState.name}
              onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
              className="w-full bg-ink-800/60 border border-cream-600/20 rounded-sm px-4 py-3 text-cream-100 text-sm font-body placeholder-cream-600/50 transition-all"
              placeholder="Your full name"
            />
            {errors.name && (
              <p id="name-error" role="alert" className="mt-1.5 text-xs text-crimson-300 font-body">
                {errors.name}
              </p>
            )}
          </div>
          <div>
            <label className="block text-xs tracking-[0.2em] uppercase text-cream-600 mb-2 font-body" htmlFor="email">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              required
              value={formState.email}
              onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="w-full bg-ink-800/60 border border-cream-600/20 rounded-sm px-4 py-3 text-cream-100 text-sm font-body placeholder-cream-600/50 transition-all"
              placeholder="your@email.com"
            />
            {errors.email && (
              <p id="email-error" role="alert" className="mt-1.5 text-xs text-crimson-300 font-body">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-xs tracking-[0.2em] uppercase text-cream-600 mb-2 font-body" htmlFor="city">
            City
          </label>
          <input
            id="city"
            type="text"
            value={formState.city}
            onChange={(e) => setFormState((s) => ({ ...s, city: e.target.value }))}
            className="w-full bg-ink-800/60 border border-cream-600/20 rounded-sm px-4 py-3 text-cream-100 text-sm font-body placeholder-cream-600/50 transition-all"
            placeholder="Karachi, Lahore, Islamabad…"
          />
        </div>

        <fieldset>
          <legend className="text-xs tracking-[0.2em] uppercase text-cream-600 mb-3 font-body">
            Would you consider becoming a future blood donor?
          </legend>
          <div className="space-y-3">
            {INTENT_OPTIONS.map((opt) => (
              <label key={opt.value} className="flex items-center gap-3 cursor-pointer group">
                <input
                  type="radio"
                  name="intent"
                  value={opt.value}
                  checked={formState.intent === opt.value}
                  onChange={() => setFormState((s) => ({ ...s, intent: opt.value }))}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`w-4 h-4 rounded-full border flex-shrink-0 flex items-center justify-center transition-all ${
                    formState.intent === opt.value ? "border-crimson-400 bg-crimson-500/20" : "border-cream-600/40"
                  }`}
                >
                  {formState.intent === opt.value && <span className="w-2 h-2 rounded-full bg-crimson-400" />}
                </span>
                <span
                  className={`font-body text-sm transition-colors ${
                    formState.intent === opt.value ? "text-cream-100" : "text-cream-500 group-hover:text-cream-300"
                  }`}
                >
                  {opt.label}
                </span>
              </label>
            ))}
          </div>
          {errors.intent && (
            <p role="alert" className="mt-2 text-xs text-crimson-300 font-body">
              {errors.intent}
            </p>
          )}
        </fieldset>

        <div>
          <label className="block text-xs tracking-[0.2em] uppercase text-cream-600 mb-2 font-body" htmlFor="message">
            Your Message <span className="normal-case">(optional)</span>
          </label>
          <textarea
            id="message"
            rows={4}
            value={formState.message}
            onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
            className="w-full bg-ink-800/60 border border-cream-600/20 rounded-sm px-4 py-3 text-cream-100 text-sm font-body placeholder-cream-600/50 transition-all resize-none"
            placeholder="Why does this cause matter to you?"
          />
        </div>

        {status === "error" && (
          <p role="alert" className="text-sm text-crimson-300 font-body">
            {serverError}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full animate-glow py-4 bg-crimson-500 hover:bg-crimson-400 disabled:opacity-60 disabled:cursor-not-allowed text-cream-50 text-sm tracking-[0.2em] uppercase transition-all duration-300 rounded-sm font-body font-medium mt-4"
        >
          {status === "submitting" ? "Submitting…" : "I Stand With LifeLink"}
        </button>
      </form>
    </>
  );
}
