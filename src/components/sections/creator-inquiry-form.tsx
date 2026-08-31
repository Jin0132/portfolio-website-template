"use client";

import { useActionState } from "react";

import { submitCreatorInquiry, type InquiryState } from "@/app/consult/actions";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

const initialState: InquiryState = { status: "idle" };

export function CreatorInquiryForm() {
  const { creator } = site;
  const [state, formAction, pending] = useActionState(
    submitCreatorInquiry,
    initialState,
  );

  if (state.status === "success") {
    return (
      <p className="text-sm leading-7 text-foreground/85">
        送信を受け付けました。内容を確認のうえ、折り返しご連絡します。
      </p>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      <label className="sr-only">
        会社名
        <input
          name="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </label>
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
      {state.status === "error" ? (
        <p className="text-sm text-destructive">{state.message}</p>
      ) : null}
      <Button
        type="submit"
        size="lg"
        disabled={pending}
        className="h-11 rounded-none bg-ink px-6 tracking-widest text-footer-foreground hover:bg-ink/85"
      >
        {pending ? "送信中…" : creator.formSubmit}
      </Button>
    </form>
  );
}
