// Renders **bold** and [text](url) inside post text without dangerouslySetInnerHTML.
// Only same-site paths and https URLs become links.
const TOKEN = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g;

export default function Inline({ text }: { text: string }) {
  return (
    <>
      {text.split(TOKEN).map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
        const m = /^\[([^\]]+)\]\(([^)\s]+)\)$/.exec(part);
        if (m) {
          const href = m[2];
          const ok = (href.startsWith("/") && !href.startsWith("//")) || href.startsWith("https://");
          return ok ? (
            <a key={i} href={href} {...(href.startsWith("https://") ? { rel: "noopener noreferrer" } : {})}>
              {m[1]}
            </a>
          ) : (
            m[1]
          );
        }
        return part;
      })}
    </>
  );
}
