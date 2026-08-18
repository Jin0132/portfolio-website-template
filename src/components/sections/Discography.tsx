import { SiteImage } from "@/components/site-image";

const works = [
  {
    title: "Evening Chamber Vol.1",
    year: "2024",
    kind: "CD",
    image: "/images/flyer-2.jpg",
    description: "弦とピアノによる室内楽シリーズ第1作。シューベルトを中心に収録しています。",
    url: "https://example.com/discography/evening-chamber-1",
  },
  {
    title: "Piano Recital 2023",
    year: "2023",
    kind: "録音",
    image: "/images/flyer-1.jpg",
    description: "リサイタルライヴより、バッハとベートーヴェンを抜粋して公開しています。",
  },
];

export function Discography() {
  return (
    <section id="discography" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <p className="text-xs tracking-[0.38em] text-brand-strong uppercase">Discography</p>
        <h2 className="mt-3 font-heading text-4xl tracking-[0.08em]">ディスコグラフィ</h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
          CD・録音・著書などの紹介です。不要な案件では page.tsx からこのセクションを外してください。
        </p>
        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {works.map((work) => (
            <article key={work.title} className="flex flex-col border border-border bg-card">
              <div className="relative aspect-3/4 overflow-hidden bg-muted">
                <SiteImage
                  src={work.image}
                  alt={work.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="space-y-3 p-6">
                <p className="text-xs tracking-[0.24em] text-brand-strong uppercase">
                  {work.year} / {work.kind}
                </p>
                <h3 className="font-heading text-2xl tracking-wide">{work.title}</h3>
                <p className="text-sm leading-7 text-muted-foreground">{work.description}</p>
                {work.url ? (
                  <a
                    href={work.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-sm underline-offset-4 hover:underline"
                  >
                    詳細を見る
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
