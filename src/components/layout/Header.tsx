"use client";
import Link from "next/link";
import { useState } from "react";

const nav = [
  { href: "/products", label: "Products" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "Articles" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur border-b border-slate-200 dark:bg-slate-900/70 dark:border-slate-700">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="font-bold text-slate-900 dark:text-white text-lg">MissionMB</Link>
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          {nav.map(i => (
            <Link key={i.href} href={i.href} className="text-slate-700 dark:text-slate-200 hover:text-primary-600">
              {i.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3">
          <a href="https://design.missionmb.com/" className="hidden sm:inline-block rounded-md bg-slate-900 text-white px-4 py-2 text-sm font-semibold hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 transition">3D Designer</a>
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSey_S6suzMtHCU_d5SZ6RzlOzIR-dzaSilhPSK000GCu3WKDQ/viewform" className="rounded-md bg-primary-600 text-white px-4 py-2 text-sm font-semibold hover:bg-primary-500 transition">Free Quote</a>
          <button onClick={() => setOpen(o => !o)} className="md:hidden inline-flex items-center justify-center rounded-md border border-slate-300 dark:border-slate-600 px-3 py-2 text-slate-700 dark:text-slate-200">
            <span className="sr-only">Toggle menu</span>
            <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 6h14M3 12h14M3 18h14" />
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 pb-4 space-y-2">
          {nav.map(i => (
            <Link key={i.href} href={i.href} className="block py-2 text-sm font-medium text-slate-700 dark:text-slate-200" onClick={() => setOpen(false)}>
              {i.label}
            </Link>
          ))}
          <a href="tel:+13219775059" className="block py-2 text-sm font-semibold text-primary-600">(321) 977-5059</a>
        </div>
      )}
    </header>
  );
}
