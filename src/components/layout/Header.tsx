import Link from "next/link";
import { Menu } from "lucide-react";

import { SnsLinks } from "@/components/sns-links";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { site } from "@/data/site";

// page.tsx で出したセクションと揃えてください。使わない行はコメントアウト。
const nav = [
  { href: "#profile", label: "プロフィール" },
  { href: "#news", label: "お知らせ" },
  { href: "#schedule", label: "公演案内" },
  { href: "#discography", label: "ディスコグラフィ" },
  { href: "#media", label: "メディア" },
  { href: "#contact", label: "お問い合わせ" },
];

function navHref(href: string) {
  return href.startsWith("#") ? `/${href}` : href;
}

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="group min-w-0">
          <p className="font-heading text-lg tracking-[0.18em] text-foreground sm:text-xl">
            {site.name}
          </p>
          <p className="truncate text-[11px] tracking-[0.28em] text-muted-foreground uppercase">
            {site.nameEn}
          </p>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="メインメニュー">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={navHref(item.href)}
              className="text-sm tracking-wide text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="メニューを開く"
              />
            }
          >
            <Menu className="size-5" />
          </SheetTrigger>
          <SheetContent side="right" className="bg-background">
            <SheetHeader>
              <SheetTitle className="font-heading tracking-[0.16em]">
                {site.name}
              </SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-1 px-4" aria-label="モバイルメニュー">
              {nav.map((item) => (
                <SheetClose
                  key={item.href}
                  nativeButton={false}
                  render={
                    <Link
                      href={navHref(item.href)}
                      className="rounded-lg px-2 py-3 text-base tracking-wide text-foreground hover:bg-muted"
                    />
                  }
                >
                  {item.label}
                </SheetClose>
              ))}
            </nav>
            <div className="mt-auto px-4 pb-6">
              <SnsLinks sns={site.sns} />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
