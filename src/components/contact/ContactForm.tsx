"use client";

import { FormEvent, useState } from "react";
import { SITE_OPERATOR } from "@/lib/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");
  const [copied, setCopied] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus("error");
      return;
    }

    const subject = encodeURIComponent(`[RateSorted] ${topic}: ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${topic}\n\n${message.trim()}`
    );
    window.location.href = `${SITE_OPERATOR.mailto}?subject=${subject}&body=${body}`;
    setStatus("sent");
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_OPERATOR.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <form
        onSubmit={onSubmit}
        className="contact-form space-y-4 border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
        noValidate
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
              Name
            </span>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="field-input w-full border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-[var(--ink)] outline-none"
              placeholder="Your name"
              autoComplete="name"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
              Email
            </span>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field-input w-full border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-[var(--ink)] outline-none"
              placeholder="you@example.com"
              autoComplete="email"
            />
          </label>
        </div>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
            Topic
          </span>
          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="field-input w-full border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-[var(--ink)] outline-none"
          >
            <option>General</option>
            <option>Correction</option>
            <option>Tool idea</option>
            <option>Partnership</option>
            <option>Privacy request</option>
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
            Message
          </span>
          <textarea
            required
            rows={6}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="field-input w-full resize-y border border-[var(--border)] bg-[var(--background)] px-3 py-2.5 text-[var(--ink)] outline-none"
            placeholder="What should we know?"
          />
        </label>

        {status === "error" ? (
          <p className="text-sm text-[var(--danger)]" role="alert">
            Please fill in name, email and message.
          </p>
        ) : null}
        {status === "sent" ? (
          <p className="animate-rise text-sm text-[var(--accent)]" role="status">
            Opening your email app with the message filled in…
          </p>
        ) : null}

        <button
          type="submit"
          className="btn-primary bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white"
        >
          Send via email
        </button>
        <p className="text-xs text-[var(--muted)]">
          Opens your mail app addressed to {SITE_OPERATOR.email}. Nothing is
          stored on this server.
        </p>
      </form>

      <aside className="space-y-4">
        <div className="info-pop border border-[var(--border)] bg-[var(--surface)] p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent)]">
            Direct email
          </p>
          <a
            href={SITE_OPERATOR.mailto}
            className="mt-2 block break-all font-mono text-base text-[var(--ink)] hover:text-[var(--accent)]"
          >
            {SITE_OPERATOR.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="mt-3 border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--ink-soft)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            {copied ? "Copied" : "Copy address"}
          </button>
        </div>
        <div className="info-pop info-pop-delay border border-[var(--border)] bg-[var(--ink)] p-5 text-[var(--surface)]">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--accent-hot)]">
            Response
          </p>
          <p className="mt-2 text-sm leading-relaxed text-white/75">
            Operated by {SITE_OPERATOR.tradingName}. For calculator corrections,
            include the tool URL and the inputs you used.
          </p>
        </div>
      </aside>
    </div>
  );
}
