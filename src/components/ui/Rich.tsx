import type { ElementType } from "react";

/** Renders copy with `*words*` as brand-coloured emphasis. A `|` is treated as a plain space. */
export function Rich({ text, as, className = "" }: { text: string; as?: ElementType; className?: string }) {
  const Tag = as ?? "span";
  return (
    <Tag className={className}>
      {text
        .replaceAll("|", " ")
        .split("*")
        .map((part, index) => (index % 2 === 1 ? <em key={index}>{part}</em> : part))}
    </Tag>
  );
}
