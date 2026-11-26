import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { reportMeta, sections, sources } from "@/content/research";

const modules = [
  { name: "Судалгааны тайлан", state: "Бэлэн", href: "/admin/research" },
  { name: "Контент удирдлага", state: "Төлөвлөгдсөн" },
  { name: "Хэрэглэгчид", state: "Төлөвлөгдсөн" },
  { name: "Төлбөр, захиалга", state: "Төлөвлөгдсөн" },
];

export default async function AdminHome() {
  await requireAdmin();
  const next = sections.find((s) => s.id === "next");
  const callout = next?.blocks.find((b) => b.type === "callout");

  return (
    <main className="mx-auto max-w-5xl px-5 py-8 sm:px-8 lg:py-12">
      <h1 className="font-display text-3xl font-semibold">Хянах самбар</h1>
      <p className="mt-2 text-muted">
        Төсөл судалгааны шатанд байна. Сайтын бусад хэсэг хараахан хийгдээгүй.
      </p>

      <Link
        href="/admin/research"
        className="mt-8 block rounded-2xl bg-night p-6 text-white transition hover:bg-night-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:p-8"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          Судалгааны тайлан · хувилбар {reportMeta.version} · {reportMeta.date}
        </p>
        <h2 className="mt-3 font-display text-2xl font-semibold text-balance">
          {reportMeta.title}
        </h2>
        <p className="mt-2 text-night-ink">{reportMeta.subtitle}</p>
        <p className="mt-5 text-sm text-night-ink">
          {sections.length} бүлэг · {sources.length} эх сурвалж ·{" "}
          <span className="text-white underline underline-offset-4">Унших</span>
        </p>
      </Link>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-line bg-surface p-6">
          <h2 className="font-semibold">Модулиуд</h2>
          <ul className="mt-4 divide-y divide-line">
            {modules.map((m) => (
              <li key={m.name} className="flex items-center justify-between gap-4 py-3 text-sm">
                {m.href ? (
                  <Link href={m.href} className="font-medium underline-offset-4 hover:underline">
                    {m.name}
                  </Link>
                ) : (
                  <span className="text-muted">{m.name}</span>
                )}
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs ${
                    m.href ? "bg-accent-wash text-accent-ink" : "bg-sunken text-muted"
                  }`}
                >
                  {m.state}
                </span>
              </li>
            ))}
          </ul>
        </section>

        {callout && callout.type === "callout" ? (
          <section className="rounded-2xl border border-line bg-surface p-6">
            <h2 className="font-semibold">{callout.title}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted">{callout.text}</p>
          </section>
        ) : null}
      </div>
    </main>
  );
}
