"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const live = [
  { href: "/admin", label: "Хянах самбар" },
  { href: "/admin/research", label: "Судалгааны тайлан" },
];

const planned = ["Контент", "Хэрэглэгчид", "Төлбөр", "Тохиргоо"];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Админ цэс" className="px-3 pb-3 lg:pb-0">
      <ul className="flex gap-1 overflow-x-auto lg:block lg:space-y-1">
        {live.map((item) => {
          const active = pathname === item.href;
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`block rounded-lg px-3 py-2 text-sm transition ${
                  active
                    ? "bg-night-soft font-medium text-white"
                    : "hover:bg-night-soft/60 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 hidden px-3 text-[0.7rem] uppercase tracking-[0.16em] text-night-ink/60 lg:block">
        Төлөвлөгдсөн
      </p>
      <ul className="mt-2 hidden space-y-1 lg:block">
        {planned.map((label) => (
          <li
            key={label}
            className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-night-ink/50"
          >
            {label}
            <span className="text-[0.65rem] uppercase tracking-wider">удахгүй</span>
          </li>
        ))}
      </ul>
    </nav>
  );
}
