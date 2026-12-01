import type { Metadata } from "next";

import { SiteFrame } from "@/components/layout/site-frame";
import { companyFrame } from "@/data/frames";
import { templateMode } from "@/data/template";

export const metadata: Metadata = {
  title: "北窓社 | Company",
  description:
    "北窓社の見本サイト。事業、お知らせ、仕事の実績、お問い合わせをまとめています。",
};

export default function CompanyLayout({ children }: { children: React.ReactNode }) {
  return (
    <SiteFrame
      frame={companyFrame}
      previewSelectHref={templateMode ? "/request?type=company" : undefined}
    >
      {children}
    </SiteFrame>
  );
}
