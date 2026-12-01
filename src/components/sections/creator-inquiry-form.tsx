"use client";

import { useState, type FormEvent } from "react";

import { site } from "@/data/site";

const INBOX = "otone.lab@gmail.com";

export function CreatorInquiryForm({
  subject = "公式サイト制作についての問い合わせ",
}: {
  subject?: string;
}) {
  const { creator } = site;
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const replyTo = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    if (!name || !replyTo || !message) {
      setStatus("error");
      setError("未入力の項目があります。");
      return;
    }

    setPending(true);
    setError("");

    try {
      const response = await fetch(
        `https://formsubmit.co/ajax/${encodeURIComponent(INBOX)}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email: replyTo,
            message,
            _subject: subject,
            _captcha: "false",
            _template: "box",
          }),
        },
      );
      const result = (await response.json()) as { success?: boolean | string };

      if (result.success === true || result.success === "true") {
        setStatus("success");
        return;
      }

      setStatus("error");
      setError("送信に失敗しました。時間をおいて再度お試しください。");
    } catch {
      setStatus("error");
      setError("送信に失敗しました。時間をおいて再度お試しください。");
    } finally {
      setPending(false);
    }
  }

  if (status === "success") {
    return (
      <p className="text-sm leading-7 text-foreground/85">
        送信を受け付けました。内容を確認のうえ、折り返しご連絡します。
      </p>
    );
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
          maxLength={200}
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
          maxLength={5000}
          className="w-full resize-y rounded-none border border-border bg-background px-3 py-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40"
        />
      </label>
      {status === "error" ? (
        <p className="text-sm text-destructive">{error}</p>
      ) : null}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-11 shrink-0 items-center justify-center rounded-none bg-ink px-6 text-sm font-medium tracking-widest text-footer-foreground transition-all hover:bg-ink/85 disabled:pointer-events-none disabled:opacity-50"
      >
        {pending ? "送信中…" : creator.formSubmit}
      </button>
    </form>
  );
}
