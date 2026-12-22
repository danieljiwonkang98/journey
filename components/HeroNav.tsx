"use client";

import HeroNavLogo from "@/components/HeroNavLogo";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  {
    label: "PORTFOLIO",
    href: "/works",
    hoverClass: "hover:text-[#E2838C]",
    activeClass: "text-[#E2838C]",
    isActive: (pathname: string) => pathname.startsWith("/works"),
  },
  {
    label: "WHO WE ARE",
    href: "/#studio",
    hoverClass: "hover:text-[#2D91F3]",
    activeClass: "text-[#2D91F3]",
    isActive: () => false,
  },
] as const;

export default function HeroNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed top-4 left-1/2 z-50 w-[calc(100vw-2rem)] max-w-[440px] -translate-x-1/2 sm:top-6 md:w-auto md:max-w-[calc(100vw-2rem)]">
      <div className="glass-nav flex items-center justify-between py-1.5 pr-1.5 pl-4 md:justify-start md:pl-5">
        <HeroNavLogo />

        <div className="contents md:ml-4 md:flex md:items-center md:gap-6">
          {NAV_LINKS.map((link) => {
            const active = link.isActive(pathname);

            return (
              <Link
                key={link.label}
                href={link.href}
                className={`type-nav flex h-11 items-center whitespace-nowrap transition-colors duration-300 md:block md:h-auto ${link.hoverClass} ${
                  active ? link.activeClass : "text-white"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <Link
          href="mailto:daniel@startjourney.today"
          aria-label="Contact us"
          className="type-nav flex h-11 items-center justify-center gap-1 rounded-[48px] bg-black px-3.5 whitespace-nowrap text-white transition-colors duration-300 hover:text-[#F4E654] md:ml-4 md:h-12 md:gap-2 md:px-5"
        >
          <span>
            CONTACT<span className="hidden md:inline"> US</span>
          </span>
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden
            className="size-4 shrink-0 max-[359px]:hidden md:size-5"
          >
            <path
              d="M5 15.8334L15.8333 5M5.43333 5H15.8333V15.4"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </nav>
  );
}
