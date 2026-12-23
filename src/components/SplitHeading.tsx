import type { ReactNode } from "react";

export default function SplitHeading({
  text,
  as: Tag = "h2",
  className = "",
  highlight,
}: {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  highlight?: string;
}) {
  const words = text.split(" ");
  const renderWord = (w: string): ReactNode =>
    highlight && w.toLowerCase().includes(highlight.toLowerCase()) ? (
      <span className="text-[#38bdf8]">{w}</span>
    ) : (
      w
    );

  return (
    <Tag className={`split ${className}`}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`} className="word">
          <span style={{ ["--d" as string]: `${Math.min(i * 42, 420)}ms` }}>{renderWord(w)}</span>
        </span>
      ))}
    </Tag>
  );
}
