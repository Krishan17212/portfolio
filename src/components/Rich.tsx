/** Renders a string where **double asterisks** mark bold text. */
export default function Rich({ text, boldClass = "font-semibold text-fg" }: { text: string; boldClass?: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") ? (
          <b key={i} className={boldClass}>
            {part.slice(2, -2)}
          </b>
        ) : (
          part
        ),
      )}
    </>
  );
}
