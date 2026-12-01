import { SiteImage } from "@/components/site-image";

const works = [
  {
    title: "仕事のかたち 2024",
    year: "2024",
    kind: "作品集",
    image: "/images/flyer-2.jpg",
    description: "その年に公開した仕事を、音や文章や図で残した見本です。",
    url: "https://example.com/works/2024",
  },
  {
    title: "公開の記録 2023",
    year: "2023",
    kind: "記録",
    image: "/images/flyer-1.jpg",
    description: "人前での発表から、一部を抜粋して残しています。",
  },
];

export function Discography() {
  return (
    <section id="discography" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <p className="text-xs tracking-[0.38em] text-brand-strong uppercase">Works</p>
        <h2 className="mt-3 font-heading text-4xl tracking-[0.08em]">作品</h2>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
          音源、録音、書籍など、形に残した仕事の紹介です。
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
