import { SiteImage } from "@/components/site-image";

const profile = {
  name: "青葉 リン",
  nameEn: "Rin Aoba",
  title: "公開する仕事",
  image: "/images/profile.jpg",
  imageAlt: "仕事中の手元",
  bio: "舞台や配信で人前に出す仕事と、あとから残る作品の両方を手がけています。一回きりの場と、繰り返し見られる形の両方を大事にしています。",
  biography: [
    "単独の発表と、他の人との共同の仕事を交互に続けています。会場に来る人にも、あとから記録を見る人にも届く形を意識しています。",
    "公演に限らず、展示、朗読、ワークショップなど、公開の形は仕事ごとに変えています。ホールの外で行うことも多くあります。",
  ],
  highlights: [
    { year: "2018", text: "活動を始める" },
    { year: "2021", text: "単独の発表を定期的に行う" },
    { year: "2023", text: "作品集を公開" },
    { year: "2025", text: "共同の企画を始める" },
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
