"use client";

import { useEffect } from "react";

// O que ganha animação de entrada ao rolar, e qual efeito usa.
const ALVOS: [string, string][] = [
  [".secao__intro, .contato > p, .contato .acoes, .blocos > *", "subir"],
  [".card", "leque"],
  [".evento", "virar"],
  [".etapas li", "lado"],
  [".galeria li", "zoom"],
  [".texto-imagem__foto", "foto"],
  [".texto-imagem > div", "subir"],
  [".hero__foto", "topo"],
];

/**
 * Animações de entrada na rolagem que funcionam em todos os navegadores
 * (Chrome, Safari, Firefox, Edge), cabeçalho que muda ao rolar e barra de progresso.
 * Sem JavaScript, ou com "reduzir movimento", o site aparece todo parado.
 */
export function Animacoes() {
  useEffect(() => {
    const raiz = document.documentElement;
    const reduzir = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const barra = document.querySelector<HTMLElement>(".progresso");
    const header = document.querySelector<HTMLElement>(".header");
    let pendente = false;
    const aoRolar = () => {
      if (pendente) return;
      pendente = true;
      requestAnimationFrame(() => {
        pendente = false;
        const max = raiz.scrollHeight - raiz.clientHeight;
        barra?.style.setProperty("--p", String(max > 0 ? raiz.scrollTop / max : 0));
        header?.classList.toggle("header--rolado", raiz.scrollTop > 20);
      });
    };
    window.addEventListener("scroll", aoRolar, { passive: true });
    aoRolar();

    if (reduzir || !("IntersectionObserver" in window)) return () => window.removeEventListener("scroll", aoRolar);

    // Mostra quando entra na tela; esconde de novo só quando sai por completo,
    // para a animação se repetir a cada rolagem, para cima ou para baixo.
    const mostrar = new IntersectionObserver(
      (entradas) => {
        for (const e of entradas) if (e.isIntersecting) e.target.classList.add("visivel");
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    const esconder = new IntersectionObserver((entradas) => {
      for (const e of entradas) if (!e.isIntersecting) e.target.classList.remove("visivel");
    });
    for (const [seletor, efeito] of ALVOS) {
      document.querySelectorAll<HTMLElement>(seletor).forEach((el) => {
        const irmaos = el.parentElement ? [...el.parentElement.children].filter((c) => c.matches(seletor)) : [el];
        el.dataset.efeito = efeito;
        el.style.setProperty("--ordem", String(Math.max(0, irmaos.indexOf(el))));
        // Já visível ao carregar (ex.: foto do topo): marca na hora, para a animação não reiniciar.
        if (el.getBoundingClientRect().top < window.innerHeight * 0.92) el.classList.add("visivel");
        mostrar.observe(el);
        esconder.observe(el);
      });
    }
    raiz.classList.add("anima");
    return () => {
      mostrar.disconnect();
      esconder.disconnect();
      window.removeEventListener("scroll", aoRolar);
    };
  }, []);

  return <div className="progresso" aria-hidden="true" />;
}
