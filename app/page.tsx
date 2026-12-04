import { ArrowRight, Check, MapPin, MessageCircle, Phone, CalendarCheck, Mail, Bot, Workflow, PhoneCall, ShieldCheck, Plug, ChevronDown } from "lucide-react";
import Aparece from "@/components/Aparece";
import Formulario from "@/components/Formulario";
import Pasos from "@/components/Pasos";
import Tiles from "@/components/Tiles";
import Titular from "@/components/Titular";
import { CAL_URL, DIRECCION, MAPA, PRIVACIDAD, TELEFONO, WA } from "@/lib/site";

const tel = `tel:${TELEFONO.replace(/\s/g, "")}`;
const HERRAMIENTAS = ["WhatsApp", "Gmail", "Google Sheets", "Excel", "Slack", "n8n", "HubSpot", "Notion", "Shopify", "Telegram", "Google Calendar", "Stripe"];
const FAQ = [
  ["¿Necesito saber de tecnología?", "No. Tú nos cuentas cómo trabajas hoy y nosotros nos encargamos de todo lo técnico."],
  ["¿Con qué herramientas se integra?", "Con las que ya usas: WhatsApp, correo, hojas de cálculo, CRM, ERP, formularios web y más."],
  ["¿Mis datos están seguros?", "Podemos trabajar con IA local en servidores propios, de modo que la información de tu negocio no sale a terceros."],
  ["¿Cuánto tarda ponerlo en marcha?", "Depende del caso: una automatización sencilla puede estar lista en días y un agente completo en algunas semanas."],
];

