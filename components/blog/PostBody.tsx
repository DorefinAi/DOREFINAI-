import type { Block } from "@/lib/blog";
import Inline from "./Inline";
import Visual from "./Visual";

export function slugify(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function headings(body: Block[]) {
  return body.filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2").map((b) => ({ id: slugify(b.text), text: b.text }));
}

export default function PostBody({ body }: { body: Block[] }) {
  return (
    <div className="blog-prose">
      {body.map((b, i) => {
        switch (b.type) {
          case "h2":
            return <h2 key={i} id={slugify(b.text)}>{b.text}</h2>;
          case "h3":
            return <h3 key={i}>{b.text}</h3>;
          case "p":
            return <p key={i}><Inline text={b.text} /></p>;
          case "ul":
            return <ul key={i}>{b.items.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ul>;
          case "ol":
            return <ol key={i}>{b.items.map((t, j) => <li key={j}><Inline text={t} /></li>)}</ol>;
          case "callout":
            return (
              <aside key={i} className="blog-callout">
                <b>{b.title}</b>
                <p><Inline text={b.text} /></p>
              </aside>
            );
          case "stats":
            return (
              <dl key={i} className="blog-stats">
                {b.items.map((s) => (
                  <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
                ))}
              </dl>
            );
          case "visual":
            return <Visual key={i} v={b} />;
          case "table":
            return (
              <div key={i} className="blog-table-wrap">
                <table className="blog-table">
                  <thead><tr>{b.headers.map((h, j) => <th key={j}><Inline text={h} /></th>)}</tr></thead>
                  <tbody>{b.rows.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}><Inline text={c} /></td>)}</tr>)}</tbody>
                </table>
              </div>
            );
          case "quote":
            return (
              <blockquote key={i}>
                <p>{b.text}</p>
                {b.cite && <cite>{b.cite}</cite>}
              </blockquote>
            );
        }
      })}
    </div>
  );
}
