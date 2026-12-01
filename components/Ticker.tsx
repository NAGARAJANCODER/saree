import { ticker } from "@/lib/data";

export function Ticker() {
  const run = (hidden: boolean) => (
    <div className="ticker-run" aria-hidden={hidden}>
      {ticker.map(([label, text]) => (
        <span key={label} className="ticker-item">
          <span className="ticker-diamond">◆</span>
          <b>{label}</b> {text}
        </span>
      ))}
    </div>
  );
  return (
    <div className="ticker" role="marquee" aria-label="NOOLAM highlights">
      <div className="ticker-track">
        {run(false)}
        {run(true)}
      </div>
    </div>
  );
}
