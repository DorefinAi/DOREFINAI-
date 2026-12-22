import type { VisualBlock } from "@/lib/blog";

import type React from "react";

// In-post graphics, drawn with HTML and SVG so the text is readable by search engines and sharp on phones.

/** **text** inside a chat answer becomes a highlighter mark. */
function Marked({ text }: { text: string }) {
  return <>{text.split(/\*\*([^*]+)\*\*/g).map((t, i) => (i % 2 ? <mark key={i}>{t}</mark> : t))}</>;
}

function Nodes({ v }: { v: Extract<VisualBlock, { style: "nodes" }> }) {
  return (
    <div className="vz vz-nodes">
      <ul className="vz-nodes__row">{v.top.map((t) => <li key={t}><span>{t}</span></li>)}</ul>
      <p className="vz-nodes__center">{v.center}</p>
      <ul className="vz-nodes__row vz-nodes__row--out">{v.bottom.map((t) => <li key={t}><span>{t}</span></li>)}</ul>
    </div>
  );
}

function Windows({ v }: { v: Extract<VisualBlock, { style: "windows" }> }) {
  return (
    <div className="vz vz-windows">
      {v.items.map((w) => (
        <div key={w.title} className={`vz-win${w.dark ? " vz-win--dark" : ""}`}>
          <p className="vz-win__bar"><span>{w.title}</span><i aria-hidden="true" /><b aria-hidden="true">×</b></p>
          <div className="vz-win__body">
            <p>{w.text}</p>
            {w.button && <span className="vz-win__btn">{w.button}</span>}
          </div>
        </div>
      ))}
    </div>
  );
}

function Chat({ v }: { v: Extract<VisualBlock, { style: "chat" }> }) {
  return (
    <div className="vz vz-chat">
      <p className="vz-chat__title">{v.title}</p>
      {v.sub && <p className="vz-chat__sub">{v.sub}</p>}
      <dl>
        {v.items.map((m) => (
          <div key={m.q}><dt>{m.q}</dt><dd><Marked text={m.a} /></dd></div>
        ))}
      </dl>
    </div>
  );
}

function Glossary({ v }: { v: Extract<VisualBlock, { style: "glossary" }> }) {
  return (
    <div className="vz vz-gloss">
      <div className="vz-gloss__card">
        <p className="vz-gloss__bar"><i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" /><span>{v.path}</span></p>
        <div className="vz-gloss__body">
          <p className="vz-gloss__kick">{v.kicker}</p>
          <p className="vz-gloss__term">{v.term}</p>
          <p className="vz-gloss__def">{v.text}</p>
          <ul className="vz-gloss__cells">
            {v.cards.map((c) => <li key={c.label} className={c.hot ? "is-hot" : undefined}><b>{c.label}</b>{c.text}</li>)}
          </ul>
          <dl className="vz-gloss__notes">
            {v.notes.map((n) => <div key={n.label}><dt>{n.label}</dt><dd>{n.text}</dd></div>)}
          </dl>
        </div>
      </div>
    </div>
  );
}

function Layers({ v }: { v: Extract<VisualBlock, { style: "layers" }> }) {
  // Isometric slabs: top face, two side faces, and the label printed on the front-left side.
  const W = 150, H = 75, T = 44, STEP = 92;
  const height = STEP * (v.items.length - 1) + H * 2 + T + 24;
  return (
    <div className="vz vz-layers">
      <p className="vz-layers__title">{v.title}</p>
      <div className="vz-layers__grid">
        <ol>
          {v.items.map((it) => <li key={it.label}><b>{it.label}</b><span>{it.text}</span></li>)}
        </ol>
        <svg viewBox={`0 0 324 ${height}`} aria-hidden="true">
          {v.items.map((it, n) => ({ it, n })).reverse().map(({ it, n }) => {
            const x = 12, y = 8 + n * STEP, hot = n === v.items.length - 1 || n === 0;
            return (
              <g key={it.label} transform={`translate(${x} ${y})`}><g className="slab" data-n={n} style={{ "--n": v.items.length - 1 - n } as React.CSSProperties}>
                <polygon points={`0,${H} ${W},${H * 2} ${W},${H * 2 + T} 0,${H + T}`} className={hot ? "f-left is-hot" : "f-left"} />
                <polygon points={`${W},${H * 2} ${W * 2},${H} ${W * 2},${H + T} ${W},${H * 2 + T}`} className={hot ? "f-right is-hot" : "f-right"} />
                <polygon points={`${W},0 ${W * 2},${H} ${W},${H * 2} 0,${H}`} className={hot ? "f-top is-hot" : "f-top"} />
                <text transform={`matrix(1 .5 0 1 12 ${H + 34})`} className={hot ? "t-lab is-hot" : "t-lab"}>{it.label}</text>
                {n === 0 && <text transform={`matrix(1 .5 -1 .5 ${W} ${H - 8})`} textAnchor="middle" className="t-num">01</text>}
              </g></g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export default function Visual({ v }: { v: VisualBlock }) {
  return (
    <figure className="blog-visual">
      {v.style === "nodes" ? <Nodes v={v} />
        : v.style === "windows" ? <Windows v={v} />
        : v.style === "chat" ? <Chat v={v} />
        : v.style === "glossary" ? <Glossary v={v} />
        : <Layers v={v} />}
      <figcaption>{v.caption}</figcaption>
    </figure>
  );
}
