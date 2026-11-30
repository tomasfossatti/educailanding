"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FORM_URL, MENU_LABEL, NAV_CTA, NAV_LINKS } from "@/content/site";
import { Button } from "./Button";
import { Wordmark } from "./Wordmark";

/**
 * Header fijo. Por debajo de 1024 px los enlaces pasan a un menú desplegable.
 * Sin JavaScript (antes de hidratar) los enlaces se muestran en una segunda fila.
 */
export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // El menú se cierra al cambiar de página.
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }

    function onPointerDown(event: PointerEvent) {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <header ref={headerRef} className="site-header" data-menu={ready ? "ready" : undefined}>
      <div className="container site-header__bar">
        <Wordmark />
        <nav aria-label="Principal" className="site-nav">
          <ul className="site-nav__links" id="menu-principal" data-open={open || undefined}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="nav-link"
                  aria-current={pathname === link.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="site-nav__cta-mobile">
              <Button href={FORM_URL} size="large">
                {NAV_CTA}
              </Button>
            </li>
          </ul>
        </nav>
        <Button href={FORM_URL} className="site-header__cta">
          {NAV_CTA}
        </Button>
        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((value) => !value)}
        >
          {MENU_LABEL}
        </button>
      </div>
    </header>
  );
}
