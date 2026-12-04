import type { ReactNode } from "react";
import { MessageCircle, Phone, MapPin, CalendarCheck, Zap, Clock } from "lucide-react";
import Formulario from "@/components/Formulario";
import Orbitas from "@/components/Orbitas";
import Rotador from "@/components/Rotador";
import { Reveal } from "@/components/anim/Reveal";
import { SceneWorkflow, SceneApps, SceneDocs, SceneApproval, ScenePuzzle, SceneReminders, SceneLaunch } from "@/components/iso/Scenes";
import { CAL_URL, DIRECCION, MAPA, PRIVACIDAD, TELEFONO, WA } from "@/lib/site";

const tel = `tel:${TELEFONO.replace(/\s/g, "")}`;

function Titulo({ a, b, texto }: { a: string; b: string; texto?: string }) {
  return (
    <Reveal className="pb-10">
      <h2 className="af-h2">{a}<span className="af-azul">{b}</span></h2>
      {texto ? <p className="af-entra">{texto}</p> : null}
    </Reveal>
  );
}
function Tarjeta({ t, d, children, className = "", delay = 0 }: { t: string; d: string; children: ReactNode; className?: string; delay?: number }) {
  return (
    <Reveal as="article" delay={delay} y={34} className={`af-card ${className}`}>
      <div className="af-card-tx"><h3>{t}</h3><p>{d}</p></div>
      <div className="af-card-art">{children}</div>
    </Reveal>
  );
}

export default function Inicio() {
  return (
    <>
      <div className="af-barra"><a href={WA} target="_blank" rel="noreferrer"><MessageCircle size={14} /> {TELEFONO}</a><span><MapPin size={14} /> {DIRECCION}</span></div>
      <header className="af-cab"><div className="af-ancho af-cab-in">
        <span className="af-logo"><span className="af-marca">A</span>Affirma<b>AI</b></span>
        <nav className="af-nav"><a href="#soluciones">Soluciones</a><a href="#como">Cómo trabajamos</a><a href="#contacto">Contacto</a></nav>
        <a href={CAL_URL} target="_blank" rel="noreferrer" className="af-btn af-btn-s"><Zap size={14} />Agendar cita</a>
      </div></header>

      <main>
        <section className="af-hero" id="contacto"><Orbitas /><div className="af-ancho af-hero-in">
          <div className="af-hero-izq">
            <span className="af-pildora"><i />Automatiza tu negocio con IA</span>
            <h1>Agentes de IA y automatización para <Rotador /></h1>
            <p className="af-lead">Atendemos, gestionamos y conectamos tus herramientas para que ahorres horas cada semana.</p>
            <div className="af-pills">
              <a href={CAL_URL} target="_blank" rel="noreferrer" className="af-btn"><CalendarCheck size={18} />Agendar una cita</a>
              <a href={tel} className="af-pill"><Phone size={16} />{TELEFONO}</a>
              <a href={WA} target="_blank" rel="noreferrer" className="af-pill"><MessageCircle size={16} color="#25d366" />WhatsApp<i className="af-vivo" /></a>
              <a href={MAPA} target="_blank" rel="noreferrer" className="af-pill af-pill-l"><MapPin size={16} color="#e0483b" />{DIRECCION}</a>
              <span className="af-pill af-pill-l"><Clock size={16} color="#1f5eff" />Atención 24 h · 365 días</span>
            </div>
          </div>
          <div className="af-hero-der">
            <Formulario />
            <div className="af-flujo af-flujo-1"><span className="af-vivo" /><b>Flujo ejecutado</b><small>hace 30 s · WhatsApp → CRM</small></div>
            <div className="af-flujo af-flujo-2"><span className="af-vivo" /><b>Cita agendada</b><small>hace 2 min · Cal → Calendario</small></div>
          </div>
        </div></section>

        <section id="soluciones" className="af-sec af-cielo"><div className="af-ancho">
          <Titulo a="Del «siempre lo hacemos así» " b="al ya está hecho." texto="Estas son las soluciones que montamos para tu empresa." />
          <div className="af-g2">
            <Tarjeta t="Automatización de procesos" d="Una tarea llega, se asigna, se revisa y queda terminada, sin que nadie la persiga." className="af-alta"><SceneWorkflow /></Tarjeta>
            <div className="af-col">
              <Tarjeta t="Integraciones" d="Correo, hojas de cálculo, CRM y chat comparten la información entre sí." delay={0.08}><SceneApps /></Tarjeta>
              <Tarjeta t="Documentos y formularios" d="Capturamos datos, generamos documentos y los dejamos archivados solos." delay={0.14}><SceneDocs /></Tarjeta>
            </div>
          </div>
          <div className="af-g3">
            <Tarjeta t="Agentes de IA" d="Asistentes que gestionan solicitudes y aprobaciones a cualquier hora." delay={0.04}><SceneApproval /></Tarjeta>
            <Tarjeta t="A medida de tu empresa" d="Chatbots de WhatsApp, agentes de voz e IA local y privada, según tu caso." delay={0.1}><ScenePuzzle /></Tarjeta>
            <Tarjeta t="Avisos y seguimiento" d="Recordatorios y avisos para que nada se quede sin hacer." delay={0.16}><SceneReminders /></Tarjeta>
          </div>
        </div></section>

        <section id="como" className="af-sec"><div className="af-ancho">
          <Titulo a="Así " b="trabajamos." />
          <ol className="af-pasos">{[["1", "Hablamos", "Una llamada de 30 minutos para entender tu caso."], ["2", "Propuesta", "Qué haríamos y cuánto costaría, claro y sin letra pequeña."], ["3", "Lo montamos", "Lo probamos con tus casos reales y te damos soporte."]].map(([n, t, d], k) => (
            <Reveal as="li" key={n} delay={k * 0.08} className="af-paso"><span>{n}</span><h3>{t}</h3><p>{d}</p></Reveal>
          ))}</ol>
        </div></section>

        <section className="af-cta"><div className="af-malla" aria-hidden /><div className="af-ancho af-cta-in">
          <Reveal className="af-cta-tx"><h2>¿Hablamos de lo que puedes <em>automatizar</em>?</h2><a href={CAL_URL} target="_blank" rel="noreferrer" className="af-btn af-btn-g"><CalendarCheck size={19} />Agendar una cita</a></Reveal>
          <div className="af-cta-art"><SceneLaunch /></div>
        </div></section>
      </main>
      <footer className="af-pie"><div className="af-ancho af-pie-in">
        <span className="af-logo"><span className="af-marca">A</span>Affirma<b>AI</b></span>
        <span>{DIRECCION} · {TELEFONO}</span>
        <a href={PRIVACIDAD}>Política de privacidad</a>
      </div></footer>
    </>
  );
}
