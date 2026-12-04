"use client";
import { useEffect, useState } from "react";
import { MessageSquareText, Search, Rocket } from "lucide-react";

const PASOS = [
  { i: MessageSquareText, t: "Hablamos", d: "Una llamada de 30 minutos para entender cómo trabajas y qué te quita tiempo.", v: ["Cuéntanos tu caso", "Detectamos qué se puede automatizar", "Sin compromiso"] },
  { i: Search, t: "Propuesta clara", d: "Te explicamos qué haríamos, con qué herramientas y cuánto costaría.", v: ["Alcance definido", "Presupuesto sin letra pequeña", "Plazos realistas"] },
  { i: Rocket, t: "Lo montamos", d: "Lo probamos con tus casos reales, lo ponemos en marcha y damos soporte.", v: ["Pruebas con tus datos", "Puesta en marcha", "Soporte y mejoras"] },
];

/** Tres pasos que avanzan solos con barra de progreso; se puede pulsar cualquiera. */
export default function Pasos() {
  const [a, setA] = useState(0);
  useEffect(() => { const t = setTimeout(() => setA((n) => (n + 1) % PASOS.length), 5000); return () => clearTimeout(t); }, [a]);
  const P = PASOS[a];
  return (
    <div className="af-pasos">
      <div className="af-pasos-vis" key={a}>
        <div className="af-ventana">
          <div className="af-vent-top"><i /><i /><i /></div>
          <div className="af-vent-cuerpo">
            <span className="af-vent-ico"><P.i size={26} /></span>
            <h3>{P.t}</h3>
            <ul>{P.v.map((x, k) => <li key={x} style={{ animationDelay: `${0.15 + k * 0.15}s` }}><b />{x}</li>)}</ul>
          </div>
        </div>
      </div>
      <div className="af-pasos-lista">
        {PASOS.map((p, k) => (
          <button key={p.t} className={k === a ? "act" : ""} onClick={() => setA(k)}>
            <span className="af-p-t"><p.i size={16} />{p.t}</span>
            <span className="af-p-d">{p.d}</span>
            <span className="af-barra-p"><i style={k === a ? { animation: "af-prog 5s linear forwards" } : k < a ? { width: "100%" } : undefined} /></span>
          </button>
        ))}
      </div>
    </div>
  );
}
