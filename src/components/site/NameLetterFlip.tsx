type NameLetterFlipProps = {
  text: string;
  className?: string;
};

export function NameLetterFlip({ text, className }: NameLetterFlipProps) {
  return (
    <span className={className}>
      <span className="name-letter-row" key={text}>
        {Array.from(text).map((letter, position) => (
          <span
            key={`${text}-${position}`}
            className="name-letter"
            style={{ animationDelay: `${position * 38}ms` }}
          >
            {letter === " " ? "\u00A0" : letter}
          </span>
        ))}
      </span>
    </span>
  );
}
