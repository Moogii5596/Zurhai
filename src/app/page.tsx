import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-night px-6 text-white">
      <div className="max-w-xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Тун удахгүй
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-balance sm:text-5xl">
          Монгол зурхай, мэргэ төлөг
        </h1>
        <p className="mt-5 text-night-ink text-pretty">
          Билгийн тооллын хуанли, өдрийн зурхай, хувийн дэлгэрэнгүй тайлан.
          Сайт бэлтгэгдэж байна.
        </p>
        <Link
          href="/admin"
          className="mt-8 inline-block rounded-lg border border-night-line px-4 py-2 text-sm text-night-ink transition hover:border-accent hover:text-white"
        >
          Админ хэсэг
        </Link>
      </div>
    </main>
  );
}
