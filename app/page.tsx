import { Bot, MessageCircle, PhoneCall, Workflow, Plug, ShieldCheck, Phone, MapPin, CalendarCheck } from "lucide-react";
import Formulario from "@/components/Formulario";
import Revelar from "@/components/Revelar";
import { CAL_URL, DIRECCION, MAPA, PRIVACIDAD, TELEFONO, WA } from "@/lib/site";

const SERVICIOS = [
  { i: Bot, t: "Agentes de IA", d: "Asistentes que atienden y resuelven tareas a cualquier hora." },
  { i: MessageCircle, t: "Chatbots de WhatsApp", d: "Atención, presupuestos y citas por WhatsApp e Instagram." },
  { i: PhoneCall, t: "Agentes de voz", d: "Llamadas entrantes y salientes con voz natural." },
  { i: Workflow, t: "Automatización", d: "Facturas, correos y hojas de cálculo sin trabajo manual." },
  { i: Plug, t: "Integraciones", d: "Tu CRM, ERP y correo conectados entre sí." },
  { i: ShieldCheck, t: "IA local y privada", d: "Modelos en servidores propios, sin enviar tus datos fuera." },
];
const PASOS = [["1", "Hablamos", "Una llamada de 30 minutos para entender tu caso."], ["2", "Propuesta", "Qué haríamos y cuánto costaría, claro y sin letra pequeña."], ["3", "Lo montamos", "Lo probamos con tus casos reales y te damos soporte."]];

export default function Inicio() {
  return (
    <>
      <header className="af-cab"><div className="af-ancho af-cab-in">
        <span className="af-logo"><span className="af-marca">A</span>Affirma<b>AI</b></span>
        <a href={CAL_URL} target="_blank" rel="noreferrer" className="af-btn af-btn-s">Agendar cita</a>
      </div></header>
      <main>
        <section className="af-hero"><div className="af-malla" aria-hidden /><svg className="af-iso" viewBox="0 0 300 220" aria-hidden><g fill="none" stroke="#fff" strokeWidth="1.5"><path d="M150 20 270 80 150 140 30 80Z" fill="rgba(255,255,255,.18)"/><path d="M150 60 270 120 150 180 30 120Z" fill="rgba(255,255,255,.12)"/><path d="M150 100 270 160 150 220 30 160Z" fill="rgba(255,255,255,.08)"/></g></svg><div className="af-ancho af-hero-in">
          <div>
            <span className="af-pildora"><i />IA aplicada a tu negocio</span>
            <h1>Agentes de IA y automatización para <em>tu empresa</em></h1>
            <p className="af-lead">Atendemos, gestionamos y conectamos tus herramientas para que ahorres horas cada semana.</p>
            <a href={CAL_URL} target="_blank" rel="noreferrer" className="af-btn af-btn-g"><CalendarCheck size={19} />Agendar una cita</a>
            <ul className="af-contacto">
              <li><Phone size={18} /><a href={`tel:${TELEFONO.replace(/\s/g, "")}`}>{TELEFONO}</a></li>
              <li><MessageCircle size={18} /><a href={WA} target="_blank" rel="noreferrer">Escríbenos por WhatsApp</a></li>
              <li><MapPin size={18} /><a href={MAPA} target="_blank" rel="noreferrer">{DIRECCION}</a></li>
            </ul>
          </div>
          <Formulario />
        </div></section>

        <section className="af-sec"><div className="af-ancho">
          <Revelar><h2>Qué <em>hacemos</em></h2></Revelar>
          <div className="af-rejilla">{SERVICIOS.map(({ i: I, t, d }, n) => (
            <Revelar key={t} retraso={n * 0.05}><article className="af-tarj"><span className="af-ico"><I size={21} /></span><h3>{t}</h3><p>{d}</p></article></Revelar>
          ))}</div>
        </div></section>

        <section className="af-sec af-alt"><div className="af-ancho">
          <Revelar><h2>Cómo <em>trabajamos</em></h2></Revelar>
          <ol className="af-pasos">{PASOS.map(([n, t, d], k) => (<Revelar key={n} retraso={k * 0.08}><li><span>{n}</span><h3>{t}</h3><p>{d}</p></li></Revelar>))}</ol>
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
