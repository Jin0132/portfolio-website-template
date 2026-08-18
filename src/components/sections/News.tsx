import { ArrowUpRight } from "lucide-react";

import { formatDateJa } from "@/lib/schedule";

const news = [
  {
    date: "2026-08-01",
    title: "公式サイトを公開しました",
    body: "プロフィール、公演情報、演奏動画をこちらに集約しています。",
  },
  {
    date: "2026-07-10",
    title: "秋のリサイタル、チケット販売開始",
    body: "9月公演のチケットを発売しました。",
    url: "https://example.com/tickets/recital-2026-09",
  },
  {
    date: "2026-05-20",
    title: "室内楽シリーズ Vol.3 が終了しました",
    body: "ご来場いただいた皆さま、ありがとうございました。",
  },
];

export function News() {
  if (news.length === 0) return null;

  return (
    <section id="news" className="scroll-mt-20 border-y border-border bg-surface py-20 sm:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <p className="text-xs tracking-[0.38em] text-brand-strong uppercase">News</p>
        <h2 className="mt-3 font-heading text-4xl tracking-[0.08em]">お知らせ</h2>
        <ul className="mt-10 divide-y divide-border border-y border-border">
          {news.map((item) => (
            <li key={`${item.date}-${item.title}`} className="py-6">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:gap-8">
                <time className="shrink-0 font-heading text-sm tracking-widest text-brand-strong">
                  {formatDateJa(item.date)}
                </time>
                <div className="min-w-0">
                  <p className="text-base font-medium text-foreground">{item.title}</p>
                  {item.body ? (
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.body}</p>
                  ) : null}
                  {item.url ? (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1 text-sm text-foreground underline-offset-4 hover:underline"
                    >
                      詳細を見る
                      <ArrowUpRight className="size-3.5" />
                    </a>
                  ) : null}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
