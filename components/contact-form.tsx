"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { services } from "@/data/services";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "");

    if (!email.includes("@")) {
      setStatus("error");
      return;
    }

    setStatus("success");
    form.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="premium-border rounded-3xl p-6 md:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Full Name" name="name" required />
        <Field label="Email" name="email" type="email" required />
        <Field label="Phone" name="phone" type="tel" required />
        <Field label="Company / Brand" name="company" />
        <label className="md:col-span-2">
          <span className="mb-2 block text-sm font-medium text-slate-200">Service Interested In</span>
          <select
            name="service"
            className="h-12 w-full rounded-2xl border border-slate-700 bg-slate-950/60 px-4 text-slate-100 outline-none transition focus:border-cyan"
          >
            <option value="">Select a service</option>
            {services.map((service) => (
              <option key={service.slug}>{service.title}</option>
            ))}
          </select>
        </label>
        <label className="md:col-span-2">
          <span className="mb-2 block text-sm font-medium text-slate-200">Project Details / Message</span>
          <textarea
            name="message"
            rows={6}
            required
            className="w-full rounded-2xl border border-slate-700 bg-slate-950/60 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan"
            placeholder="Tell me what you are building, improving, or trying to grow."
          />
        </label>
      </div>
      <button
        type="submit"
        className="mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet to-cyan px-6 py-3 text-sm font-semibold text-white shadow-glow transition hover:shadow-violet focus:outline-none focus:ring-2 focus:ring-cyan focus:ring-offset-2 focus:ring-offset-ink"
      >
        <Send className="h-4 w-4" /> Send Message
      </button>
      <p className="mt-4 text-sm text-slate-400">I’ll get back to you as soon as possible.</p>
      {status === "success" ? <p className="mt-4 rounded-2xl bg-cyan/10 p-4 text-sm text-cyan">Thank you. Your message has been captured for follow-up.</p> : null}
      {status === "error" ? <p className="mt-4 rounded-2xl bg-red-500/10 p-4 text-sm text-red-200">Please enter a valid email address.</p> : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label>
      <span className="mb-2 block text-sm font-medium text-slate-200">{label}</span>
      <input
        name={name}
        type={type}
        required={required}
        className="h-12 w-full rounded-2xl border border-slate-700 bg-slate-950/60 px-4 text-slate-100 outline-none transition focus:border-cyan"
      />
    </label>
  );
}
