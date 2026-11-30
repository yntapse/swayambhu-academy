"use client";

import { FormEvent, useState } from "react";

export function InquiryForm() {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setSent(true); }
  return <form className="inquiry-form" onSubmit={submit}>
    <label>Full name<input required name="name" placeholder="Your name" /></label>
    <label>Email address<input required name="email" type="email" placeholder="you@example.com" /></label>
    <label>What are you working toward?<textarea required name="goal" placeholder="Tell us about the role or skill you want to pursue." rows={4} /></label>
    <button className="button" type="submit">Request a career call</button>
    {sent && <p className="form-success" role="status">Thanks — your request is ready for the Swayambhu team.</p>}
  </form>;
}
