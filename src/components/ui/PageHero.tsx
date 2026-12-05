import type { ReactNode } from "react";
import { Rich } from "@/components/ui/Rich";

export function PageHero({
  eyebrow,
  title,
  body,
  breadcrumbs,
  children,
}: {
  eyebrow: string;
  title: string;
  body?: string;
  breadcrumbs?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="wrap pb-6 pt-8 md:pb-10 md:pt-12">
      {breadcrumbs && <div className="mb-4">{breadcrumbs}</div>}
      <p className="badge">{eyebrow}</p>
      <Rich as="h1" text={title} className="display-xl mt-4 max-w-4xl" />
      {body && <p className="mt-4 max-w-2xl text-lg">{body}</p>}
      {children}
    </header>
  );
}
