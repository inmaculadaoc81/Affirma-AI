"use client";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
export default function Aparece({ children, retraso = 0, className }: { children: ReactNode; retraso?: number; className?: string }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.7, delay: retraso, ease: [0.21, 0.6, 0.35, 1] }}>{children}</motion.div>;
}
