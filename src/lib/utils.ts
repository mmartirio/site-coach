import type { CSSProperties } from "react";
import { FAMILIAS } from "./familias";
import type { Tema } from "./schema";

export function whatsappLink(numero: string, mensagem: string): string {
  const digitos = numero.replace(/\D/g, "");
  return `https://wa.me/${digitos}?text=${encodeURIComponent(mensagem)}`;
}

export function linkExterno(url: string): boolean {
  return /^https?:\/\//.test(url);
}

export function hrefDoBotao(destino: "whatsapp" | "link", link: string, mensagem: string, whatsapp: string): string {
  if (destino === "whatsapp") return whatsapp ? whatsappLink(whatsapp, mensagem) : "";
  return link;
}

export function atributosLink(href: string) {
  return linkExterno(href) ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

export function varsDoTema(t: Tema): CSSProperties {
  return {
    "--cor-primaria": t.corPrimaria,
    "--cor-primaria-escura": t.corPrimariaEscura,
    "--cor-destaque": t.corDestaque,
    "--cor-texto": t.corTexto,
    "--cor-suave": t.corTextoSuave,
    "--cor-fundo": t.corFundo,
    "--cor-fundo-alt": t.corFundoSuave,
    "--cor-titulos": t.corTitulos,
    "--cor-cartao": t.corCartao,
    "--cor-texto-botao": t.corTextoBotao,
    "--fonte-titulos": FAMILIAS[t.fonteTitulos],
    "--fonte-texto": FAMILIAS[t.fonteTexto],
    "--fonte-logo": FAMILIAS[t.fonteLogo],
  } as CSSProperties;
}

/** "5511980319745" -> "(11) 98031-9745" */
export function formatarTelefone(numero: string): string {
  let d = numero.replace(/\D/g, "");
  if (d.length > 11 && d.startsWith("55")) d = d.slice(2);
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return numero;
}

export function linkTelefone(numero: string): string {
  return `tel:+${numero.replace(/\D/g, "")}`;
}
