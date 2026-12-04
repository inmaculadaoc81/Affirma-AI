/* eslint-disable @next/next/no-img-element */
import { ArrowRight, Check, MapPin, Phone, CalendarCheck, Bot, ChevronDown, Navigation } from "lucide-react";
import Aparece from "@/components/Aparece";
import Formulario from "@/components/Formulario";
import Lados from "@/components/Lados";
import Logo from "@/components/Logo";
import Redes from "@/components/Redes";
import Reserva from "@/components/Reserva";
import Tiles from "@/components/Tiles";
import Titular from "@/components/Titular";
import { CAL_URL, DIRECCION, MAPA, PRIVACIDAD, TELEFONO, WA } from "@/lib/site";

const tel = `tel:${TELEFONO.replace(/\s/g, "")}`;
const I = (f: string) => `/icons/${f}`;
const HERRAMIENTAS: [string, string][] = [
  ["WhatsApp", "WhatsApp_Logo_green.svg.png"], ["n8n", "n8n-icon.webp"], ["ChatGPT", "ChatGPT-Logo.svg.png"], ["Google Sheets", "googlesheetslogo.png"], ["Notion", "Notion-logo.svg.png"],
  ["Telegram", "Telegram_2019_Logo.svg.png"], ["Google Drive", "Google_Drive_icon_2020.svg.png"], ["Zapier", "Zapier-logo.png"], ["Claude", "claude-logo.png"], ["ClickUp", "clickuplogo.png"],
  ["Meta", "metalogo.jpg"], ["Shopify", "shopifylogo.webp"], ["Stripe", "stripelogo.png"],
];
const CHIPS = [
  { n: "WhatsApp", f: "WhatsApp_Logo_green.svg.png", s: { left: "9%", top: "58%" } },
  { n: "Notion", f: "Notion-logo.svg.png", s: { left: "62%", top: "4%" } },
  { n: "Google Sheets", f: "googlesheetslogo.png", s: { right: "7%", top: "84%" } },
  { n: "ChatGPT", f: "ChatGPT-Logo.svg.png", s: { left: "14%", top: "92%" } },
  { n: "n8n", f: "n8n-icon.webp", s: { right: "6%", top: "36%" } },
  { n: "Telegram", f: "Telegram_2019_Logo.svg.png", s: { left: "30%", top: "8%" } },
];
const TARJETAS = [
  { img: "CARD1.png", t: "Integraciones entre herramientas", d: "Conectamos tus apps por API para que los datos fluyan solos: CRM, email, Slack, Notion y ERPs.", alt: "Integraciones entre herramientas conectadas" },
  { img: "CARD2.png", t: "Flujo centralizado en tu proyecto", d: "Sin fricciones ni demoras. Colaboramos contigo desde el primer día para que cada proceso fluya.", alt: "Flujo de trabajo centralizado" },
  { img: "CARD3.png", t: "Dashboards y reportes", d: "Reportes automáticos, alertas de desviación y resúmenes diarios a email o Slack.", alt: "Dashboards y reportes automáticos" },
];
const FAQ = [
  ["¿Cuánto tarda una automatización típica?", "Depende del flujo y las integraciones. Un workflow estándar puede estar en 1 a 2 semanas; proyectos completos suelen ir de 3 a 6 semanas."],
  ["¿Qué tecnología utilizan?", "Usamos n8n como base para los flujos e integraciones por API, y añadimos agentes de IA, chatbots de WhatsApp y voz y desarrollo a medida cuando el caso lo pide."],
  ["¿Necesito infraestructura propia?", "Podemos trabajar sobre n8n cloud o despliegues propios, incluida IA local y privada. Recomendamos la opción según seguridad, volumen y criticidad."],
  ["¿Incluye soporte y mantenimiento?", "Sí. Ofrecemos soporte, monitoreo, mejoras y optimización continua."],
  ["¿Qué herramientas integran?", "CRM, email marketing, formularios, helpdesk, WhatsApp, Slack, Notion, Airtable, Google Sheets, ERPs y sistemas internos vía API."],
];

