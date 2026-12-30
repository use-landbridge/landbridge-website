"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { NAV_ITEMS, WHOLESALER_NAV_ITEMS } from "@/lib/constants";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";

/**
 * Two bars. The first sits on the page's top image and scrolls away with it. Once it is out of view,
 * the dark bar slides down from the top edge. The phone menu always opens in the dark bar.
 */
export default function Header() {
  const [pastTop, setPastTop] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const forWholesalers = pathname === "/wholesalers";
  // Terms and Privacy open straight into text, so their bar stays at the very top.
  const hasTopImage = pathname === "/" || forWholesalers;
  const navItems = forWholesalers ? WHOLESALER_NAV_ITEMS : NAV_ITEMS;
  // Section links only exist on the home and wholesaler pages.
  const link = (href: string) =>
    href.startsWith("#") && pathname !== "/" && !forWholesalers
      ? `/${href}`
      : href;
  const cta = forWholesalers ? "Submit a deal" : "Get an offer";

  const topBar = useRef<HTMLElement>(null);
  const darkToggle = useRef<HTMLButtonElement>(null);
  const showDark = pastTop || mobileOpen;

  useEffect(() => {
    const el = topBar.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setPastTop(!entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Opening the menu swaps bars, so keep the keyboard on the button that closes it.
  useEffect(() => {
    if (!mobileOpen) return;
    // The dark bar can't take focus until its slide-in has started.
    const timer = setTimeout(() => darkToggle.current?.focus({ preventScroll: true }), 50);
    return () => clearTimeout(timer);
  }, [mobileOpen]);

  const barContents = (
    <>
      <Link href="/" aria-label="Landbridge home">
        <Image
          src="/images/landbridge-logo-white.png"
          alt="Landbridge"
          width={283}
          height={32}
          priority
          className="h-auto w-[200px] 2xl:w-[283px]"
        />
      </Link>

      <ul className="hidden items-center gap-7 xl:flex 2xl:gap-12 min-[2000px]:ml-[310px] min-[2000px]:mr-auto min-[2000px]:gap-20">
        {navItems.map((item) => (
          <li key={item.href}>
            <a
              href={link(item.href)}
              className="font-body text-sm font-semibold uppercase tracking-[2px] text-white transition-colors hover:text-white/70"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      <div className="hidden xl:block">
        <Button
          href={link("#contact")}
          variant="outline"
          className="!h-[60px] !px-6 !text-sm 2xl:!h-[66px]"
        >
          {cta}
        </Button>
      </div>
    </>
  );

  return (
    <header>
      <nav
        ref={topBar}
        aria-label="Main"
        inert={showDark}
        className={`absolute inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-6 md:px-10 lg:px-[115px] ${
          hasTopImage ? "md:mx-10 md:mt-10 lg:mt-[142px] lg:py-0" : ""
        }`}
      >
        {barContents}
        <button
          onClick={() => setMobileOpen(true)}
          className="p-2 text-white xl:hidden"
          aria-label="Open menu"
          aria-expanded={false}
        >
          <Icon icon={faBars} className="h-6" />
        </button>
      </nav>

      <div
        inert={!showDark}
        className={`fixed inset-x-0 top-0 z-50 bg-bg-primary shadow-lg transition-[translate,opacity,visibility] duration-300 ease-out motion-reduce:translate-y-0 ${
          showDark ? "visible translate-y-0 opacity-100" : "invisible -translate-y-full opacity-0"
        }`}
      >
        <nav
          aria-label="Main, pinned"
          className="flex items-center justify-between px-6 py-3 md:px-10 lg:px-[115px]"
        >
          {barContents}
          <button
            ref={darkToggle}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 text-white xl:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            <Icon icon={mobileOpen ? faXmark : faBars} className="h-6" />
          </button>
        </nav>

        {mobileOpen && (
          <div className="border-t border-white/10 xl:hidden">
            <ul className="flex flex-col gap-1 px-6 py-4">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={link(item.href)}
                    onClick={() => setMobileOpen(false)}
                    className="block px-2 py-3 font-body text-sm font-semibold uppercase tracking-[2px] text-white hover:text-white/70"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <Button
                  href={link("#contact")}
                  className="w-full !h-14"
                >
                  {cta}
                </Button>
              </li>
            </ul>
          </div>
        )}
      </div>
    </header>
  );
}
