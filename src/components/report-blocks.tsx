import type { Block } from "@/content/research";

const calloutTone = {
  info: "border-info-ink/20 bg-info-wash text-info-ink",
  warn: "border-danger/20 bg-danger-wash text-danger",
  key: "border-accent/30 bg-accent-wash text-accent-ink",
} as const;

/** Текст доторх [n] ишлэлийг эх сурвалжийн жагсаалт руу холбоно. */
function Cited({ text }: { text: string }) {
  const parts = text.split(/(\[\d+\])/g);
  return (
    <>
      {parts.map((part, i) => {
        const match = /^\[(\d+)\]$/.exec(part);
        if (!match) return part;
        return (
          <a
            key={i}
            href={`#src-${match[1]}`}
            className="ml-0.5 align-super text-[0.7em] font-medium text-accent-ink no-underline hover:underline"
            aria-label={`Эх сурвалж ${match[1]}`}
          >
            [{match[1]}]
          </a>
        );
      })}
    </>
  );
}

export function ReportBlock({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return (
        <p className="max-w-[70ch] leading-relaxed text-pretty">
          <Cited text={block.text} />
        </p>
      );

    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <Tag
          className={`max-w-[70ch] space-y-2.5 pl-5 leading-relaxed marker:text-accent ${
            block.ordered ? "list-decimal" : "list-disc"
          }`}
        >
          {block.items.map((item, i) => (
            <li key={i} className="pl-1">
              <Cited text={item} />
            </li>
          ))}
        </Tag>
      );
    }

    case "callout":
      return (
        <aside className={`rounded-xl border p-5 ${calloutTone[block.tone]}`}>
          <p className="text-sm font-semibold">{block.title}</p>
          <p className="mt-1.5 max-w-[70ch] text-sm leading-relaxed text-ink">
            <Cited text={block.text} />
          </p>
        </aside>
      );

    case "stats":
      return (
        <dl className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {block.items.map((item) => (
            <div key={item.label} className="rounded-xl border border-line bg-surface p-4">
              <dt className="text-xs text-muted">{item.label}</dt>
              <dd className="mt-1.5 font-display text-2xl font-semibold tabular-nums">
                {item.value}
              </dd>
              {item.sub ? (
                <dd className="mt-1 text-xs text-muted">
                  {item.sub} {item.src ? <Cited text={item.src} /> : null}
                </dd>
              ) : null}
            </div>
          ))}
        </dl>
      );

    case "bars": {
      const max = Math.max(...block.items.map((i) => i.value));
      return (
        <figure className="rounded-xl border border-line bg-surface p-5">
          <figcaption className="text-sm font-semibold">{block.caption}</figcaption>
          <ul className="mt-4 space-y-3">
            {block.items.map((item) => (
              <li key={item.label} className="grid gap-1 sm:grid-cols-[14rem_1fr] sm:items-center sm:gap-4">
                <span className="text-sm text-muted">{item.label}</span>
                <span className="flex items-center gap-3">
                  <span
                    className="h-5 rounded-r bg-night-soft"
                    style={{ width: `${(item.value / max) * 85}%` }}
                    aria-hidden
                  />
                  <span className="text-sm font-medium tabular-nums">
                    {item.display}
                    <span className="sr-only"> {block.unit}</span>
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted">Нэгж: {block.unit}</p>
          {block.note ? (
            <p className="mt-2 max-w-[80ch] text-xs leading-relaxed text-muted">
              <Cited text={block.note} />
            </p>
          ) : null}
        </figure>
      );
    }

    case "grid":
      return (
        <div className={`grid gap-3 ${block.columns === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
          {block.items.map((item) => (
            <div key={item.title} className="rounded-xl border border-line bg-surface p-5">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-semibold">{item.title}</h3>
                {item.tag ? (
                  <span className="shrink-0 rounded-full bg-accent-wash px-2.5 py-0.5 text-xs text-accent-ink">
                    {item.tag}
                  </span>
                ) : null}
              </div>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed marker:text-accent">
                {item.points.map((point, i) => (
                  <li key={i}>
                    <Cited text={point} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      );

    case "table":
      return (
        <figure>
          {block.caption ? (
            <figcaption className="mb-2 text-sm font-semibold">{block.caption}</figcaption>
          ) : null}
          <div className="overflow-x-auto rounded-xl border border-line bg-surface">
            <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
              <thead>
                <tr className="bg-sunken">
                  {block.head.map((h) => (
                    <th key={h} scope="col" className="px-4 py-2.5 text-xs font-semibold text-muted">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row, r) => (
                  <tr key={r} className="border-t border-line align-top">
                    {row.map((cell, c) =>
                      c === 0 ? (
                        <th key={c} scope="row" className="px-4 py-3 font-medium">
                          <Cited text={cell} />
                        </th>
                      ) : (
                        <td key={c} className="px-4 py-3 leading-relaxed">
                          <Cited text={cell} />
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note ? (
            <p className="mt-2 max-w-[80ch] text-xs leading-relaxed text-muted">
              <Cited text={block.note} />
            </p>
          ) : null}
        </figure>
      );
  }
}
