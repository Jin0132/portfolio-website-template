import { Clock, MapPin } from "lucide-react";

import { Button } from "@/components/ui/button";
import { templateMode } from "@/data/template";
import { formatDateJa } from "@/lib/schedule";

const eventDate = "2027-04-18";

const slots = [
  { time: "10:30", title: "開会", body: "会の進み方を短く案内します。" },
  { time: "11:00", title: "話", body: "ひとつの仕事について、30分話します。" },
  { time: "13:00", title: "展示", body: "会場の一角で、作品や資料を見られます。" },
  { time: "15:00", title: "短い発表", body: "数人で、5分ずつ仕事を紹介します。" },
  { time: "16:30", title: "閉会", body: "質問の時間をとって終わります。" },
];

export default function EventPage() {
  return (
    <main className="flex-1">
      <section id="top" className="border-b border-border bg-surface">
        <div className="mx-auto flex min-h-[70vh] w-full max-w-6xl flex-col justify-end px-4 py-24 sm:px-6">
          <p className="text-xs tracking-[0.42em] text-brand-strong uppercase">Event</p>
          <h1 className="mt-4 font-heading text-5xl tracking-[0.12em] sm:text-7xl">港の一日</h1>
          <p className="mt-2 text-sm tracking-[0.32em] text-muted-foreground uppercase">Minato Day</p>
          <p className="mt-6 max-w-xl text-sm leading-7 text-foreground/80 sm:text-base">
            話、展示、短い発表を、同じ日に開く会です。演奏の仕事にも、それ以外の発表にも使えます。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button
              nativeButton={false}
              size="lg"
              className="h-11 rounded-none bg-brand px-6 text-sm tracking-widest text-brand-foreground hover:bg-brand/85"
              render={<a href="#schedule" />}
            >
              時間割を見る
            </Button>
            <p className="text-sm text-muted-foreground">{formatDateJa(eventDate)}</p>
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-20 py-20 sm:py-28">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <p className="text-xs tracking-[0.38em] text-brand-strong uppercase">About</p>
          <h2 className="mt-3 font-heading text-4xl tracking-[0.08em]">概要</h2>
          <div className="mt-8 max-w-2xl space-y-4 text-sm leading-8 text-muted-foreground">
            <p>
              港の近くのホールで、一日だけ開く会です。見る人は、話だけ、展示だけ、でも入れます。
            </p>
            <p>出演者と、会場を手伝う人を、このページから募ります。</p>
          </div>
        </div>
      </section>

      <section id="schedule" className="scroll-mt-20 border-y border-border bg-surface py-20 sm:py-28">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <p className="text-xs tracking-[0.38em] text-brand-strong uppercase">Schedule</p>
          <h2 className="mt-3 font-heading text-4xl tracking-[0.08em]">時間割</h2>
          <p className="mt-4 text-sm text-muted-foreground">開場 10:00 / 開演 10:30</p>
          <ol className="mt-10 divide-y divide-border border-y border-border">
            {slots.map((slot) => (
              <li key={slot.time} className="grid gap-2 py-6 sm:grid-cols-[7rem_1fr] sm:gap-8">
                <p className="inline-flex items-center gap-2 font-heading tracking-widest text-brand-strong">
                  <Clock className="size-4" />
                  {slot.time}
                </p>
                <div>
                  <h3 className="font-heading text-2xl tracking-wide">{slot.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">{slot.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="place" className="scroll-mt-20 py-20 sm:py-28">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <p className="text-xs tracking-[0.38em] text-brand-strong uppercase">Place</p>
          <h2 className="mt-3 font-heading text-4xl tracking-[0.08em]">会場</h2>
          <p className="mt-8 inline-flex items-start gap-2 text-sm leading-7">
            <MapPin className="mt-1 size-4 shrink-0" />
            市の文化ホール 小ホール
          </p>
          <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
            最寄りから徒歩10分です。未就学のお子さんも入れます。
          </p>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 border-t border-border py-20 sm:py-28">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <p className="text-xs tracking-[0.38em] text-brand-strong uppercase">Contact</p>
          <h2 className="mt-3 font-heading text-4xl tracking-[0.08em]">お問い合わせ</h2>
          <p className="mt-6 max-w-xl text-sm leading-8 text-muted-foreground">
            出演、手伝い、参加についての連絡は、下記からお願いします。
          </p>
          <div className="mt-8">
            {templateMode ? (
              <Button
                type="button"
                disabled
                variant="outline"
                size="lg"
                className="h-11 rounded-none tracking-widest"
              >
                メールで連絡する
              </Button>
            ) : (
              <Button
                nativeButton={false}
                variant="outline"
                size="lg"
                className="h-11 rounded-none tracking-widest"
                render={<a href="mailto:contact@example.com" />}
              >
                メールで連絡する
              </Button>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
