/* eslint-disable @next/next/no-img-element */
type Chip = { f: string; x: string; y: string; t?: number; d?: number };
const L: Record<string, { izq: Chip[]; der: Chip[]; aros?: boolean; puntos?: boolean }> = {
  hero: {
    aros: true, puntos: true,
    izq: [{ f: "WhatsApp_Logo_green.svg.png", x: "3%", y: "16%", t: 56 }, { f: "ChatGPT-Logo.svg.png", x: "9%", y: "44%", t: 48, d: 1 }, { f: "googlesheetslogo.png", x: "2.5%", y: "70%", t: 52, d: 2 }, { f: "clickuplogo.png", x: "8%", y: "90%", t: 42, d: 3 }],
    der: [{ f: "n8n-icon.webp", x: "91%", y: "14%", t: 56, d: .5 }, { f: "Notion-logo.svg.png", x: "95%", y: "40%", t: 48, d: 1.5 }, { f: "Telegram_2019_Logo.svg.png", x: "90%", y: "66%", t: 52, d: 2.5 }, { f: "Google_Drive_icon_2020.svg.png", x: "95%", y: "90%", t: 42, d: 3.5 }],
  },
  suave: {
    puntos: true,
    izq: [{ f: "Zapier-logo.png", x: "3%", y: "12%", t: 46 }, { f: "metalogo.jpg", x: "7%", y: "70%", t: 40, d: 1.5 }],
    der: [{ f: "claude-logo.png", x: "93%", y: "18%", t: 46, d: .8 }, { f: "stripelogo.png", x: "89%", y: "74%", t: 40, d: 2 }],
  },
  agenda: {
    puntos: true, aros: true,
    izq: [{ f: "WhatsApp_Logo_green.svg.png", x: "4%", y: "20%", t: 50 }, { f: "googlesheetslogo.png", x: "9%", y: "60%", t: 44, d: 1.2 }],
    der: [{ f: "n8n-icon.webp", x: "92%", y: "24%", t: 50, d: .6 }, { f: "ChatGPT-Logo.svg.png", x: "88%", y: "64%", t: 44, d: 1.8 }],
  },
};
/** Decoración a los costados (aros que giran con un satélite, puntos y iconos de herramientas flotando), como en automatizacionesn8n.com. */
export default function Lados({ v = "suave" }: { v?: "hero" | "suave" | "agenda" }) {
  const c = L[v];
  return (
    <div className="af-lados" aria-hidden>
      {c.puntos ? <><i className="af-pts af-pts-i" /><i className="af-pts af-pts-d" /></> : null}
      {c.aros ? [760, 1080, 1400].map((s, k) => (
        <span key={s} className="af-aro" style={{ width: s, height: s, animationDuration: `${60 + k * 30}s`, animationDirection: k % 2 ? "reverse" : "normal" }}><i className="af-sat" style={{ animationDelay: `${k * -3}s` }} /></span>
      )) : null}
      {[...c.izq, ...c.der].map((x, k) => (
        <span key={k} className="af-lchip" style={{ left: x.x, top: x.y, width: x.t ?? 48, height: x.t ?? 48, animationDelay: `${x.d ?? 0}s` }}>
          <img src={`/icons/${x.f}`} alt="" width={Math.round((x.t ?? 48) * 0.56)} height={Math.round((x.t ?? 48) * 0.56)} />
        </span>
      ))}
    </div>
  );
}
