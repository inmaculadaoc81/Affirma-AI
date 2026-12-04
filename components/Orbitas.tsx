import { MessageCircle, Mail, FileSpreadsheet, Bot, CalendarDays, Database, Phone, Workflow, Sparkles, ShoppingCart } from "lucide-react";

const R = [
  { tam: 620, dur: 90, chips: [[MessageCircle, "#25d366", 20], [FileSpreadsheet, "#1a9b5b", 200], [Bot, "#1f5eff", 110]] },
  { tam: 940, dur: 130, chips: [[Mail, "#ea4335", 60], [Database, "#6b5cff", 150], [CalendarDays, "#0b3fd1", 250], [Workflow, "#ff5a7a", 330]] },
  { tam: 1260, dur: 180, chips: [[Phone, "#1f5eff", 15], [Sparkles, "#f5a524", 105], [ShoppingCart, "#7ab317", 195], [MessageCircle, "#1da1f2", 285]] },
] as const;

/** Anillos concéntricos con iconos de herramientas girando despacio, como en las otras webs de automatización. */
export default function Orbitas() {
  return (
    <div className="af-orbitas" aria-hidden>
      {R.map((r, i) => (
        <div key={i} className="af-anillo" style={{ width: r.tam, height: r.tam, animationDuration: `${r.dur}s`, animationDirection: i % 2 ? "reverse" : "normal" }}>
          {r.chips.map(([I, c, a], k) => (
            <span key={k} className="af-chip-pos" style={{ transform: `rotate(${a}deg) translateX(${r.tam / 2}px)` }}>
              <span className="af-chip-giro" style={{ ["--a" as string]: `${-a}deg`, animationDuration: `${r.dur}s`, animationDirection: i % 2 ? "normal" : "reverse" }}>
                <span className="af-chip" style={{ color: c }}><I size={22} /></span>
              </span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
