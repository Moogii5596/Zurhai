import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { hasSession } from "@/lib/auth";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Нэвтрэх" };

export const instant = false;

export default async function LoginPage() {
  if (await hasSession()) redirect("/admin");

  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-4">
      <div className="w-full max-w-sm rounded-2xl border border-line bg-surface p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-ink">
          Зурхай · Админ
        </p>
        <h1 className="mt-2 font-display text-2xl font-semibold text-ink">
          Удирдлагын самбарт нэвтрэх
        </h1>
        <LoginForm />
      </div>
    </main>
  );
}
