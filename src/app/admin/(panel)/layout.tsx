import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { logout } from "../login/actions";
import { AdminNav } from "@/components/admin-nav";

export const metadata: Metadata = {
  title: { default: "Админ", template: "%s · Зурхай админ" },
  robots: { index: false, follow: false },
};

// Нэвтрэлтийг шалгаж дуустал хуудсыг илгээхгүй: админ хэсэгт урьдчилсан бүрхүүл хэрэггүй.
export const instant = false;

export default async function PanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireAdmin();

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="no-print bg-night text-night-ink lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col">
        <div className="flex items-center justify-between gap-4 px-5 py-4 lg:block lg:py-6">
          <Link href="/admin" className="block">
            <span className="font-display text-xl font-semibold text-white">
              Зурхай
            </span>
            <span className="ml-2 text-xs uppercase tracking-[0.16em] text-accent">
              Админ
            </span>
          </Link>
          <form action={logout} className="lg:hidden">
            <button className="rounded-md border border-night-line px-3 py-1.5 text-xs hover:text-white">
              Гарах
            </button>
          </form>
        </div>
        <AdminNav />
        <form action={logout} className="mt-auto hidden p-4 lg:block">
          <button className="w-full rounded-lg border border-night-line px-3 py-2 text-sm transition hover:border-accent hover:text-white">
            Гарах
          </button>
        </form>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
