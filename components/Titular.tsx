"use client";
import { motion } from "framer-motion";
/** Título que entra palabra a palabra (desenfoque + subida). `azul` es la frase final, en azul. */
export default function Titular({ a, azul, className = "", tag = "h1" }: { a: string; azul?: string; className?: string; tag?: "h1" | "h2" }) {
  const Tag = motion[tag];
  const pal = (t: string, azulado: boolean, off: number) => t.split(" ").filter(Boolean).map((w, i) => (
    <motion.span key={`${azulado}${i}`} className={azulado ? "af-az" : undefined} style={{ display: "inline-block", marginRight: "0.26em" }}
      initial={{ opacity: 0, y: 14, filter: "blur(8px)" }} whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }} viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.6, delay: (off + i) * 0.06, ease: [0.21, 0.6, 0.35, 1] }}>{w}</motion.span>
  ));
  const n = a.split(" ").filter(Boolean).length;
  return <Tag className={className}>{pal(a, false, 0)}{azul ? <><br />{pal(azul, true, n)}</> : null}</Tag>;
}
