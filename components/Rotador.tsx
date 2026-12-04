"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
const PALABRAS = ["tu empresa", "tus ventas", "tu atención al cliente", "tu día a día"];
export default function Rotador() {
  const [i, setI] = useState(0);
  useEffect(() => { const t = setInterval(() => setI((n) => (n + 1) % PALABRAS.length), 2800); return () => clearInterval(t); }, []);
  return (
    <span className="af-rot"><AnimatePresence mode="wait"><motion.em key={i} initial={{ opacity: 0, y: 18, filter: "blur(6px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -18, filter: "blur(6px)" }} transition={{ duration: 0.45 }}>{PALABRAS[i]}</motion.em></AnimatePresence></span>
  );
}
