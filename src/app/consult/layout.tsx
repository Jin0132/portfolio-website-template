import { SiteFrame } from "@/components/layout/site-frame";
import { artistFrame } from "@/data/frames";

export default function ConsultLayout({ children }: { children: React.ReactNode }) {
  return <SiteFrame frame={artistFrame}>{children}</SiteFrame>;
}
