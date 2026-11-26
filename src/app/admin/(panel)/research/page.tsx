import type { Metadata } from "next";
import { requireAdmin } from "@/lib/auth";
import { reportMeta, sections, sources } from "@/content/research";
import { ReportBlock } from "@/components/report-blocks";
import { PrintButton } from "@/components/print-button";

export const metadata: Metadata = { title: "Судалгааны тайлан" };

const confidenceStyle = {
  өндөр: "bg-info-wash text-info-ink",
  дунд: "bg-accent-wash text-accent-ink",
  бага: "bg-danger-wash text-danger",
} as const;

export default async function ResearchPage() {
  await requireAdmin();

  return (
    <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:py-12 xl:grid xl:grid-cols-[minmax(0,1fr)_14rem] xl:gap-10">
      <main className="min-w-0">
        <header className="border-b border-line pb-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-ink">
              Судалгааны тайлан · хувилбар {reportMeta.version}
            </p>
            <PrintButton />
          </div>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-semibold text-balance sm:text-4xl">
            {reportMeta.title}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-muted text-pretty">{reportMeta.subtitle}</p>
          <dl className="mt-6 grid gap-x-8 gap-y-3 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-xs text-muted">Огноо</dt>
              <dd className="mt-0.5 tabular-nums">{reportMeta.date}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Арга</dt>
              <dd className="mt-0.5">{reportMeta.method}</dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Төлөв</dt>
              <dd className="mt-0.5">{reportMeta.status}</dd>
            </div>
          </dl>
        </header>

        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-title`}
            className="scroll-mt-6 border-b border-line py-10"
          >
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
              <span className="font-display text-lg text-accent-ink tabular-nums">
                {section.number}
              </span>
              <h2 id={`${section.id}-title`} className="font-display text-2xl font-semibold">
                {section.title}
              </h2>
              {section.confidence ? (
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs ${confidenceStyle[section.confidence]}`}
                >
                  Нотолгооны итгэл: {section.confidence}
                </span>
              ) : null}
            </div>
            {section.lead ? (
              <p className="mt-3 max-w-[65ch] text-lg leading-relaxed text-muted text-pretty">
                {section.lead}
              </p>
            ) : null}
            <div className="mt-6 space-y-6">
              {section.blocks.map((block, i) => (
                <ReportBlock key={i} block={block} />
              ))}
            </div>
          </section>
        ))}

        <section id="sources" aria-labelledby="sources-title" className="scroll-mt-6 py-10">
          <h2 id="sources-title" className="font-display text-2xl font-semibold">
            Эх сурвалж
          </h2>
          <ol className="mt-5 space-y-2.5 text-sm">
            {sources.map((s) => (
              <li key={s.id} id={`src-${s.id}`} className="flex scroll-mt-6 gap-3 target:bg-accent-wash">
                <span className="w-6 shrink-0 text-right text-muted tabular-nums">{s.id}.</span>
                <span className="min-w-0">
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="break-words underline decoration-line underline-offset-4 hover:decoration-accent"
                  >
                    {s.title}
                  </a>
                  {s.note ? <span className="block text-xs text-muted">{s.note}</span> : null}
                </span>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <nav aria-label="Агуулга" className="no-print hidden xl:block">
        <div className="sticky top-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">Агуулга</p>
          <ol className="mt-3 space-y-1 border-l border-line text-sm">
            {sections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="-ml-px block border-l border-transparent py-1 pl-3 text-muted transition hover:border-accent hover:text-ink"
                >
                  <span className="tabular-nums">{s.number}.</span> {s.title}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#sources"
                className="-ml-px block border-l border-transparent py-1 pl-3 text-muted transition hover:border-accent hover:text-ink"
              >
                Эх сурвалж
              </a>
            </li>
          </ol>
        </div>
      </nav>
    </div>
  );
}
