/** Cuadrícula de cuadrados que se encienden y apagan (fondo de la portada). Determinista para no romper la hidratación. */
export default function Tiles() {
  const COLS = 28, ROWS = 7;
  const celdas = Array.from({ length: COLS * ROWS }, (_, i) => { const r = (i * 9301 + 49297) % 233280 / 233280; return { i, on: r > 0.62, d: (r * 7).toFixed(2), o: (0.35 + r * 0.65).toFixed(2) }; });
  return (
    <div className="af-tiles" aria-hidden>
      {celdas.map((c) => <i key={c.i} className={c.on ? "on" : ""} style={c.on ? { animationDelay: `${c.d}s`, ["--o" as string]: c.o } : undefined} />)}
    </div>
  );
}
