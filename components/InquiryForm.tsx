"use client";

import { FormEvent, useState } from "react";

export function InquiryForm() {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const name = String(new FormData(form).get("name") || "there");
    const hidden = (key: string, value: string) => {
      let input = form.querySelector<HTMLInputElement>(`input[name="${key}"]`);
      if (!input) { input = document.createElement("input"); input.type = "hidden"; input.name = key; form.appendChild(input); }
      input.value = value;
    };
    hidden("_subject", "We received your Swayambhu Academy career call request");
    hidden("_autoresponse", `Hi ${name.split(" ")[0]},\n\nThank you for contacting Swayambhu Academy. We got your response and will connect with you shortly, usually within one working day.\n\nRegards,\nSwayambhu Academy\ninfo@swayambhuacademy.com`);
    hidden("_template", "table");
    form.action = "https://formsubmit.co/info@swayambhuacademy.com";
    form.method = "POST";
    form.target = "formsubmit-frame";
    HTMLFormElement.prototype.submit.call(form);
    setSent(true);
  }

  return <form className="inquiry-form" onSubmit={submit}>
    <label>Full name<input required name="name" placeholder="Your name" /></label>
    <label>Email address<input required name="email" type="email" placeholder="you@example.com" /></label>
    <label>What are you working toward?<textarea required name="goal" placeholder="Tell us about the role or skill you want to pursue." rows={4} /></label>
    <button className="button" type="submit">Request a career call</button>
    {sent && <p className="form-success" role="status">Thanks — your request was sent to the Swayambhu team.</p>}
    <iframe aria-hidden="true" name="formsubmit-frame" style={{ display: "none" }} title="Form submission" />
  </form>;
}
