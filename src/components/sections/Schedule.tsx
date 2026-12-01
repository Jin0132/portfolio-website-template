"use client";

import { useState } from "react";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";

import { SiteImage } from "@/components/site-image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDateJa, isPerformance, splitConcerts, type Concert } from "@/lib/schedule";
import { cn } from "@/lib/utils";

const concerts: Concert[] = [
  {
    id: "showing-2026-09",
    kind: "公開",
    title: "午後の公開",
    date: "2026-09-20",
    venue: "市の文化ホール 小ホール",
    openTime: "13:30",
    startTime: "14:00",
    program: ["前半: これまでの仕事から", "後半: 新しい仕事から"],
    ticketUrl: "https://example.com/events/2026-09",
    flyerImage: "/images/flyer-1.jpg",
    description: "これまでの仕事と、新しい仕事を続けて見せる会です。",
  },
  {
    id: "session-2026-11",
    kind: "ライブ",
    title: "共同のライブ Vol.5",
    date: "2026-11-08",
    venue: "市内の小ホール",
    openTime: "18:00",
    startTime: "18:30",
    program: ["ゲストとの共同発表", "質疑と案内"],
    ticketUrl: "https://example.com/events/2026-11",
    flyerImage: "/images/flyer-2.jpg",
    description: "ゲストを迎えて行う、秋の共同の会です。",
  },
  {
    id: "open-2027-01",
    kind: "コンサート",
    title: "午後のコンサート",
    date: "2027-01-12",
    venue: "区立文化センター ホール",
    startTime: "11:00",
    program: ["はじめての人向けの公開（約50分・解説つき）"],
    description: "仕事の見方を交えながら、短く公開する会です。",
  },
  {
    id: "session-2026-05",
    kind: "展示",
    title: "共同の展示 Vol.4",
    date: "2026-05-16",
    venue: "市内のホール",
    openTime: "18:00",
    startTime: "18:30",
    program: ["共同発表 1本"],
    flyerImage: "/images/flyer-2.jpg",
  },
  {
    id: "showing-2026-03",
    kind: "公開",
    title: "春の公開",
    date: "2026-03-22",
    venue: "市内のホール",
    openTime: "13:30",
    startTime: "14:00",
    program: ["前半: 短い仕事を数点", "後半: まとまった仕事を1点"],
    flyerImage: "/images/flyer-1.jpg",
  },
];

function ConcertCard({
  item,
  emphasized = false,
}: {
  item: Concert;
  emphasized?: boolean;
}) {
  const performance = isPerformance(item);
  return (
    <Card
      className={cn(
        "rounded-none py-0 ring-0",
        emphasized
          ? "bg-card shadow-sm ring-1 ring-brand/50"
          : "bg-transparent ring-1 ring-border"
      )}
    >
      {item.flyerImage ? (
        <div className="relative aspect-3/4 max-h-72 overflow-hidden bg-muted sm:max-h-80">
          <SiteImage
            src={item.flyerImage}
            alt={`${item.title}のフライヤー`}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        </div>
      ) : null}
      <CardHeader className="pt-5">
        {item.kind ? (
          <p className="text-xs tracking-[0.28em] text-brand">{item.kind}</p>
        ) : null}
        <p className="font-heading text-sm tracking-widest text-brand-strong">
          {formatDateJa(item.date)}
        </p>
        <CardTitle className="font-heading text-2xl tracking-wide">{item.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pb-6">
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0" />
            <span>{performance ? "会場" : "場所"}: {item.venue}</span>
          </li>
          <li className="flex items-start gap-2">
            <Clock className="mt-0.5 size-4 shrink-0" />
            <span>
              {performance && item.openTime ? `開場 ${item.openTime} / ` : ""}
              {performance ? "開演" : "開始"} {item.startTime}
            </span>
          </li>
        </ul>
        {item.description ? (
          <p className="text-sm leading-7 text-foreground/80">{item.description}</p>
        ) : null}
        <div>
          <p className="text-xs tracking-[0.24em] text-brand-strong uppercase">内容</p>
          <ul className="mt-2 space-y-1 text-sm leading-7 text-foreground/85">
            {item.program.map((piece) => (
              <li key={piece}>{piece}</li>
            ))}
          </ul>
        </div>
        {item.ticketUrl ? (
          <Button
            nativeButton={false}
            variant="outline"
            className="rounded-none"
            render={
              <a href={item.ticketUrl} target="_blank" rel="noopener noreferrer" />
            }
          >
            {performance ? "チケット" : "詳細"}
            <ArrowUpRight className="size-4" />
          </Button>
        ) : null}
      </CardContent>
    </Card>
  );
}

export function Schedule() {
  const { upcoming, past } = splitConcerts(concerts);
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const items = tab === "upcoming" ? upcoming : past;

  return (
    <section id="schedule" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <p className="text-xs tracking-[0.38em] text-brand-strong uppercase">Schedule</p>
        <h2 className="mt-3 font-heading text-4xl tracking-[0.08em]">予定</h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
          今後の予定と、これまでの予定を切り替えてご覧いただけます。直近の予定は強調表示しています。
        </p>

        <div className="mt-12">
          <div className="flex gap-2 border-b border-border">
            <button
              type="button"
              onClick={() => setTab("upcoming")}
              className={cn(
                "border-b-2 px-4 py-2 text-sm tracking-wide transition-colors",
                tab === "upcoming"
                  ? "border-brand-strong text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              今後の予定
              <span className="ml-2 text-xs tabular-nums">({upcoming.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setTab("past")}
              className={cn(
                "border-b-2 px-4 py-2 text-sm tracking-wide transition-colors",
                tab === "past"
                  ? "border-brand-strong text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              )}
            >
              これまでの予定
              <span className="ml-2 text-xs tabular-nums">({past.length})</span>
            </button>
          </div>

          {items.length === 0 ? (
            <p className="mt-8 text-sm text-muted-foreground">
              {tab === "upcoming"
                ? "現在、予定されているものはありません。"
                : "これまでの予定はまだ登録されていません。"}
            </p>
          ) : (
            <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {items.map((item, index) => (
                <ConcertCard
                  key={item.id}
                  item={item}
                  emphasized={tab === "upcoming" && index === 0}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
