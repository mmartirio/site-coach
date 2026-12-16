"use client";

import { useEffect, useRef, useState } from "react";

export type Mensagem = { texto: string; de: "ela" | "visitante" };

const DIGITANDO_MS = 1100;
const PAUSA_MS = 550;

// Roda enquanto o HTML é lido, antes da primeira pintura: esconde as mensagens
// só se houver JavaScript e a pessoa não pediu para reduzir movimento. Assim não
// há "pisca" e, sem JavaScript, a conversa aparece inteira.
const PREPARAR = `(function(s){var e=s&&s.previousElementSibling;if(e&&'IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches)e.dataset.animar='espera'})(document.currentScript)`;

/**
 * Mensagens em balões de chat que surgem uma a uma, com "digitando…",
 * quando a conversa entra na tela.
 */
export function Conversa({
  mensagens,
  avatar,
  nome,
  className = "",
  children,
}: {
  mensagens: Mensagem[];
  avatar?: string;
  nome: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  // null = sem animação (tudo visível). 2k = mensagem k digitando; 2k+1 = mensagem k pronta.
  const [fase, setFase] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.dataset.animar !== "espera") return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        obs.disconnect();
        setFase(0);
      },
      { threshold: 0.3 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (fase === null || fase >= mensagens.length * 2) return;
    const k = Math.floor(fase / 2);
    const digitando = fase % 2 === 0;
    const espera = digitando ? (mensagens[k].de === "visitante" ? 250 : DIGITANDO_MS) : PAUSA_MS;
    const t = setTimeout(() => setFase(fase + 1), espera);
    return () => clearTimeout(t);
  }, [fase, mensagens]);

  if (mensagens.length === 0 && !children) return null;

  const estado = (k: number) => {
    if (fase === null || fase > 2 * k) return "";
    if (fase === 2 * k) return mensagens[k].de === "visitante" ? "" : "msg--digitando";
    return "msg--oculta";
  };

  return (
    <>
      <div
        ref={ref}
        className={`conversa ${className}`}
        suppressHydrationWarning
        {...(fase !== null ? { "data-animar": "ativo", role: "log", "aria-live": "polite" as const } : {})}
      >
        {mensagens.map((m, k) => (
          <div key={k} className={`msg msg--${m.de} ${estado(k)}`}>
            {m.de === "ela" && (
              <span className={`msg__avatar ${k > 0 && mensagens[k - 1].de === "ela" ? "msg__avatar--vazio" : ""}`} aria-hidden="true">
                {avatar ? <img src={avatar} alt="" width={36} height={36} /> : nome.charAt(0)}
              </span>
            )}
            <p className="msg__balao">
              <span className="msg__digitando" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="msg__texto">{m.texto}</span>
            </p>
          </div>
        ))}
        {children && <div className={`msg msg--final ${fase !== null && fase < mensagens.length * 2 ? "msg--oculta" : ""}`}>{children}</div>}
      </div>
      <script dangerouslySetInnerHTML={{ __html: PREPARAR }} />
    </>
  );
}
