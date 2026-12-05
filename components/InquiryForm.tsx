"use client";

import { FormEvent, useState } from "react";

export function InquiryForm() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setError(false);
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("https://formsubmit.co/ajax/info@swayambhuacademy.com", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          ...data,
          _subject: "New career call request — Swayambhu Academy",
          _captcha: "false",
        }),
      });
      if (!response.ok) throw new Error("Submission failed");
      form.reset();
      setSent(true);
    } catch {
      setError(true);
    } finally {
      setSending(false);
    }
  }

  return <form className="inquiry-form" onSubmit={submit}>
    <label>Full name<input required name="name" placeholder="Your name" /></label>
    <label>Email address<input required name="email" type="email" placeholder="you@example.com" /></label>
    <label>What are you working toward?<textarea required name="goal" placeholder="Tell us about the role or skill you want to pursue." rows={4} /></label>
    <button className="button" type="submit" disabled={sending}>{sending ? "Sending…" : "Request a career call"}</button>
    {sent && <p className="form-success" role="status">Thanks — your request was sent to the Swayambhu team.</p>}
    {error && <p className="form-error" role="alert">We couldn’t send that just now. Please email info@swayambhuacademy.com or WhatsApp us.</p>}
  </form>;
}
