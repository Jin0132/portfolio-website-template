import { SiteImage } from "@/components/site-image";

const profile = {
  name: "高橋 奏",
  nameEn: "Kanade Takahashi",
  title: "ピアニスト",
  image: "/images/profile.jpg",
  imageAlt: "ピアノを演奏する手元",
  bio: "古典から近現代まで幅広いレパートリーを持ち、室内楽とソロの両面で活動するピアニストです。透明感のある音色と、作品の構造を丁寧に描き出す演奏を特徴としています。",
  biography: [
    "東京藝術大学音楽学部器楽科ピアノ専攻卒業、同大学院修了。在学中よりソリストとしてオーケストラとの共演を重ね、室内楽では弦楽器奏者との定期的な公演を続けています。",
    "国内の音楽祭への出演のほか、教育現場でのアウトリーチにも取り組み、コンサートホール以外の場所でも音楽を届ける活動を行っています。",
  ],
  highlights: [
    { year: "2016", text: "東京藝術大学音楽学部 入学" },
    { year: "2020", text: "同大学卒業、大学院進学" },
    { year: "2022", text: "大学院修了。ソロリサイタル活動を本格化" },
    { year: "2024", text: "室内楽シリーズ「Evening Chamber」を開始" },
  ],
};

export function Profile() {
  return (
    <section id="profile" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
        <div className="relative aspect-4/5 overflow-hidden bg-muted">
          <SiteImage
            src={profile.image}
            alt={profile.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
          />
        </div>

        <div>
          <p className="text-xs tracking-[0.38em] text-brand-strong uppercase">Profile</p>
          <h2 className="mt-3 font-heading text-4xl tracking-[0.08em] text-foreground">
            {profile.name}
          </h2>
          <p className="mt-2 text-sm tracking-[0.22em] text-muted-foreground">
            {profile.title} / {profile.nameEn}
          </p>
          <p className="mt-8 text-base leading-8 text-foreground/85">{profile.bio}</p>
          <div className="mt-6 space-y-4 text-sm leading-8 text-muted-foreground">
            {profile.biography.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <ol className="mt-10 space-y-4 border-t border-border pt-8">
            {profile.highlights.map((item) => (
              <li
                key={`${item.year}-${item.text}`}
                className="grid grid-cols-[5.5rem_1fr] gap-4 text-sm"
              >
                <span className="font-heading tracking-widest text-brand-strong">
                  {item.year}
                </span>
                <span className="leading-7 text-foreground/85">{item.text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
