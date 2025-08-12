"use client";

import { useState } from "react";
import Container from "@/components/Container";

export default function ContactPage() {
  const [status, setStatus] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setStatus(null);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message"),
      }),
    });
    const json = await res.json();
    if (res.ok) setStatus("Thanks! We'll be in touch shortly.");
    else setStatus(json?.error ?? "Something went wrong.");
  }

  return (
    <main>
      <Container className="py-12">
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900">Contact</h1>
        <p className="mt-3 max-w-3xl text-gray-700">
          Tell us about your needs and we’ll follow up to schedule a consultation.
        </p>

        <form
          action={handleSubmit}
          className="mt-8 max-w-xl space-y-4 rounded-lg border border-black/10 p-6 shadow-sm"
        >
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input
              name="name"
              required
              className="mt-1 w-full rounded-md border border-black/10 px-3 py-2 outline-none ring-[var(--brand-accent)] focus:ring"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Email</label>
            <input
              name="email"
              type="email"
              required
              className="mt-1 w-full rounded-md border border-black/10 px-3 py-2 outline-none ring-[var(--brand-accent)] focus:ring"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Message</label>
            <textarea
              name="message"
              rows={5}
              required
              className="mt-1 w-full rounded-md border border-black/10 px-3 py-2 outline-none ring-[var(--brand-accent)] focus:ring"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center rounded-md bg-[var(--brand-accent)] px-5 py-3 text-white hover:brightness-95"
          >
            Send Message
          </button>
          {status && <p className="text-sm text-gray-700">{status}</p>}
        </form>
      </Container>
    </main>
  );
} 