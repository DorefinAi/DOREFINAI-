// Post cover: serves the light WebP copies made by tools/make-blog-covers.py. The PNG is only for social previews.
type Props = { image: string; motion?: boolean; alt?: string; className: string; sizes: string; priority?: boolean };

// Covers are cached for a day: raise this number after re-rendering existing covers.
const V = "?v=2";

export default function Cover({ image, motion, alt, className, sizes, priority }: Props) {
  const base = image.replace(/\.png$/, "");
  const still = (
    <img
      className={className}
      src={`${base}.webp${V}`}
      srcSet={`${base}-640.webp${V} 640w, ${base}.webp${V} 1200w`}
      sizes={sizes}
      alt={alt ?? ""}
      width={1200}
      height={630}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
    />
  );
  // BlogMotion lays the short loop over the still.
  return <span className="blog-film" {...(motion ? { "data-film": `${base}.webm${V}` } : {})}>{still}</span>;
}
