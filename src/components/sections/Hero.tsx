import { ArrowDownRight } from "lucide-react";

import { SiteImage } from "@/components/site-image";
import { Button } from "@/components/ui/button";

const hero = {
  image: "/images/hero.jpg",
  imageAlt: "コンサートホールのグランドピアノ",
  name: "高橋 奏",
  nameEn: "Kanade Takahashi",
  title: "ピアニスト",
  catchcopy:
    "古典から近現代まで幅広いレパートリーを持ち、室内楽とソロの両面で活動するピアニストです。",
  ctaLabel: "最新の公演を見る",
  ctaHref: "#schedule",
  nextConcert: "Next: 2026年9月20日（日） 高橋奏ピアノリサイタル",
};

export function Hero() {
  return (
    <section id="top" className="relative isolate min-h-[88vh] overflow-hidden">
      <SiteImage
        src={hero.image}
        alt={hero.imageAlt}
        fill
        preload
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-r from-black/75 via-black/50 to-black/20" />
      <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-black/20" />

      <div className="relative mx-auto flex min-h-[88vh] w-full max-w-6xl flex-col justify-end px-4 pt-28 pb-16 sm:px-6 sm:pb-20">
        <p className="text-xs tracking-[0.42em] text-brand uppercase">{hero.title}</p>
        <h1 className="mt-4 font-heading text-5xl tracking-[0.12em] text-white sm:text-7xl">
          {hero.name}
        </h1>
        <p className="mt-2 text-sm tracking-[0.32em] text-white/70 uppercase">
          {hero.nameEn}
        </p>
        <p className="mt-6 max-w-xl text-sm leading-7 text-white/80 sm:text-base">
          {hero.catchcopy}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Button
            nativeButton={false}
            size="lg"
            className="h-11 rounded-none bg-brand px-6 text-sm tracking-widest text-brand-foreground hover:bg-brand/85"
            render={<a href={hero.ctaHref} />}
          >
            {hero.ctaLabel}
            <ArrowDownRight className="size-4" />
          </Button>
          {hero.nextConcert ? (
            <p className="text-sm text-white/75">{hero.nextConcert}</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
