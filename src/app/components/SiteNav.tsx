"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const links = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "booking", label: "Book" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
] as const;

export default function SiteNav() {
  const [active, setActive] = useState<string | null>(null);

  // Highlight the section crossing a band just below the sticky nav. Nothing is
  // active while the hero is on screen.
  useEffect(() => {
    const visible = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        setActive(links.find((l) => visible.has(l.id))?.id ?? null);
      },
      { rootMargin: "-100px 0px -60% 0px" },
    );
    for (const { id } of links) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Main navigation"
      className="sticky top-0 z-50 border-b border-border bg-sage-light/80 backdrop-blur-sm"
    >
      <div className="mx-auto flex h-[80px] max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#" aria-label="Cori Lucas — return to top">
          <Image
            src="/images/logo_transparent.png"
            alt="Cori Lucas logo"
            width={68}
            height={68}
            className="my-2 h-12 w-auto sm:m-2 sm:h-16"
          />
        </a>
        <ul
          className="flex list-none gap-4 text-sm text-foreground sm:gap-8 sm:text-xl"
          role="list"
        >
          {links.map(({ id, label }) => {
            const isActive = active === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={
                    "border-b-2 pb-1 transition-colors " +
                    (isActive ? "border-sage text-sage" : "border-transparent hover:text-sage")
                  }
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
