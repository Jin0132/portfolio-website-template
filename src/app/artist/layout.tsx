import type { Metadata } from "next";

import { SiteFrame } from "@/components/layout/site-frame";
import { artistFrame } from "@/data/frames";
import { site } from "@/data/site";
import { templateMode } from "@/data/template";

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
};

export default function ArtistLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteFrame
      frame={artistFrame}
      previewSelectHref={templateMode ? "/request?type=artist" : undefined}
    >
      {children}
    </SiteFrame>
  );
}
