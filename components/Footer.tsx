import Link from "next/link";
import {
  EMAIL,
  FOOTER,
  FOOTER_NAV_LABEL,
  INSTAGRAM_URL,
  NAV_LINKS,
  NEW_TAB_LABEL,
  PERSONAL_SITE_URL,
} from "@/content/site";
import { Wordmark } from "./Wordmark";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__top">
          <Wordmark as="span" />
          <nav aria-label={FOOTER_NAV_LABEL}>
            <ul className="site-footer__nav">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="site-footer__bottom">
          <p className="site-footer__credit">
            {FOOTER.before}
            <a href={PERSONAL_SITE_URL} target="_blank" rel="noopener me">
              {FOOTER.name}
              <span className="visually-hidden"> {NEW_TAB_LABEL}</span>
            </a>
            {FOOTER.after}
          </p>
          <ul className="site-footer__links">
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener">
                Instagram
                <span className="visually-hidden"> {NEW_TAB_LABEL}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
