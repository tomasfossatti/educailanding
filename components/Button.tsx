import Link from "next/link";
import type { ReactNode } from "react";
import { NEW_TAB_LABEL } from "@/content/site";
import { ArrowRight, ArrowUpRight } from "./Icons";

type ButtonProps = {
  href: string;
  variant?: "primary" | "secondary";
  size?: "default" | "large";
  className?: string;
  children: ReactNode;
};

function isExternal(href: string) {
  return /^https?:\/\//.test(href);
}

/** Aviso para lectores de pantalla en enlaces que abren otra pestaña. */
function NewTab() {
  return <span className="visually-hidden"> {NEW_TAB_LABEL}</span>;
}

export function Button({ href, variant = "primary", size = "default", className, children }: ButtonProps) {
  const classes = [
    "button",
    variant === "secondary" ? "button--secondary" : "",
    size === "large" ? "button--large" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  if (href.startsWith("mailto:")) {
    return (
      <a className={classes} href={href}>
        {children}
      </a>
    );
  }

  if (isExternal(href)) {
    return (
      <a className={classes} href={href} target="_blank" rel="noopener">
        {children}
        <ArrowUpRight className="button__icon" />
        <NewTab />
      </a>
    );
  }

  return (
    <Link className={classes} href={href}>
      {children}
    </Link>
  );
}

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  if (isExternal(href)) {
    return (
      <a className="text-link text-link--external" href={href} target="_blank" rel="noopener">
        {children}
        <ArrowUpRight className="text-link__icon" />
        <NewTab />
      </a>
    );
  }
  return (
    <Link className="text-link" href={href}>
      {children}
      <ArrowRight className="text-link__icon" />
    </Link>
  );
}
