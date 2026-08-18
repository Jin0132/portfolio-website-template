import { Mail } from "lucide-react";

import { Button } from "@/components/ui/button";

const contact = {
  message:
    "出演依頼、共演のご相談、レッスンに関するお問い合わせは、下記よりご連絡ください。通常、数日以内にご返信いたします。",
  email: "contact@example.com",
  formUrl: "https://forms.gle/example",
  formCta: "フォームを開く",
  emailCta: "メールで連絡する",
};

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <p className="text-xs tracking-[0.38em] text-brand-strong uppercase">Contact</p>
        <h2 className="mt-3 font-heading text-4xl tracking-[0.08em]">お問い合わせ</h2>
        <p className="mt-6 max-w-xl text-sm leading-8 text-muted-foreground">
          {contact.message}
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          {contact.formUrl ? (
            <Button
              nativeButton={false}
              size="lg"
              className="h-11 rounded-none bg-ink px-6 tracking-widest text-footer-foreground hover:bg-ink/85"
              render={
                <a href={contact.formUrl} target="_blank" rel="noopener noreferrer" />
              }
            >
              {contact.formCta}
            </Button>
          ) : null}
          {contact.email ? (
            <Button
              nativeButton={false}
              variant="outline"
              size="lg"
              className="h-11 rounded-none tracking-widest"
              render={<a href={`mailto:${contact.email}`} />}
            >
              <Mail className="size-4" />
              {contact.emailCta}
            </Button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
