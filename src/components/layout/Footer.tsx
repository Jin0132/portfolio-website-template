import Link from "next/link";

import { SnsLinks } from "@/components/sns-links";
import type { SiteFrameData } from "@/data/frames";
import { site } from "@/data/site";
import { templateMode } from "@/data/template";

export function Footer({ frame }: { frame: SiteFrameData }) {
  const year = new Date().getFullYear();
  const { creator } = site;

  return (
    <footer className="border-t border-border bg-footer text-footer-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-heading text-xl tracking-[0.18em]">{frame.name}</p>
            <p className="mt-1 text-xs tracking-[0.28em] text-footer-foreground/60 uppercase">
              {frame.nameEn}
            </p>
          </div>
          <SnsLinks
            sns={site.sns}
            className="[&_a]:border-footer-foreground/20 [&_a]:text-footer-foreground/80 [&_a:hover]:border-brand [&_a:hover]:text-brand"
          />
        </div>

        {creator.enabled ? (
          <p className="max-w-xl text-xs leading-6 tracking-wide text-footer-foreground/45">
            {templateMode ? (
              <span aria-disabled="true">{creator.footerMessage}</span>
            ) : (
              <Link
                href={creator.pagePath}
                className="underline-offset-4 transition-colors hover:text-footer-foreground/70 hover:underline"
              >
                {creator.footerMessage}
              </Link>
            )}
          </p>
        ) : null}

        <p className="text-xs tracking-wide text-footer-foreground/45">
          © {year} {frame.copyrightName}
        </p>
      </div>
    </footer>
  );
}
