interface MarqueeProps {
  items: string[];
  className?: string;
}

export default function Marquee({ items, className = "" }: MarqueeProps) {
  const loop = [...items, ...items];

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className}`} aria-hidden="true">
      <div className="marquee-track">
        {loop.map((item, i) => (
          <span key={i} className="mx-6 font-display text-2xl text-ink/70 sm:text-3xl">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
