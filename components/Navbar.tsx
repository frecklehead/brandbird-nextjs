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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"
        }`}
    >
      <div className="container-bb">
        <div
          className={`flex items-center justify-between rounded-full px-6 py-3 transition-all duration-500 ${scrolled ? "bg-white/90 backdrop-blur-md border border-[#E5E5E5] shadow-sm" : "bg-transparent"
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
                className={`text-sm font-medium transition-colors hover:text-red ${pathname === link.href ? "text-red" : "text-black"
                  }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link
              href="/contact"
              className="btn-primary py-2.5 px-6"
            >
              Take Flight →
            </Link>
          </div>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 border border-[#E5E5E5] shadow-sm lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <div className="relative h-4 w-5">
              <span
                className={`absolute left-0 h-[2px] w-5 bg-black transition-all duration-300 ${open ? "top-[7px] rotate-45" : "top-0"
                  }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-[2px] w-5 bg-black transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"
                  }`}
              />
              <span
                className={`absolute left-0 h-[2px] w-5 bg-black transition-all duration-300 ${open ? "top-[7px] -rotate-45" : "top-[14px]"
                  }`}
              />
            </div>
          </button>
        </div>

        <div
          className={`mt-2 overflow-hidden rounded-3xl bg-white/95 backdrop-blur-md border border-[#E5E5E5] shadow-sm transition-all duration-400 lg:hidden ${open ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
            }`}
        >
          <nav className="flex flex-col gap-1 p-4">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-black hover:bg-red/5 hover:text-red"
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
