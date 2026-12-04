import { Bot, MessageCircle, PhoneCall, Workflow, Plug, ShieldCheck, Phone, MapPin, CalendarCheck, Zap } from "lucide-react";
import Formulario from "@/components/Formulario";
import Revelar from "@/components/Revelar";
import Orbitas from "@/components/Orbitas";
import Rotador from "@/components/Rotador";
import Iso from "@/components/Iso";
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
const tel = `tel:${TELEFONO.replace(/\s/g, "")}`;

export default function Inicio() {
  return (
    <>
      <div className="af-barra"><a href={WA} target="_blank" rel="noreferrer"><MessageCircle size={14} /> {TELEFONO}</a><span><MapPin size={14} /> {DIRECCION}</span></div>
      <header className="af-cab"><div className="af-ancho af-cab-in">
        <span className="af-logo"><span className="af-marca">A</span>Affirma<b>AI</b></span>
        <a href={CAL_URL} target="_blank" rel="noreferrer" className="af-btn af-btn-s"><Zap size={14} />Agendar cita</a>
      </div></header>
      <main>
        <section className="af-hero"><Orbitas /><div className="af-ancho af-hero-in">
          <div className="af-hero-izq">
            <span className="af-pildora"><i />Automatiza tu negocio con IA</span>
            <h1>Agentes de IA y automatización para <Rotador /></h1>
            <p className="af-lead">Atendemos, gestionamos y conectamos tus herramientas para que ahorres horas cada semana.</p>
            <div className="af-pills">
              <a href={CAL_URL} target="_blank" rel="noreferrer" className="af-btn"><CalendarCheck size={18} />Agendar una cita</a>
              <a href={tel} className="af-pill"><Phone size={16} />{TELEFONO}</a>
              <a href={WA} target="_blank" rel="noreferrer" className="af-pill"><MessageCircle size={16} color="#25d366" />WhatsApp<i className="af-vivo" /></a>
              <a href={MAPA} target="_blank" rel="noreferrer" className="af-pill af-pill-l"><MapPin size={16} color="#e0483b" />{DIRECCION}</a>
            </div>
          </div>
          <div className="af-hero-der">
            <Formulario />
            <div className="af-flujo af-flujo-1"><span className="af-vivo" /><b>Flujo ejecutado</b><small>hace 30 s · WhatsApp → CRM</small></div>
            <div className="af-flujo af-flujo-2"><span className="af-vivo" /><b>Cita agendada</b><small>hace 2 min · Cal → Calendario</small></div>
          </div>
        </div></section>

        <section className="af-sec"><div className="af-ancho">
          <Revelar><h2>Qué <em>hacemos</em></h2></Revelar>
          <div className="af-rejilla">{SERVICIOS.map(({ i: I, t, d }, n) => (
            <Revelar key={t} retraso={n * 0.05}><article className="af-tarj"><Iso v={n % 3} /><span className="af-ico"><I size={21} /></span><h3>{t}</h3><p>{d}</p></article></Revelar>
          ))}</div>
        </div></section>

        <section className="af-sec af-alt"><div className="af-ancho">
          <Revelar><h2>Cómo <em>trabajamos</em></h2></Revelar>
          <ol className="af-pasos">{PASOS.map(([n, t, d], k) => (<Revelar key={n} retraso={k * 0.08}><li><span>{n}</span><h3>{t}</h3><p>{d}</p></li></Revelar>))}</ol>
        </div></section>

        <section className="af-cta"><div className="af-malla" aria-hidden /><div className="af-ancho af-cta-in">
          <Revelar><h2>¿Hablamos de lo que puedes <em>automatizar</em>?</h2><a href={CAL_URL} target="_blank" rel="noreferrer" className="af-btn af-btn-g"><CalendarCheck size={19} />Agendar una cita</a></Revelar>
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
