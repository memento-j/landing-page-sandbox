// Plain <img> with a two-size srcset: static export has no image optimizer.
// Files live in /public/media/cafe as <name>-<width>.webp. The box ratio comes
// from className (aspect-*) and the photo fills it with object-cover.

type Props = {
  name: string;
  widths: [small: number, large: number];
  /** Intrinsic size of the large file, so the browser can reserve space. */
  size: [w: number, h: number];
  alt: string;
  sizes: string;
  className?: string;
  /** Above the fold: load right away instead of lazily. */
  priority?: boolean;
  /** Only for screens below md: wider screens get a 1px stand-in, so they skip the download. */
  phoneOnly?: boolean;
};

export function Photo({ name, widths, size, alt, sizes, className = "", priority = false, phoneOnly = false }: Props) {
  const src = (w: number) => `/media/cafe/${name}-${w}.webp`;
  const img = (
    // eslint-disable-next-line @next/next/no-img-element -- static export, no optimizer
    <img
      src={src(widths[1])}
      srcSet={`${src(widths[0])} ${widths[0]}w, ${src(widths[1])} ${widths[1]}w`}
      sizes={sizes}
      width={size[0]}
      height={size[1]}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`block h-auto w-full bg-[#C9C3B7] object-cover ${className}`}
    />
  );
  if (!phoneOnly) return img;
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={BLANK} />
      {img}
    </picture>
  );
}

// 1x1 transparent GIF.
const BLANK = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
