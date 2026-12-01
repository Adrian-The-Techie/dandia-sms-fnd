/** Renders `text`, wrapping the first occurrence of `highlight` in the accent mark. */
export default function Highlighted({ text, highlight }: { text: string; highlight?: string }) {
  const i = highlight ? text.toLowerCase().indexOf(highlight.toLowerCase()) : -1;
  if (!highlight || i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="dx-mark">{text.slice(i, i + highlight.length)}</span>
      {text.slice(i + highlight.length)}
    </>
  );
}
