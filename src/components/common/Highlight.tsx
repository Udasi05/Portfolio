import { Fragment } from "react";

type HighlightProps = {
  text: string;
  phrases?: string[];
  className?: string;
};

const escape = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Bolds the few phrases a reader must catch in a long paragraph, so a quick
 * scan still gives the point. Longest phrase wins, so overlap stays clean.
 */
export function Highlight({
  text,
  phrases = [],
  className = "font-semibold text-ink",
}: HighlightProps) {
  if (phrases.length === 0) return <>{text}</>;

  const ordered = [...phrases].sort((a, b) => b.length - a.length);
  const pattern = new RegExp(`(${ordered.map(escape).join("|")})`, "gi");
  const parts = text.split(pattern);
  const wanted = new Set(phrases.map((phrase) => phrase.toLowerCase()));

  return (
    <>
      {parts.map((part, index) =>
        wanted.has(part.toLowerCase()) ? (
          <strong key={index} className={className}>
            {part}
          </strong>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export default Highlight;
