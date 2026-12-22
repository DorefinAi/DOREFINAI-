// Post cover: serves the light WebP copies made by tools/make-blog-covers.py. The PNG is only for social previews.
type Props = { image: string; alt?: string; className: string; sizes: string; priority?: boolean };

export default function Cover({ image, alt, className, sizes, priority }: Props) {
  const base = image.replace(/\.png$/, "");
  return (
    <img
      className={className}
      src={`${base}.webp`}
      srcSet={`${base}-640.webp 640w, ${base}.webp 1200w`}
      sizes={sizes}
      alt={alt ?? ""}
      width={1200}
      height={630}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
    />
  );
}
