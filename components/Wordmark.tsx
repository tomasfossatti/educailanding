import Link from "next/link";
import { SITE_NAME } from "@/content/seo";
import { ROUTES } from "@/content/site";

/** Marca de Educai: el ícono del sitio y el nombre. En el header es un enlace al inicio. */
export function Wordmark({ as = "link" }: { as?: "link" | "span" }) {
  const size = as === "link" ? 24 : 20;
  const content = (
    <>
      <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false">
        <rect width="64" height="64" rx="14" fill="var(--brand)" />
        <path d="M21 16h23v7H29v6h13v7H29v5h15v7H21z" fill="var(--on-brand)" />
      </svg>
      {SITE_NAME}
    </>
  );

  if (as === "span") {
    return <span className="wordmark">{content}</span>;
  }

  return (
    <Link href={ROUTES.inicio} className="wordmark">
      {content}
    </Link>
  );
}
