/** Ilustraciones isométricas azules (capas, cubos, rejilla) para las tarjetas. */
export default function Iso({ v }: { v: number }) {
  const rombo = (cy: number, o: number, w = 46) => <path key={cy} d={`M60 ${cy - w / 2} ${60 + w} ${cy} 60 ${cy + w / 2} ${60 - w} ${cy}Z`} fill={`rgba(31,94,255,${o})`} stroke="#1f5eff" strokeWidth="1" />;
  const cubo = (x: number, y: number) => (<g key={`${x}${y}`}><path d={`M${x} ${y} ${x + 16} ${y + 8} ${x} ${y + 16} ${x - 16} ${y + 8}Z`} fill="#bcd0ff" stroke="#1f5eff" /><path d={`M${x - 16} ${y + 8} ${x} ${y + 16} ${x} ${y + 32} ${x - 16} ${y + 24}Z`} fill="#6f97ff" stroke="#1f5eff" /><path d={`M${x + 16} ${y + 8} ${x} ${y + 16} ${x} ${y + 32} ${x + 16} ${y + 24}Z`} fill="#3b6dff" stroke="#1f5eff" /></g>);
  return (
    <svg viewBox="0 0 120 100" className="af-isosvg" aria-hidden>
      {v === 0 && [70, 56, 42].map((y, k) => rombo(y, 0.1 + k * 0.1))}
      {v === 1 && [cubo(60, 16), cubo(36, 40), cubo(84, 40)]}
      {v === 2 && [0, 1, 2].flatMap((a) => [0, 1, 2].map((b) => <path key={`${a}${b}`} d={`M${60 + (a - b) * 18} ${30 + (a + b) * 9} ${60 + (a - b) * 18 + 16} ${38 + (a + b) * 9} ${60 + (a - b) * 18} ${46 + (a + b) * 9} ${60 + (a - b) * 18 - 16} ${38 + (a + b) * 9}Z`} fill="rgba(31,94,255,.14)" stroke="#1f5eff" strokeWidth="1" />))}
    </svg>
  );
}
