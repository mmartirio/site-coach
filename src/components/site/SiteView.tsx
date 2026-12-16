import type { Site } from "@/lib/schema";
import { Phone } from "lucide-react";
import { IconeInstagram } from "./IconeInstagram";
import { IconeWhatsApp } from "./IconeWhatsApp";
import { formatarTelefone, linkTelefone, whatsappLink } from "@/lib/utils";
import { Animacoes } from "./Animacoes";
import { Conversa } from "./Conversa";
import { Imagem } from "./Imagem";
import { Paragrafos } from "./Paragrafos";
import { Blocos, SecaoView } from "./Secoes";

export function SiteView({ site, rodapeExtra }: { site: Site; rodapeExtra?: React.ReactNode }) {
  const secoes = site.secoes.filter((s) => s.visivel);
  const menu = secoes.filter((s) => s.noMenu && s.titulo);
  const { info, topo } = site;
  const conversa = topo.conversa.filter(Boolean).map((texto) => ({ texto, de: "ela" as const }));
  const recorte = /\.png$/i.test(topo.imagem);

  return (
    <>
      <Animacoes />
      <header className="header">
        <div className="container header__inner">
          <a
            href="#inicio"
            className="logo"
            aria-label={info.logo ? info.nome : undefined}
            style={info.logo ? ({ "--logo-url": `url("${info.logo}")` } as React.CSSProperties) : undefined}
          >
            {info.logo ? <img src={info.logo} alt="" className="logo__img" width={220} height={40} /> : info.nome}
          </a>
          <nav aria-label="Navegação principal">
            {menu.map((s) => (
              <a key={s.id} href={`#${s.id}`} className={s.tipo === "contato" && !info.whatsapp ? "btn btn--small" : undefined}>
                {s.tipo === "contato" ? "Contato" : s.titulo}
              </a>
            ))}
            {info.whatsapp && (
              <a className="btn btn--small" href={whatsappLink(info.whatsapp, topo.mensagemWhatsapp)} target="_blank" rel="noopener noreferrer">
                Agende sua conversa
              </a>
            )}
          </nav>
        </div>
      </header>

      <main>
        <section id="inicio" className="hero">
          <div className={`container ${topo.imagem ? "hero__grid" : ""}`}>
            <div>
              {topo.rotulo && <p className="eyebrow">{topo.rotulo}</p>}
              <h1>{topo.titulo}</h1>
              <Blocos blocos={topo.blocos.filter((b) => b.posicao === "antes")} whatsapp={info.whatsapp} />
              {conversa.length === 0 && <Paragrafos texto={topo.subtitulo} className="hero__lead" />}
              <Conversa mensagens={conversa} nome={info.nome} avatar={topo.imagem || undefined} className={conversa.length ? "conversa--topo" : "conversa--vazia"}>
                <div className="acoes">
                  {info.whatsapp && topo.botaoTexto && (
                    <a className="btn" href={whatsappLink(info.whatsapp, topo.mensagemWhatsapp)} target="_blank" rel="noopener noreferrer">
                      {topo.botaoTexto}
                    </a>
                  )}
                  {menu[0] && (
                    <a className="btn btn--ghost" href={`#${menu[0].id}`}>
                      Saiba mais
                    </a>
                  )}
                </div>
              </Conversa>
              {info.whatsapp && (
                <p className="hero__telefone">
                  <Phone aria-hidden="true" size={18} />
                  <span>
                    Prefere ligar? <a href={linkTelefone(info.whatsapp)}>{formatarTelefone(info.whatsapp)}</a>
                  </span>
                </p>
              )}
              {topo.blocos.some((b) => b.posicao === "depois") && (
                <div className="blocos--depois">
                  <Blocos blocos={topo.blocos.filter((b) => b.posicao === "depois")} whatsapp={info.whatsapp} />
                </div>
              )}
            </div>
            {topo.imagem && recorte && (
              <div className="hero__foto">
                <Imagem className="hero__imagem hero__imagem--recorte" alt={`Foto de ${info.nome}`} src={topo.imagem} sizes="(max-width: 760px) 90vw, 45vw" largura={800} altura={1000} preload />
              </div>
            )}
            {topo.imagem && !recorte && <Imagem className="hero__imagem" alt="" src={topo.imagem} sizes="(max-width: 760px) 90vw, 45vw" largura={800} altura={1000} preload />}
          </div>
        </section>

        {secoes.map((s) => (
          <SecaoView key={s.id} secao={s} site={site} />
        ))}
      </main>

      {info.whatsapp && (
        <a
          className="cta-flutuante"
          href={whatsappLink(info.whatsapp, topo.mensagemWhatsapp)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Agendar conversa gratuita pelo WhatsApp"
        >
          <IconeWhatsApp size={28} />
          <span className="cta-flutuante__texto">Agende sua conversa</span>
        </a>
      )}

      <footer className="footer">
        <div className="container footer__inner">
          <span>
            {site.rodape || `© ${new Date().getFullYear()} ${info.nome}${info.titulo ? ` · ${info.titulo}` : ""}`}
          </span>
          <span className="footer__links">
            <a href="/cookies">Política de cookies</a>
            {info.instagram && (
              <a className="footer__social" href={info.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <IconeInstagram size={22} />
              </a>
            )}
            {rodapeExtra}
          </span>
          <a
            className="footer__dev"
            href={whatsappLink("5579991071656", "Olá! Vi o site da Juliana Cerqueira e gostaria de falar sobre um projeto.")}
            target="_blank"
            rel="noopener noreferrer"
          >
            Desenvolvimento por Martirio Soluções em Tecnologia
          </a>
        </div>
      </footer>
    </>
  );
}
