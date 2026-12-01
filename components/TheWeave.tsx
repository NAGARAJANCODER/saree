import { Lotus } from "./icons";

const STEPS = [
  { n: "01", t: "Mulberry silk", d: "Three-ply silk from Karnataka, dyed in small lots so every colour carries a little of its weaver." },
  { n: "02", t: "Pure zari", d: "Silver-core thread dipped in gold, woven into temple, rudraksh and mango borders." },
  { n: "03", t: "Korvai loom", d: "Body and border woven separately and interlocked by hand, so the border never lifts." },
  { n: "04", t: "Finished by hand", d: "Every pallu is knotted, checked and pressed in Kanchipuram before it reaches you." },
];

export function TheWeave() {
  return (
    <section id="weave" data-nav="weave" className="weave" aria-labelledby="weave-title">
      <div className="weave-inner">
        <p className="eyebrow gold">THE WEAVE</p>
        <h2 id="weave-title" className="display light">
          One saree, <span className="gold">four hands,</span> forty days.
        </h2>
        <ol className="weave-steps">
          {STEPS.map((s) => (
            <li key={s.n}>
              <span className="weave-n">{s.n}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="store-card">
          <div>
            <p className="eyebrow gold">VISIT THE STORE</p>
            <p className="store-addr">
              NOOLAM Silk House
              <br />
              Gandhi Road, Kanchipuram, Tamil Nadu
            </p>
            <p className="store-hours">Open daily · 9:30 am – 9:00 pm</p>
          </div>
          <a className="btn btn-gold btn-lg" href="https://maps.google.com/?q=Gandhi+Road+Kanchipuram" target="_blank" rel="noreferrer">
            Get directions
          </a>
        </div>
      </div>

      <footer className="footer">
        <span className="footer-logo">
          <Lotus size={22} /> NOOLAM
        </span>
        <span>Kanchipuram Silk · Demo storefront</span>
        <span>© {new Date().getFullYear()} NOOLAM</span>
      </footer>
    </section>
  );
}
