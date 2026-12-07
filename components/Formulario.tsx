"use client";
import { useRef, useState } from "react";
import { PRIVACIDAD } from "@/lib/site";

export default function Formulario() {
  const inicio = useRef(Date.now());
  const [estado, setEstado] = useState<"" | "envio" | "ok" | "error">("");
  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const d = Object.fromEntries(new FormData(f).entries());
    setEstado("envio");
    try {
      const r = await fetch("/api/contacto", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...d, privacidad: !!d.privacidad, novedades: !!d.novedades, ts: inicio.current }) });
      if (!r.ok) throw new Error();
      setEstado("ok"); f.reset();
    } catch { setEstado("error"); }
  }
  return (
    <form onSubmit={enviar} className="af-form">
      <h2>Escríbenos</h2>
      <p className="af-form-sub">Te respondemos por correo lo antes posible.</p>
      <input name="website" tabIndex={-1} autoComplete="off" className="af-trampa" aria-hidden />
      <div className="af-dos">
        <label><span>Nombre</span><input name="nombre" required autoComplete="name" /></label>
        <label><span>Correo</span><input name="email" type="email" required autoComplete="email" /></label>
      </div>
      <label><span>¿Qué quieres automatizar?</span><textarea name="mensaje" rows={4} required /></label>
      <label className="af-acepto"><input type="checkbox" name="privacidad" required /><span>Acepto la <a href={PRIVACIDAD} target="_blank" rel="noreferrer">política de privacidad</a>.</span></label>
      <label className="af-acepto"><input type="checkbox" name="novedades" /><span>Quiero recibir novedades por correo.</span></label>
      <button className="af-btn" disabled={estado === "envio"}>{estado === "envio" ? "Enviando…" : "Enviar mensaje"}</button>
      <p className="af-estado" role="status">{estado === "ok" ? "¡Gracias! Hemos recibido tu mensaje." : estado === "error" ? "No se pudo enviar. Escríbenos por WhatsApp." : ""}</p>
    </form>
  );
}
