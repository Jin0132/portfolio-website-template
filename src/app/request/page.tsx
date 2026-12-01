import type { Metadata } from "next";
import Link from "next/link";

import { CreatorInquiryForm } from "@/components/sections/creator-inquiry-form";

const requests = {
  artist: {
    heading: "アーティスト用を依頼する",
    subject: "アーティスト用サイト制作",
  },
  company: {
    heading: "会社用を依頼する",
    subject: "会社用サイト制作",
  },
  event: {
    heading: "イベント用を依頼する",
    subject: "イベント用サイト制作",
  },
} as const;

type RequestType = keyof typeof requests;

function requestType(value: string | string[] | undefined): RequestType {
  const type = Array.isArray(value) ? value[0] : value;
  if (type === "company" || type === "event" || type === "artist") return type;
  return "artist";
}

export const metadata: Metadata = {
  title: "制作を依頼する",
  description: "選んだ種類の見本で、制作の依頼を送ります。",
};

export default async function RequestPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string | string[] }>;
}) {
  const params = await searchParams;
  const request = requests[requestType(params.type)];

  return (
    <section className="relative flex flex-1 flex-col bg-brand py-16 text-brand-foreground sm:py-24">
      <Link
        href="/"
        className="absolute top-4 left-4 text-sm tracking-widest underline-offset-4 hover:underline sm:top-6 sm:left-6"
      >
        種類を選択に戻る
      </Link>
      <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
        <p className="text-xs tracking-[0.38em] uppercase">Request</p>
        <h1 className="mt-3 font-heading text-4xl tracking-[0.08em]">{request.heading}</h1>
        <div className="mt-10 border border-border bg-card p-6 text-foreground sm:p-8">
          <CreatorInquiryForm subject={request.subject} />
        </div>
      </div>
    </section>
  );
}
