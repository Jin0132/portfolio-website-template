"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

function buildMailto(name: string, replyTo: string, message: string) {
  const { email, mailSubject } = site.creator;
  const body = [
    `お名前: ${name}`,
    `返信先: ${replyTo}`,
    "",
    message,
  ].join("\n");

  return `mailto:${email}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(body)}`;
}

export function CreatorInquiryForm() {
  const { creator } = site;
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const replyTo = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !replyTo || !message) {
      setError("未入力の項目があります。");
      return;
    }

    setError("");
    window.location.href = buildMailto(name, replyTo, message);
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <label className="block space-y-2 text-sm">
        <span className="tracking-wide text-foreground">{creator.formName}</span>
        <input
          name="name"
          type="text"
          autoComplete="name"
          required
          className="h-11 w-full rounded-none border border-border bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
        />
      </label>
      <label className="block space-y-2 text-sm">
        <span className="tracking-wide text-foreground">{creator.formEmail}</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          className="h-11 w-full rounded-none border border-border bg-background px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
        />
      </label>
      <label className="block space-y-2 text-sm">
        <span className="tracking-wide text-foreground">{creator.formMessage}</span>
        <textarea
          name="message"
          required
          rows={7}
          className="w-full resize-y rounded-none border border-border bg-background px-3 py-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
        />
      </label>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      <p className="text-xs leading-6 text-muted-foreground">
        送信するとメールアプリが開き、内容が {creator.email} 宛の下書きになります。
      </p>
      <Button
        type="submit"
        size="lg"
        className="h-11 rounded-none bg-ink px-6 tracking-widest text-footer-foreground hover:bg-ink/85"
      >
        {creator.formSubmit}
      </Button>
    </form>
  );
}