export default function Inicio() {
  return (
    <>
      <header className="af-cab"><div className="af-ancho af-cab-in">
        <a href="#" className="af-logo"><span className="af-marca">A</span>Affirma<b>AI</b></a>
        <nav className="af-nav"><a href="#soluciones">Soluciones</a><a href="#como">Cómo trabajamos</a><a href="#preguntas">Preguntas</a><a href="#contacto">Contacto</a></nav>
        <a href={CAL_URL} target="_blank" rel="noreferrer" className="af-btn af-btn-n af-btn-s">Agendar cita</a>
      </div></header>

      <main>
        <section className="af-hero" id="contacto"><Tiles /><div className="af-ancho af-hero-in">
          <a href={CAL_URL} target="_blank" rel="noreferrer" className="af-aviso"><span><Bot size={13} /></span>Llamada gratuita de 30 minutos <ArrowRight size={13} /></a>
          <Titular a="Menos tareas manuales," azul="más tiempo para tu negocio." className="af-h1" />
          <p className="af-sub">Agentes de IA, chatbots y automatizaciones que atienden, gestionan y conectan tus herramientas.</p>
          <div className="af-acc">
            <a href={CAL_URL} target="_blank" rel="noreferrer" className="af-btn af-btn-n"><CalendarCheck size={16} />Agendar una cita</a>
            <a href={WA} target="_blank" rel="noreferrer" className="af-btn af-btn-c"><MessageCircle size={16} />WhatsApp</a>
            <ul className="af-checks"><li><Check size={14} />Sin compromiso</li><li><Check size={14} />Respuesta por correo</li><li><Check size={14} />IA local y privada</li></ul>
          </div>

          <Aparece className="af-panel-w" retraso={0.25}>
            <div className="af-panel">
              <aside className="af-aside">
                <span className="af-logo af-logo-s"><span className="af-marca">A</span>Affirma<b>AI</b></span>
                <p className="af-aside-t">Contacto</p>
                <a href={tel} className="af-fila"><Phone size={15} /><span><small>Teléfono</small>{TELEFONO}</span></a>
                <a href={WA} target="_blank" rel="noreferrer" className="af-fila"><MessageCircle size={15} /><span><small>WhatsApp</small>Escríbenos<i className="af-vivo" /></span></a>
                <a href={MAPA} target="_blank" rel="noreferrer" className="af-fila"><MapPin size={15} /><span><small>Dirección</small>{DIRECCION}</span></a>
                <a href={CAL_URL} target="_blank" rel="noreferrer" className="af-fila af-fila-cal"><CalendarCheck size={15} /><span><small>Reunión</small>Agendar una cita</span></a>
              </aside>
              <div className="af-main"><Formulario /></div>
            </div>
          </Aparece>
        </div></section>

        <section className="af-marq" aria-label="Herramientas que conectamos">
          <p>Conectamos las herramientas que ya usas</p>
          <div className="af-marq-in"><div className="af-marq-pista">{[...HERRAMIENTAS, ...HERRAMIENTAS].map((h, i) => <span key={i}>{h}</span>)}</div></div>
        </section>

        <section id="soluciones" className="af-sec"><div className="af-ancho">
          <div className="af-cab-sec"><Titular tag="h2" a="Las soluciones" azul="que tu empresa necesita" className="af-h2" /><p>Agentes, chatbots y automatizaciones hechos a medida de tu forma de trabajar.</p></div>
          <div className="af-bento">
            <Aparece className="af-b af-b1"><div className="af-b-t"><h3>Agentes de IA</h3><p>Asistentes que atienden a tus clientes y resuelven tareas a cualquier hora.</p></div>
              <div className="af-chat"><span className="af-bub cli">¿Tenéis hueco el jueves?</span><span className="af-bub ia"><Bot size={13} /> Sí, a las 11:00 o a las 16:30. ¿Te reservo una?</span><span className="af-bub cli">A las 11:00</span><span className="af-bub ia"><Check size={13} /> Reservado. Te lo confirmo por correo.</span></div></Aparece>
            <Aparece className="af-b af-b2" retraso={0.08}><div className="af-b-t"><h3>Integraciones</h3><p>Correo, hojas, CRM y chat compartiendo datos entre sí.</p></div>
              <div className="af-nodos"><span className="n n1"><Mail size={16} /></span><span className="n n2"><Plug size={16} /></span><span className="n n3"><Workflow size={16} /></span><span className="n n4"><MessageCircle size={16} /></span><svg viewBox="0 0 300 120" aria-hidden><path d="M54 34 L150 62 L246 28 M150 62 L74 98 M150 62 L238 96" /></svg></div></Aparece>
            <Aparece className="af-b af-b3" retraso={0.14}><div className="af-b-t"><h3>Automatización</h3><p>Facturas, avisos y tareas repetitivas sin trabajo manual.</p></div>
              <div className="af-flujo-m">{["Llega un pedido", "Se registra solo", "Se avisa al cliente"].map((x, k) => <span key={x} style={{ animationDelay: `${k * 0.6}s` }}><b>{k + 1}</b>{x}</span>)}</div></Aparece>
            <Aparece className="af-b af-b4" retraso={0.2}><div className="af-b-t"><h3>Voz y WhatsApp</h3><p>Atención por llamada y mensajes, con traspaso a una persona.</p></div>
              <div className="af-onda" aria-hidden>{Array.from({ length: 22 }, (_, i) => <i key={i} style={{ animationDelay: `${(i % 7) * 0.12}s` }} />)}<PhoneCall size={18} /></div></Aparece>
          </div>
          <div className="af-chips">{[[ShieldCheck, "IA local y privada"], [Workflow, "Procesos a medida"], [Plug, "Se integra con tu stack"]].map(([I, t]) => { const Ic = I as typeof Bot; return <span key={t as string}><Ic size={15} />{t as string}</span>; })}</div>
        </div></section>

        <section id="como" className="af-sec af-blanco"><div className="af-ancho">
          <div className="af-cab-sec af-centro"><Titular tag="h2" a="Empezar es" azul="fácil" className="af-h2" /><p>Tres pasos y tu automatización está en marcha.</p></div>
          <Pasos />
        </div></section>

        <section id="preguntas" className="af-sec"><div className="af-ancho af-estrecho">
          <div className="af-cab-sec af-centro"><Titular tag="h2" a="Preguntas" azul="frecuentes" className="af-h2" /></div>
          {FAQ.map(([q, a]) => <details key={q} className="af-preg"><summary>{q}<ChevronDown size={16} /></summary><p>{a}</p></details>)}
        </div></section>

        <section className="af-cta"><div className="af-ancho af-cta-in">
          <div><h2>Empieza a automatizar tu negocio hoy</h2><p>Cuéntanos tu caso en una llamada de 30 minutos y te decimos qué se puede hacer.</p></div>
          <div className="af-cta-b"><a href={CAL_URL} target="_blank" rel="noreferrer" className="af-btn af-btn-b">Agendar una cita</a><a href={WA} target="_blank" rel="noreferrer" className="af-btn af-btn-o">WhatsApp</a></div>
        </div></section>
      </main>

      <footer className="af-pie"><div className="af-ancho af-pie-in">
        <div><span className="af-logo"><span className="af-marca">A</span>Affirma<b>AI</b></span><p>{DIRECCION}</p><p><a href={tel}>{TELEFONO}</a></p></div>
        <div><b>Soluciones</b><a href="#soluciones">Agentes de IA</a><a href="#soluciones">Integraciones</a><a href="#soluciones">Automatización</a></div>
        <div><b>Empresa</b><a href="#como">Cómo trabajamos</a><a href="#preguntas">Preguntas</a><a href={PRIVACIDAD}>Política de privacidad</a></div>
      </div></footer>
    </>
  );
}
