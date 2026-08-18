"use client";

import { useState } from "react";
import { ArrowUpRight, Clock, MapPin } from "lucide-react";

import { SiteImage } from "@/components/site-image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatDateJa, splitConcerts, type Concert } from "@/lib/schedule";
import { cn } from "@/lib/utils";

const concerts: Concert[] = [
  {
    id: "recital-2026-09",
    title: "高橋奏ピアノリサイタル",
    date: "2026-09-20",
    venue: "東京文化会館 小ホール",
    openTime: "13:30",
    startTime: "14:00",
    program: [
      "J.S.バッハ：パルティータ第1番 変ロ長調 BWV 825",
      "ベートーヴェン：ピアノソナタ第31番 変イ長調 Op.110",
      "ショパン：バラード第4番 ヘ短調 Op.52",
    ],
    ticketUrl: "https://example.com/tickets/recital-2026-09",
    flyerImage: "/images/flyer-1.jpg",
    description: "バッハからショパンまで、響きの移ろいを辿る午後のリサイタルです。",
  },
  {
    id: "chamber-2026-11",
    title: "Evening Chamber Vol.5",
    date: "2026-11-08",
    venue: "津田ホール",
    openTime: "18:00",
    startTime: "18:30",
    program: [
      "シューベルト：ピアノ五重奏曲「ます」",
      "ドヴォルザーク：ピアノ四重奏曲第2番",
    ],
    ticketUrl: "https://example.com/tickets/chamber-2026-11",
    flyerImage: "/images/flyer-2.jpg",
    description: "弦とピアノによる秋の室内楽。ゲスト奏者を迎えて開催します。",
  },
  {
    id: "outreach-2027-01",
    title: "新春アウトリーチコンサート",
    date: "2027-01-12",
    venue: "区立文化センター ホール",
    startTime: "11:00",
    program: ["子ども向けプログラム（約50分・解説つき）"],
    description: "未就学児から入場できる、お話付きのコンサートです。",
  },
  {
    id: "chamber-2026-05",
    title: "Evening Chamber Vol.4",
    date: "2026-05-16",
    venue: "浜離宮朝日ホール",
    openTime: "18:00",
    startTime: "18:30",
    program: ["ブラームス：ピアノ四重奏曲第1番 ト短調 Op.25"],
    flyerImage: "/images/flyer-2.jpg",
  },
  {
    id: "recital-2026-03",
    title: "スプリング・リサイタル",
    date: "2026-03-22",
    venue: "第一生命ホール",
    openTime: "13:30",
    startTime: "14:00",
    program: [
      "モーツァルト：ピアノソナタ第11番 イ長調 K.331",
      "ドビュッシー：映像 第1集",
    ],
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
        <p className="font-heading text-sm tracking-widest text-brand-strong">
          {formatDateJa(item.date)}
        </p>
        <CardTitle className="font-heading text-2xl tracking-wide">{item.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 pb-6">
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li className="flex items-start gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0" />
            <span>会場: {item.venue}</span>
          </li>
          <li className="flex items-start gap-2">
            <Clock className="mt-0.5 size-4 shrink-0" />
            <span>
              {item.openTime ? `開場 ${item.openTime} / ` : ""}
              開演 {item.startTime}
            </span>
          </li>
        </ul>
        {item.description ? (
          <p className="text-sm leading-7 text-foreground/80">{item.description}</p>
        ) : null}
        <div>
          <p className="text-xs tracking-[0.24em] text-brand-strong uppercase">プログラム</p>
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
            チケット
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
        <h2 className="mt-3 font-heading text-4xl tracking-[0.08em]">公演案内</h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
          今後の公演と過去の公演を切り替えてご覧いただけます。直近の公演は強調表示しています。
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
              今後の公演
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
              過去の公演
              <span className="ml-2 text-xs tabular-nums">({past.length})</span>
            </button>
          </div>

          {items.length === 0 ? (
            <p className="mt-8 text-sm text-muted-foreground">
              {tab === "upcoming"
                ? "現在、予定されている公演はありません。"
                : "過去の公演はまだ登録されていません。"}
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
