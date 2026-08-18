import { cn } from "@/lib/utils";

export type SnsLinksMap = {
  twitter?: string;
  instagram?: string;
  youtube?: string;
  facebook?: string;
};

function XIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("size-4 fill-current", className)}
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.726-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
      className={cn("size-4", className)}
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("size-4 fill-current", className)}
    >
      <path d="M23.5 6.2a3.1 3.1 0 0 0-2.2-2.2C19.4 3.6 12 3.6 12 3.6s-7.4 0-9.3.4A3.1 3.1 0 0 0 .5 6.2 32.6 32.6 0 0 0 0 12a32.6 32.6 0 0 0 .5 5.8 3.1 3.1 0 0 0 2.2 2.2c1.9.4 9.3.4 9.3.4s7.4 0 9.3-.4a3.1 3.1 0 0 0 2.2-2.2A32.6 32.6 0 0 0 24 12a32.6 32.6 0 0 0-.5-5.8zM9.8 15.6V8.4L15.8 12z" />
    </svg>
  );
}

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={cn("size-4 fill-current", className)}
    >
      <path d="M13.5 22v-8.16h2.74l.41-3.18H13.5V8.63c0-.92.26-1.55 1.58-1.55h1.69V4.24A22.6 22.6 0 0 0 14.2 4c-2.39 0-4.03 1.46-4.03 4.14v2.52H7.5v3.18h2.67V22z" />
    </svg>
  );
}

const snsItems = [
  { key: "twitter" as const, label: "X", Icon: XIcon },
  { key: "instagram" as const, label: "Instagram", Icon: InstagramIcon },
  { key: "youtube" as const, label: "YouTube", Icon: YoutubeIcon },
  { key: "facebook" as const, label: "Facebook", Icon: FacebookIcon },
];

export function SnsLinks({
  sns,
  className,
}: {
  sns: SnsLinksMap;
  className?: string;
}) {
  const links = snsItems.filter((item) => sns[item.key]);

  if (links.length === 0) return null;

  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {links.map(({ key, label, Icon }) => (
        <li key={key}>
          <a
            href={sns[key]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="inline-flex size-9 items-center justify-center rounded-full border border-border text-foreground/80 transition-colors hover:border-primary hover:text-primary"
          >
            <Icon className="size-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
