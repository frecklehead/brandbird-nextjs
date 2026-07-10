"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import WhatsAppButton from "./WhatsAppButton";

const LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/website-packages", label: "Website Packages" },
  { href: "/marketing-packages", label: "Marketing Packages" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="container-bb">
        <div
          className={`flex items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 ${
            scrolled ? "glass shadow-glass" : "bg-transparent"
          }`}
        >
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/Brand%20Bird.svg"
              alt="Brandbird"
              className="h-9 w-28 object-contain"
              aria-hidden="false"
            />
            <span className="sr-only">Brandbird</span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-red ${
                  pathname === link.href ? "text-red" : "text-ink/80"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-full bg-red px-7 py-3 text-xs font-bold uppercase tracking-[0.08em] text-cream transition-transform hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(229,9,19,0.4)]"
            >
              Take Flight →
            </Link>
          </div>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-full glass lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <div className="relative h-4 w-5">
              <span
                className={`absolute left-0 h-[2px] w-5 bg-ink transition-all duration-300 ${
                  open ? "top-[7px] rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-[2px] w-5 bg-ink transition-opacity duration-300 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-[2px] w-5 bg-ink transition-all duration-300 ${
                  open ? "top-[7px] -rotate-45" : "top-[14px]"
                }`}
              />
            </div>
          </button>
        </div>

        <div
          className={`mt-2 overflow-hidden rounded-3xl glass shadow-glass transition-all duration-400 lg:hidden ${
            open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col gap-1 p-4">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink/85 hover:bg-red/5 hover:text-red"
              >
                {link.label}
              </Link>
            ))}
            <WhatsAppButton className="mt-2 w-full" />
          </nav>
        </div>
      </div>
    </header>
  );
}
