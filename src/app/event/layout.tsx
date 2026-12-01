import type { Metadata } from "next";

import { SiteFrame } from "@/components/layout/site-frame";
import { eventFrame } from "@/data/frames";
import { templateMode } from "@/data/template";

export const metadata: Metadata = {
  title: "港の一日 | Event",
  description:
    "港の一日の見本サイト。概要、時間割、会場、お問い合わせをまとめています。",
};

export default function EventLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteFrame
      frame={eventFrame}
      previewSelectHref={templateMode ? "/request?type=event" : undefined}
    >
      {children}
    </SiteFrame>
  );
}
