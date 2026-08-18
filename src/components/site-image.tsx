import Image from "next/image";

import { cn } from "@/lib/utils";

type SiteImageProps = {
  src: string;
  alt: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  preload?: boolean;
  sizes?: string;
};

function isRemote(src: string) {
  return /^https?:\/\//.test(src);
}

export function SiteImage({
  src,
  alt,
  className,
  fill,
  width,
  height,
  preload,
  sizes,
}: SiteImageProps) {
  if (isRemote(src)) {
    return (
      // 任意ホストのフライヤーURLに対応するため、外部画像は最適化せず表示します。
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        className={cn(fill && "absolute inset-0 size-full object-cover", className)}
      />
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        preload={preload}
        sizes={sizes}
        className={cn("object-cover", className)}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      preload={preload}
      sizes={sizes}
      className={className}
    />
  );
}
