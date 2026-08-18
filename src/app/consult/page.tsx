import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Mail } from "lucide-react";

import { CreatorInquiryForm } from "@/components/sections/creator-inquiry-form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: `${site.creator.pageTitle} | ${site.title}`,
  description: site.creator.pageDescription,
};

export default function ConsultPage() {
  const { creator, faq } = site;

  if (!creator.enabled) {
    notFound();
  }

  return (
    <section className="flex-1 py-16 sm:py-24">
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <p className="text-xs tracking-[0.38em] text-brand-strong uppercase">
          {creator.kicker}
        </p>
        <h1 className="mt-3 font-heading text-4xl tracking-[0.08em]">
          {creator.heading}
        </h1>
        <p className="mt-6 text-sm leading-8 text-muted-foreground">{creator.intro}</p>

        <div className="mt-10 border border-border bg-card p-6 sm:p-8">
          <CreatorInquiryForm />
          <div className="mt-6">
            <Button
              nativeButton={false}
              variant="outline"
              className="rounded-none tracking-widest"
              render={<a href={`mailto:${creator.email}?subject=${encodeURIComponent(creator.mailSubject)}`} />}
            >
              <Mail className="size-4" />
              {creator.emailCta}
            </Button>
          </div>
        </div>

        {faq.length > 0 ? (
          <div className="mt-16">
            <h2 className="font-heading text-2xl tracking-wide">{creator.faqHeading}</h2>
            <Accordion multiple className="mt-6">
              {faq.map((item, index) => (
                <AccordionItem key={item.question} value={`faq-${index}`}>
                  <AccordionTrigger className="py-4 text-left text-sm leading-6">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="pb-4 text-sm leading-7 text-muted-foreground">
                      {item.answer}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        ) : null}

        <p className="mt-16 text-sm text-muted-foreground">
          <Link href="/" className="underline-offset-4 hover:underline">
            {site.name} の公式サイトへ戻る
          </Link>
        </p>
      </div>
    </section>
  );
}
