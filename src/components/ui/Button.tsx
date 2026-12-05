import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-center text-[0.9375rem] font-semibold transition-colors duration-200 ease-soft";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent shadow-soft hover:bg-accent-strong",
  secondary: "border border-hairline bg-white text-ink shadow-soft hover:border-accent hover:text-accent",
  ghost: "text-ink underline-offset-4 hover:underline",
};

export function buttonClass(variant: Variant = "primary", extra = ""): string {
  return `${base} ${variants[variant]} ${extra}`;
}

/** Internal links use next/link; tel:, mailto: and https: links render as plain anchors. */
export function LinkButton({
  href,
  variant = "primary",
  className = "",
  children,
  external = false,
  ...rest
}: { href: string; variant?: Variant; className?: string; children: ReactNode; external?: boolean } & Omit<
  ComponentProps<"a">,
  "href"
>) {
  const classes = buttonClass(variant, className);
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {children}
    </a>
  );
}
