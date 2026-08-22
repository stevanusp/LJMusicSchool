"use client";

import { useState } from "react";
import { WhatsAppIcon } from "./icons";

export default function ContactForm({
  labels,
  whatsappHref,
  subjectPlaceholder,
}: {
  labels: {
    name: string;
    email: string;
    subject: string;
    message: string;
    submit: string;
    hint: string;
  };
  whatsappHref: string;
  subjectPlaceholder: string;
}) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `${subjectPlaceholder}\n\n${message}${
      name ? `\n\n— ${name}` : ""
    }`;
    const url = `${whatsappHref}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const inputCls =
    "w-full rounded-2xl border border-line bg-paper px-5 py-3.5 text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-terra";

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-line bg-white p-7 sm:p-9">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-name" className="mb-2 block text-sm font-bold">
            {labels.name}
          </label>
          <input
            id="cf-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="cf-subject" className="mb-2 block text-sm font-bold">
            {labels.subject}
          </label>
          <input
            id="cf-subject"
            type="text"
            placeholder={subjectPlaceholder}
            className={inputCls}
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="cf-message" className="mb-2 block text-sm font-bold">
          {labels.message}
        </label>
        <textarea
          id="cf-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputCls} resize-none`}
        />
      </div>

      <button
        type="submit"
        className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-terra px-7 py-4 text-sm font-bold text-paper transition-all duration-300 hover:-translate-y-0.5 hover:bg-terra-deep"
      >
        <WhatsAppIcon className="size-5" />
        {labels.submit}
      </button>
      <p className="mt-3 text-xs text-muted">{labels.hint}</p>
    </form>
  );
}