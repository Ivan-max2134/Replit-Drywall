import { Fragment } from "react";

const PHONE_RE = /\(720\)\s*885-2838/g;

export function LinkifyPhone({ text }: { text: string }) {
  const parts = text.split(PHONE_RE);
  const matches = text.match(PHONE_RE);

  if (!matches) return <>{text}</>;

  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          {part}
          {i < matches.length && (
            <a href="tel:+17208852838" className="text-accent hover:underline">
              {matches[i]}
            </a>
          )}
        </Fragment>
      ))}
    </>
  );
}
