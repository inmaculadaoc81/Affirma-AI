/** Logo de Automatizaciones n8n + nombre. */
export default function Logo({ pequeno = false, claro = false }: { pequeno?: boolean; claro?: boolean }) {
  return (
    <span className={`af-logo${pequeno ? " af-logo-s" : ""}${claro ? " af-logo-c" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo.png" alt="" width={pequeno ? 26 : 30} height={pequeno ? 26 : 30} />Affirma<b>AI</b>
    </span>
  );
}
