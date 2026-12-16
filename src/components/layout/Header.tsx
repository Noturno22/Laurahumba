"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { siteConfig } from "@/lib/config";
import { useContent, useLocalizedHref } from "@/i18n/provider";
import { BrandIcon } from "@/components/icons/BrandIcon";
import { Button } from "@/components/ui/Button";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function Header() {
  const pathname = usePathname();
  const { dict, locale } = useContent();
  const href = useLocalizedHref();
  const isHome = pathname === `/${locale}`;
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#inicio");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const ids = dict.nav.map((item) => item.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome, dict, locale]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isSectionActive = (itemHref: string) =>
    itemHref.startsWith("#")
      ? active === itemHref
      : pathname.startsWith(`/${locale}${itemHref}`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-ink/95 backdrop-blur-md"
          : "bg-gradient-to-b from-ink/90 to-transparent"
      }`}
    >
      <div className="container-x flex h-24 items-center justify-between gap-4 lg:h-28">
        <Link
          href={href("#inicio")}
          className="group flex items-center"
          aria-label={dict.brand.name}
          onClick={() => setOpen(false)}
        >
          <Image
            src={dict.brand.logo}
            alt={dict.brand.name}
            width={400}
            height={160}
            priority
            className="h-12 w-auto sm:h-14 lg:h-16"
          />
        </Link>

        <nav
          className="ml-6 mr-auto hidden items-center gap-1 xl:flex xl:ml-12"
          aria-label={dict.ui.navPrimary}
        >
          {dict.nav.map((item) => {
            const isActive = isSectionActive(item.href);
            return (
              <Link
                key={item.href}
                href={href(item.href)}
                className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? "text-gold-light" : "text-white/85 hover:text-gold-light"
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-3 -bottom-1 h-0.5 bg-gold transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden flex-col items-end gap-3 xl:flex">
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            {siteConfig.socials.slice(0, 5).map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-white transition-colors hover:text-gold-light"
              >
                <BrandIcon platform={social.platform} className="h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
          <Button
            href={href(dict.hero.listenCta.href)}
            variant="gold"
            className="px-5 py-2.5 text-sm font-semibold"
          >
            {dict.hero.listenCta.label} <span aria-hidden="true">▶</span>
          </Button>
        </div>

        <div className="flex items-center gap-3 xl:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 text-gold-light"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? dict.ui.closeMenu : dict.ui.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <HiX className="h-5 w-5" /> : <HiMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-line bg-ink/98 transition-[max-height,opacity] duration-300 xl:hidden ${
          open ? "max-h-[calc(100dvh-6rem)] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          className="container-x flex flex-col gap-1 py-4"
          aria-label={dict.ui.navMobile}
        >
          {dict.nav.map((item) => (
            <Link
              key={item.href}
              href={href(item.href)}
              onClick={() => setOpen(false)}
              className={`rounded-lg px-4 py-3 text-base font-medium transition-colors ${
                isSectionActive(item.href)
                  ? "bg-gold/10 text-gold-light"
                  : "text-white/90 hover:bg-white/5 hover:text-gold-light"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-4">
            <div className="flex items-center gap-4">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.platform}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-white/75 transition-colors hover:text-gold-light"
                  onClick={() => setOpen(false)}
                >
                  <BrandIcon platform={social.platform} className="h-5 w-5" />
                </a>
              ))}
              <LanguageSwitcher />
            </div>
            <div className="flex items-center gap-3">
              <Button
                href={href(dict.hero.listenCta.href)}
                variant="gold"
                className="px-4 py-2.5 text-xs uppercase tracking-widest"
                onClick={() => setOpen(false)}
              >
                {dict.hero.listenCta.label} <span aria-hidden="true">▶</span>
              </Button>
            </div>
          </div>
        </nav>
      </div>
    </header>
  );
}
