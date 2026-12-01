import { site } from "@/data/site";

export type FrameNavItem = {
  href: string;
  label: string;
};

export type SiteFrameData = {
  name: string;
  nameEn: string;
  copyrightName: string;
  homePath: string;
  nav: FrameNavItem[];
};

export const artistFrame: SiteFrameData = {
  name: site.name,
  nameEn: site.nameEn,
  copyrightName: site.copyrightName,
  homePath: "/artist",
  nav: [
    { href: "#profile", label: "プロフィール" },
    { href: "#news", label: "お知らせ" },
    { href: "#schedule", label: "予定" },
    { href: "#discography", label: "作品" },
    { href: "#media", label: "メディア" },
    { href: "#contact", label: "お問い合わせ" },
  ],
};

export const companyFrame: SiteFrameData = {
  name: "北窓社",
  nameEn: "Kitamado",
  copyrightName: "Kitamado",
  homePath: "/company",
  nav: [
    { href: "#services", label: "事業" },
    { href: "#news", label: "お知らせ" },
    { href: "#works", label: "仕事" },
    { href: "#contact", label: "お問い合わせ" },
  ],
};

export const eventFrame: SiteFrameData = {
  name: "港の一日",
  nameEn: "Minato Day",
  copyrightName: "Minato Day",
  homePath: "/event",
  nav: [
    { href: "#about", label: "概要" },
    { href: "#schedule", label: "時間割" },
    { href: "#place", label: "会場" },
    { href: "#contact", label: "お問い合わせ" },
  ],
};
