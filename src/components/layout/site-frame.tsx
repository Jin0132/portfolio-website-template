import Link from "next/link";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import type { SiteFrameData } from "@/data/frames";
import { templateMode } from "@/data/template";

export function SiteFrame({
  frame,
  children,
  previewSelectHref,
  selectHref,
}: {
  frame: SiteFrameData;
  children: React.ReactNode;
  previewSelectHref?: string;
  selectHref?: string;
}) {
  const showPreview = templateMode && Boolean(previewSelectHref);

  return (
    <>
      <div className="sticky top-0 z-40">
        {showPreview ? (
          <div className="bg-brand text-brand-foreground">
            <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-4 px-4 py-5 text-center sm:px-6">
              <p className="text-sm leading-6">
                これはプレビューです。この種類で作る場合は、これを選択するから依頼を送れます。
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/"
                  className="text-sm tracking-widest underline-offset-4 hover:underline"
                >
                  種類を選び直す
                </Link>
                <Link
                  href={previewSelectHref ?? "/"}
                  className="inline-flex h-11 items-center justify-center bg-ink px-5 text-sm tracking-widest text-footer-foreground hover:bg-ink/85"
                >
                  これを選択する
                </Link>
              </div>
            </div>
          </div>
        ) : null}
        {templateMode && !showPreview ? (
          <div className="border-b border-border bg-background">
            <div className="mx-auto flex h-11 w-full max-w-6xl items-center justify-center gap-4 px-4 sm:px-6">
              <Link
                href="/"
                className="text-sm tracking-widest text-foreground underline-offset-4 hover:underline"
              >
                種類を選び直す
              </Link>
              {selectHref ? (
                <Link
                  href={selectHref}
                  className="text-sm tracking-widest text-foreground underline-offset-4 hover:underline"
                >
                  これを選択する
                </Link>
              ) : null}
            </div>
          </div>
        ) : null}
        <Header frame={frame} />
      </div>
      {children}
      <Footer frame={frame} />
    </>
  );
}
