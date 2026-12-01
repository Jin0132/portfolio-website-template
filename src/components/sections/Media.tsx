type YoutubeItem = {
  type: "youtube";
  title: string;
  youtubeId: string;
  description?: string;
};

type AudioItem = {
  type: "audio";
  title: string;
  embedUrl: string;
  description?: string;
};

const media: Array<YoutubeItem | AudioItem> = [
  {
    type: "youtube",
    title: "活動の映像（サンプル）",
    youtubeId: "M7lc1UVf-VE",
    description: "YouTube埋め込みのサンプルです。youtubeId を差し替えてください。",
  },
  {
    type: "youtube",
    title: "もう一本の映像（サンプル）",
    youtubeId: "M7lc1UVf-VE",
    description: "2本目の埋め込み枠です。本番では別の動画IDを指定します。",
  },
];

function YoutubeEmbed({ id, title }: { id: string; title: string }) {
  return (
    <div className="relative aspect-video overflow-hidden bg-black">
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className="absolute inset-0 size-full"
      />
    </div>
  );
}

function AudioEmbed({ url, title }: { url: string; title: string }) {
  return (
    <div className="overflow-hidden bg-muted">
      <iframe
        src={url}
        title={title}
        loading="lazy"
        allow="autoplay"
        className="h-[166px] w-full"
      />
    </div>
  );
}

export function Media() {
  if (media.length === 0) return null;

  return (
    <section id="media" className="scroll-mt-20 border-y border-border bg-surface py-20 sm:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <p className="text-xs tracking-[0.38em] text-brand-strong uppercase">Media</p>
        <h2 className="mt-3 font-heading text-4xl tracking-[0.08em]">メディア</h2>
        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {media.map((item) => (
            <article key={`${item.type}-${item.title}`} className="space-y-3">
              {item.type === "youtube" ? (
                <YoutubeEmbed id={item.youtubeId} title={item.title} />
              ) : (
                <AudioEmbed url={item.embedUrl} title={item.title} />
              )}
              <h3 className="font-heading text-xl tracking-wide">{item.title}</h3>
              {item.description ? (
                <p className="text-sm leading-7 text-muted-foreground">{item.description}</p>
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
