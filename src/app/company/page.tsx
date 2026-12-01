import { Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { templateMode } from "@/data/template";

const services = [
  {
    title: "文章と案内",
    body: "会社の説明、お知らせ、依頼者へ渡す文章を整えます。",
  },
  {
    title: "図と紙面",
    body: "案内状、簡単な紙面、画面に出す図を作ります。",
  },
  {
    title: "会場の進行",
    body: "小さな会の進行、当日の案内、記録のまとめを受けます。",
  },
];

const news = [
  { date: "2026-11-02", title: "見本サイトを公開しました", body: "事業と仕事の実績を、このページにまとめています。" },
  { date: "2026-09-14", title: "秋の仕事を受け付けています", body: "文章、紙面、小さな会の進行を、11月まで受けます。" },
  { date: "2026-06-20", title: "上半期の仕事が終わりました", body: "ご依頼いただいた皆さま、ありがとうございました。" },
];

const works = [
  {
    year: "2026",
    title: "案内の紙面",
    body: "小さな店の季節の案内を、文章と図で1枚にまとめました。",
  },
  {
    year: "2025",
    title: "一日の会の進行",
    body: "話と展示を同じ日に行う会の、時間割と当日案内を作りました。",
  },
];

export default function CompanyPage() {
  return (
    <main className="flex-1">
      <section id="top" className="border-b border-border bg-surface">
        <div className="mx-auto flex min-h-[70vh] w-full max-w-6xl flex-col justify-end px-4 py-24 sm:px-6">
          <p className="text-xs tracking-[0.42em] text-brand-strong uppercase">Company</p>
          <h1 className="mt-4 font-heading text-5xl tracking-[0.12em] sm:text-7xl">北窓社</h1>
          <p className="mt-2 text-sm tracking-[0.32em] text-muted-foreground uppercase">Kitamado</p>
          <p className="mt-6 max-w-xl text-sm leading-7 text-foreground/80 sm:text-base">
            文章、図、会場の仕事を、一つの窓口で受ける会社です。大きな組織ではなく、少人数で進めています。
          </p>
          <div className="mt-8">
            <Button
              nativeButton={false}
              size="lg"
              className="h-11 rounded-none bg-brand px-6 text-sm tracking-widest text-brand-foreground hover:bg-brand/85"
              render={<a href="#works" />}
            >
              仕事を見る
            </Button>
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-20 py-20 sm:py-28">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <p className="text-xs tracking-[0.38em] text-brand-strong uppercase">Services</p>
          <h2 className="mt-3 font-heading text-4xl tracking-[0.08em]">事業</h2>
          <ul className="mt-12 grid gap-6 md:grid-cols-3">
            {services.map((item) => (
              <li key={item.title} className="border border-border bg-card p-6">
                <h3 className="font-heading text-2xl tracking-wide">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="news" className="scroll-mt-20 border-y border-border bg-surface py-20 sm:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <p className="text-xs tracking-[0.38em] text-brand-strong uppercase">News</p>
          <h2 className="mt-3 font-heading text-4xl tracking-[0.08em]">お知らせ</h2>
          <ul className="mt-10 divide-y divide-border border-y border-border">
            {news.map((item) => (
              <li key={item.title} className="py-6">
                <p className="font-heading text-sm tracking-widest text-brand-strong">{item.date}</p>
                <p className="mt-2 text-base font-medium">{item.title}</p>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="works" className="scroll-mt-20 py-20 sm:py-28">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <p className="text-xs tracking-[0.38em] text-brand-strong uppercase">Works</p>
          <h2 className="mt-3 font-heading text-4xl tracking-[0.08em]">仕事</h2>
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {works.map((item) => (
              <article key={item.title} className="border border-border bg-card p-6">
                <p className="text-xs tracking-[0.24em] text-brand-strong uppercase">{item.year}</p>
                <h3 className="mt-3 font-heading text-2xl tracking-wide">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 border-t border-border py-20 sm:py-28">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
          <p className="text-xs tracking-[0.38em] text-brand-strong uppercase">Contact</p>
          <h2 className="mt-3 font-heading text-4xl tracking-[0.08em]">お問い合わせ</h2>
          <p className="mt-6 max-w-xl text-sm leading-8 text-muted-foreground">
            仕事のご依頼は、下記よりご連絡ください。通常、数日以内にご返信します。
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
                <Mail className="size-4" />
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
                <Mail className="size-4" />
                メールで連絡する
              </Button>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
