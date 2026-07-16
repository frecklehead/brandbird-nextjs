import Link from "next/link";
import WhatsAppButton from "./WhatsAppButton";

const columns = [
  {
    title: "Company",
    links: [
      { href: "/projects", label: "Projects" },
      { href: "/services", label: "Services" },
      { href: "/blog", label: "Blog" },
    ],
  },
  {
    title: "Packages",
    links: [
      { href: "/website-packages", label: "Website Packages" },
      { href: "/marketing-packages", label: "Marketing Packages" },
    ],
  },
  {
    title: "Get in touch",
    links: [{ href: "/contact", label: "Contact" }],
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#E5E5E5] bg-white text-black">
      <div className="container-bb relative z-10 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <img
                src="/Brand%20Bird.svg"
                alt="Brandbird"
                className="h-9 w-28 object-contain"
              />
              <span className="sr-only">Brandbird</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-body">
              Nest · Hatch · Fly — Est. 2019. Strategic digital marketing that
              transforms potential into powerful presence.
            </p>
            <p className="mt-3 text-sm font-semibold text-black">+977-9821812699</p>
            <WhatsAppButton className="mt-6" />
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-bold uppercase tracking-wider text-black">
                {col.title}
              </p>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm font-medium text-body transition-colors hover:text-red"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#E5E5E5] pt-8 text-xs font-medium text-body md:flex-row">
          <p>&copy; {new Date().getFullYear()} Brandbird. All rights reserved.</p>
          <p>Built with clarity, speed, and creative execution.</p>
        </div>
      </div>
    </footer>
  );
}