export default function Inicio() {
  return (
    <>
      <div className="af-topbar"><a href={tel}><Phone size={13} /> {TELEFONO}</a><a href={MAPA} target="_blank" rel="noreferrer"><MapPin size={13} /> {DIRECCION}</a></div>
      <header className="af-cab"><div className="af-ancho af-cab-in">
        <a href="#"><Logo /></a>
        <nav className="af-nav"><a href="#inicio">Inicio</a><a href="#soluciones">Servicios</a><a href="#ubicacion">¿Dónde nos ubicamos?</a><a href="#preguntas">Preguntas</a></nav>
        <a href="#agenda" className="af-btn af-btn-n af-btn-s"><CalendarCheck size={14} />Agendar llamada</a>
      </div></header>

      <main>
        <section className="af-hero" id="inicio"><Tiles /><Lados v="hero" /><div className="af-ancho af-hero-in">
          <a href="#agenda" className="af-aviso"><span><Bot size={13} /></span>Llamada gratuita de 30 minutos <ArrowRight size={13} /></a>
          <Titular a="Menos tareas manuales," azul="más tiempo para tu negocio." className="af-h1" />
          <p className="af-sub">Agentes de IA, chatbots y automatizaciones con n8n que atienden, gestionan y conectan tus herramientas.</p>
          <div className="af-acc">
            <a href="#agenda" className="af-btn af-btn-n"><CalendarCheck size={16} />Agendar una cita</a>
            <a href={WA} target="_blank" rel="noreferrer" className="af-btn af-btn-c"><img src={I("WhatsApp_Logo_green.svg.png")} alt="" width={16} height={16} />WhatsApp</a>
            <ul className="af-checks"><li><Check size={14} />Sin compromiso</li><li><Check size={14} />Respuesta por correo</li><li><Check size={14} />IA local y privada</li></ul>
          </div>
          <Aparece className="af-panel-w" retraso={0.25}>
            <div className="af-panel">
              <aside className="af-aside">
                <Logo pequeno />
                <p className="af-aside-t">Contacto</p>
                <a href={tel} className="af-fila"><span className="af-fi"><Phone size={16} /></span><span><small>Teléfono</small>{TELEFONO}</span></a>
                <a href={WA} target="_blank" rel="noreferrer" className="af-fila"><span className="af-fi"><img src={I("WhatsApp_Logo_green.svg.png")} alt="" width={18} height={18} /></span><span><small>WhatsApp</small>Escríbenos<i className="af-vivo" /></span></a>
                <a href={MAPA} target="_blank" rel="noreferrer" className="af-fila"><span className="af-fi"><MapPin size={16} color="#e0483b" /></span><span><small>Dirección</small>{DIRECCION}</span></a>
                <a href="#agenda" className="af-fila af-fila-cal"><span className="af-fi"><CalendarCheck size={16} /></span><span><small>Reunión de 30 min</small>Agendar una cita</span></a>
              </aside>
              <div className="af-main"><Formulario /></div>
            </div>
          </Aparece>
        </div></section>

        <section className="af-marq" aria-label="Herramientas que conectamos">
          <p>Conectamos las herramientas que ya usas</p>
          <div className="af-marq-in"><div className="af-marq-pista">{[...HERRAMIENTAS, ...HERRAMIENTAS].map(([n, f], i) => <span key={i}><img src={I(f)} alt="" width={22} height={22} />{n}</span>)}</div></div>
        </section>

        <section id="soluciones" className="af-sec af-rel"><Lados v="suave" /><div className="af-ancho">
          <div className="af-cab-sec af-centro"><Titular tag="h2" a="Las soluciones" azul="que tu empresa necesita" className="af-h2" /><p>Agentes, chatbots y automatizaciones hechos a medida de tu forma de trabajar.</p></div>
          <div className="af-tarjs">{TARJETAS.map((c, k) => (
            <Aparece key={c.t} retraso={k * 0.08} className="af-tarj">
              <div className="af-tarj-img"><img src={`/cards/${c.img}`} alt={c.alt} width={792} height={580} loading="lazy" /></div>
              <h3>{c.t}</h3><p>{c.d}</p>
            </Aparece>
          ))}</div>
        </div></section>

        <section className="af-sec af-globo-s"><div className="af-ancho">
          <div className="af-cab-sec af-centro"><span className="af-eti">Integraciones</span><Titular tag="h2" a="Conectamos las herramientas" azul="que ya usas" className="af-h2" /><p>Conectamos más de 400 herramientas. Automatizamos los flujos que ya tienes, sin reemplazar tu stack.</p></div>
          <Aparece className="af-globo"><img src="/mapa.png" alt="Mapa con las conexiones entre herramientas" width={1180} height={500} loading="lazy" />
            {CHIPS.map((c, k) => <span key={c.n} className="af-chip" style={{ ...c.s, animationDelay: `${k * 0.7}s` }}><img src={I(c.f)} alt="" width={18} height={18} />{c.n}</span>)}
          </Aparece>
        </div></section>

        <section id="ubicacion" className="af-sec af-ub"><div className="af-ancho af-estrecho2">
          <p className="af-eti2">Encuéntranos en</p>
          <div className="af-mapa"><iframe title="Mapa" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3036.9!2d-3.7083!3d40.4329!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCalle+Blasco+de+Garay+63%2C+Chamber%C3%AD%2C+Madrid!5e0!3m2!1ses!2ses!4v1" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen /></div>
          <div className="af-mapa-pie"><span><MapPin size={14} color="#2c5ce6" />{DIRECCION} · 28015 Madrid</span><a href={MAPA} target="_blank" rel="noreferrer"><Navigation size={13} />Cómo llegar</a></div>
        </div></section>

        <section id="agenda" className="af-sec af-agenda af-rel"><Lados v="agenda" /><div className="af-ancho">
          <div className="af-cab-sec af-centro"><span className="af-eti"><i />Disponible esta semana</span><Titular tag="h2" a="Agenda una llamada gratuita" azul="de 30 minutos" className="af-h2" /><p>Cuéntanos qué proceso quieres automatizar y revisaremos cómo ayudarte con IA, n8n e integraciones a medida.</p></div>
          <div className="af-cal"><Reserva /></div>
        </div></section>

        <section id="preguntas" className="af-sec"><div className="af-ancho af-estrecho">
          <div className="af-cab-sec af-centro"><span className="af-eti">Soporte</span><Titular tag="h2" a="Preguntas" azul="frecuentes" className="af-h2" /></div>
          {FAQ.map(([q, a]) => <details key={q} className="af-preg"><summary>{q}<ChevronDown size={16} /></summary><p>{a}</p></details>)}
        </div></section>
      </main>

      <footer className="af-pie"><div className="af-pie-fondo" aria-hidden /><div className="af-ancho af-pie-c">
        <div className="af-pie-cta">
          <div><h2>¿Listo para automatizar<br /><em>tu negocio con IA?</em></h2><a href="#agenda" className="af-btn af-btn-b">Agendar llamada <ArrowRight size={14} /></a></div>
          <div><p className="af-pie-t">Síguenos</p><Redes /></div>
        </div>
        <div className="af-pie-cols">
          <div><Logo claro /><p>Automatizaciones con n8n e IA para equipos B2B.</p></div>
          <div><b>Servicios</b><a href="#soluciones">Integraciones API</a><a href="#soluciones">Automatización CRM</a><a href="#soluciones">Dashboards</a><a href="#soluciones">Flujos con IA</a></div>
          <div><b>Empresa</b><a href="#inicio">Inicio</a><a href="#ubicacion">Ubicación</a><a href="#preguntas">Preguntas</a></div>
          <div><b>Contacto</b><a href={tel}>{TELEFONO}</a><a href={MAPA} target="_blank" rel="noreferrer">Calle Blasco de Garay 63, Local 2<br />Chamberí · 28015 Madrid</a></div>
          <div><b>Legal</b><a href={PRIVACIDAD}>Política de privacidad</a></div>
        </div>
        <p className="af-pie-copy">© 2026 Affirma AI. Todos los derechos reservados.</p>
      </div></footer>
    </>
  );
}
