import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "種類を選択",
  description: "会社用、イベント用、アーティスト用から、見本を選びます。",
};

const kinds = [
  {
    href: "/company",
    kicker: "Company",
    title: "会社用",
    body: "事業、お知らせ、仕事の実績、問い合わせを並べる見本です。",
  },
  {
    href: "/event",
    kicker: "Event",
    title: "イベント用",
    body: "会の名前、日時、時間割、会場、問い合わせを並べる見本です。",
  },
  {
    href: "/artist",
    kicker: "Artist",
    title: "アーティスト用",
    body: "いまの見本サイトが開きます。プロフィール、予定、作品、映像、問い合わせを並べます。",
  },
];

export default function StartPage() {
  return (
    <main className="flex-1">
      <section className="mx-auto w-full max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <h1 className="font-heading text-4xl tracking-[0.08em] sm:text-5xl">種類を選択</h1>
        <p className="mt-6 max-w-2xl text-sm leading-8 text-muted-foreground">
          最初に、会社用、イベント用、アーティスト用から選びます。選んだ種類の見本が開きます。
        </p>
        <ul className="mt-12 flex snap-x snap-mandatory items-start gap-5 overflow-x-auto pb-6">
          {kinds.map((kind) => (
            <li key={kind.href} className="w-[min(80vw,28rem)] shrink-0 snap-start">
              <Link
                href={kind.href}
                className="flex flex-col border border-border bg-card p-6 transition-colors hover:border-brand"
              >
                <p className="text-xs tracking-[0.32em] text-brand-strong uppercase">
                  {kind.kicker}
                </p>
                <h2 className="mt-4 font-heading text-3xl tracking-[0.08em]">
                  {kind.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{kind.body}</p>
                <p className="mt-8 text-sm tracking-widest text-foreground">見本を開く</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
