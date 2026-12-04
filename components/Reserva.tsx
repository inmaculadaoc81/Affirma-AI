"use client";
import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { CAL } from "@/lib/site";

/** Calendario de Cal.com incrustado (tema claro, color azul). */
export default function Reserva() {
  useEffect(() => {
    (async () => {
      const cal = await getCalApi();
      cal("ui", { theme: "light", cssVarsPerTheme: { light: { "cal-brand": "#2c5ce6" }, dark: { "cal-brand": "#2c5ce6" } } });
    })();
  }, []);
  return <Cal calLink={CAL} style={{ width: "100%", minHeight: 520 }} config={{ layout: "month_view", theme: "light" }} />;
}
